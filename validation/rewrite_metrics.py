#!/usr/bin/env python3
"""Clue metrics, blind tests, and gates for any list of questions. Builds on pilot_metrics.py and pilot_scan.py.

The word lists and gates are the pilot's, unchanged. The 40 pilot questions are left out unless they are named.

    python validation/rewrite_metrics.py baseline                              # clue metrics for the 960, by domain and type
    python validation/rewrite_metrics.py metrics --domain 1                    # the same measures for one selection
    python validation/rewrite_metrics.py payload a --seed d1 --ids D1-0001 ... # a: options only; b: question and options
    python validation/rewrite_metrics.py score a --seed d1 --ids D1-0001 ... --replies FILE
    python validation/rewrite_metrics.py gemini a --name options-baseline --seeds baseline-1 baseline-2 baseline-3
    python validation/rewrite_metrics.py check --base origin/main --ids D1-0001 ...
    python validation/rewrite_metrics.py check --allow-type --ids-file FILE    # also accept knowledge questions promoted to a judgment type
    python validation/rewrite_metrics.py human --seed human-1                  # 10 random items, options only
    python validation/rewrite_metrics.py human --seed human-1 --replies FILE   # score them

Selections: --ids, --ids-file (one ID per line, or a JSON list), or --domain. None means all 960.
Gemini needs GEMINI_API_KEY and google-genai. Its cost is added to validation/full-pass/progress.json.
"""
from __future__ import annotations

import argparse
import json
import os
import random
import re
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pilot_metrics as pm  # noqa: E402
import pilot_scan  # noqa: E402

OUT = pm.ROOT / "validation" / "full-pass"
PROGRESS = OUT / "progress.json"
MODEL = "gemini-3.8-flash"
THINKING = {"a": "low", "b": "medium"}  # chosen on cost, before any run was scored; keep fixed so results compare
CHUNK = 40
WORKERS = 8
BUDGET_USD = 5.00
RESERVE_USD = 0.10  # held back for each call in flight, so parallel calls cannot run past the budget
# USD per 1M tokens (input, output). Thinking is billed as output. Source: Gemini API pricing page, checked 2026-12-23.
PRICES = [(date(2027, 1, 1), (1.50, 7.50)), (date(2026, 1, 1), (0.75, 3.75))]
HUMAN_TYPES = {"managerial_best_first_most", "application"}
FIXED = ("answer", "domain", "subtopic", "difficulty", "type", "references_topic")
SYSTEM = {
    "a": "You are taking a CISSP-style practice exam, but the question text is hidden. For each numbered item you see only its "
         "four options. Pick the option most likely to be the keyed correct answer. Always pick one, even if you are guessing.",
    "b": "You are an experienced information security professional taking a CISSP-style practice exam. For each numbered item, "
         "pick the single best answer. In 'also', list any other option that is just as defensible as your answer, or leave it "
         "empty. In 'issue', name any factual or wording problem in one short sentence, or leave it empty.",
}


def dump(path: Path, data) -> None:
    path.parent.mkdir(exist_ok=True)
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")


def progress() -> dict:
    return json.loads(PROGRESS.read_text(encoding="utf-8")) if PROGRESS.exists() else {}


def pilot_ids() -> set[str]:
    return {x["id"] for x in pm.pilot()["items"]}


def untouched(bank: dict) -> list[str]:
    skip = pilot_ids()
    return sorted(i for i in bank if i not in skip)


def select(a, bank: dict) -> list[str]:
    ids = list(a.ids or [])
    if a.ids_file:
        text = a.ids_file.read_text(encoding="utf-8")
        ids += json.loads(text) if text.lstrip().startswith("[") else text.split()
    if not ids:
        ids = [i for i in untouched(bank) if a.domain is None or bank[i]["domain"] == a.domain]
    unknown = [i for i in ids if i not in bank]
    if unknown or len(set(ids)) != len(ids):
        sys.exit(f"unknown or repeated IDs: {unknown or 'repeated'}")
    return sorted(ids)


def measure(bank: dict, ids: list[str]) -> dict:
    """The pilot's metrics and its scan for one group, with the long ID lists cut to counts."""
    m = pm.metrics([bank[i] for i in ids])
    m["outside_length_band"] = len(m["outside_length_band"])
    return {**m, "scan": {k: len(v) for k, v in pilot_scan.scan(bank, ids).items()}}


def grouped(bank: dict, ids: list[str], fn) -> dict:
    """fn(ids) for the whole list, each domain, each type, and each domain and type together."""
    out = {"all": fn(ids), "by_domain": {}, "by_type": {}, "by_domain_and_type": {}}
    for q in (bank[i] for i in ids):
        for part, key in (("by_domain", f"D{q['domain']}"), ("by_type", q["type"]), ("by_domain_and_type", f"D{q['domain']} {q['type']}")):
            out[part].setdefault(key, []).append(q["id"])
    for part in ("by_domain", "by_type", "by_domain_and_type"):
        out[part] = {k: fn(v) for k, v in sorted(out[part].items())}
    return out


def price(today: date | None = None) -> tuple[float, float]:
    today = today or date.today()
    return next(p for start, p in PRICES if today >= start)


def reply_schema(kind: str) -> dict:
    props = {"n": {"type": "integer"}, "answer": {"type": "string", "enum": list(pm.LETTERS)}}
    if kind == "b":
        props |= {"also": {"type": "array", "items": {"type": "string", "enum": list(pm.LETTERS)}}, "issue": {"type": "string"}}
    return {"type": "array", "items": {"type": "object", "properties": props, "required": list(props)}}


class Meter:
    """Adds up the cost across threads, saves it in progress.json, and refuses a call that could pass the budget."""

    def __init__(self, label: str):
        self.lock, self.label, self.held = threading.Lock(), label, 0
        self.run = {"calls": 0, "input": 0, "output": 0, "thinking": 0, "usd": 0.0}

    def reserve(self) -> bool:
        with self.lock:
            spent = progress().get("gemini", {}).get("total_usd", 0.0)
            if spent + (self.held + 1) * RESERVE_USD > BUDGET_USD:
                return False
            self.held += 1
            return True

    def settle(self, usage) -> None:
        with self.lock:
            self.held -= 1
            if usage is None:
                return
            i, o, t = usage.prompt_token_count or 0, usage.candidates_token_count or 0, usage.thoughts_token_count or 0
            rate = price()
            usd = (i * rate[0] + (o + t) * rate[1]) / 1e6
            for k, v in (("calls", 1), ("input", i), ("output", o), ("thinking", t), ("usd", usd)):
                self.run[k] += v
            p = progress()
            g = p.setdefault("gemini", {"model": MODEL, "thinking_level": {"options_only": THINKING["a"], "question_showing": THINKING["b"]}, "budget_usd": BUDGET_USD, "total_usd": 0.0, "runs": {}})
            g["total_usd"] = round(g["total_usd"] + usd, 6)
            r = g["runs"].setdefault(self.label, {"calls": 0, "input": 0, "output": 0, "thinking": 0, "usd": 0.0})
            for k, v in (("calls", 1), ("input", i), ("output", o), ("thinking", t), ("usd", usd)):
                r[k] = round(r[k] + v, 6)
            dump(PROGRESS, p)


def run_gemini(kind: str, name: str, ids: list[str], seeds: list[str]) -> dict:
    """Ask Gemini about every ID once per seed. Replies are saved after each call, so a rerun only fills the gaps."""
    from google import genai

    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        sys.exit("Set GEMINI_API_KEY in the environment (never in a file in this repo).")
    client = genai.Client(api_key=key, http_options={"timeout": 180_000})
    path = OUT / f"gemini-{name}.json"
    saved = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {"model": MODEL, "thinking_level": THINKING[kind], "test": kind, "replies": {}}
    config = {"system_instruction": SYSTEM[kind], "response_mime_type": "application/json", "response_json_schema": reply_schema(kind),
              "thinking_config": {"thinking_level": THINKING[kind]}}
    meter, lock, failed = Meter(name), threading.Lock(), []
    jobs = []
    for s in seeds:
        rows = pm.payload(kind, s, pool=ids).splitlines()
        have = saved["replies"].setdefault(s, {})
        for c in range(0, len(rows), CHUNK):
            wanted = [str(n) for n in range(c + 1, min(c + CHUNK, len(rows)) + 1)]
            if any(n not in have for n in wanted):
                jobs.append((s, wanted, "\n".join(rows[c:c + CHUNK])))

    def ask(job):
        s, wanted, text = job
        for attempt in range(4):
            if not meter.reserve():
                failed.append(f"{s} {wanted[0]}: budget")
                return
            usage = None
            try:
                r = client.models.generate_content(model=MODEL, contents=text, config=config)
                usage = r.usage_metadata
                got = {str(x["n"]): (x["answer"] if kind == "a" else {k: x[k] for k in ("answer", "also", "issue")}) for x in json.loads(r.text)}
                if set(got) != set(wanted):
                    raise ValueError("reply does not cover the items sent")
                with lock:
                    saved["replies"][s].update(got)
                    dump(path, saved)
                return
            except Exception as exc:  # network, API, or malformed reply: retry, then report
                error = f"{type(exc).__name__}: {str(exc)[:120]}"
            finally:
                meter.settle(usage)
            time.sleep(5 * 2 ** attempt)
        failed.append(f"{s} {wanted[0]}: {error}")

    with ThreadPoolExecutor(WORKERS) as ex:
        list(ex.map(ask, jobs))
    if failed:
        sys.exit("INCOMPLETE, rerun to fill the gaps:\n" + "\n".join(failed))

    bank = pm.load()
    scores = {s: pm.score(kind, s, saved["replies"][s], pool=ids) for s in seeds}
    hits = {i: sum(i in set(scores[s]["right_ids"]) for s in seeds) for i in ids}

    def rate(group):
        n = len(group) * len(seeds)
        per_seed = [sum(i in set(scores[s]["right_ids"]) for i in group) for s in seeds]
        return {"questions": len(group), "right_per_shuffle": per_seed, "share": round(sum(per_seed) / n, 4),
                "right_in_every_shuffle": sum(hits[i] == len(seeds) for i in group)}

    saved |= {"questions": len(ids), "scores": grouped(bank, ids, rate), "times_right": hits}
    if kind == "b":
        saved["missed"] = {s: v["missed_ids"] for s, v in scores.items()}
        saved["ties"] = {s: v["also_defensible"] for s, v in scores.items()}
        saved["issues"] = {s: {q: saved["replies"][s][str(n)]["issue"] for n, (q, _) in enumerate(pm.shuffled(s, pool=ids), 1)
                               if saved["replies"][s][str(n)]["issue"]} for s in seeds}
    dump(path, saved)
    return {"scores": {k: v for k, v in saved["scores"].items() if k != "by_domain_and_type"}, "this_run": meter.run, "total_usd": progress()["gemini"]["total_usd"]}


def kept(old: dict, new: dict, allow_type: bool = False) -> bool:
    """True when nothing in FIXED changed. allow_type also accepts a knowledge question promoted to a judgment type."""
    promoted = allow_type and old["type"] == "knowledge" and new["type"] in HUMAN_TYPES
    return all(old[k] == new[k] for k in FIXED if not (k == "type" and promoted))


def check(base: str, ids: list[str], allow_type: bool = False) -> int:
    before, after = pm.load(base), pm.load()
    listed = set(ids)
    changed = {i for i in before.keys() | after.keys() if before.get(i) != after.get(i)}
    m = pm.metrics([after[i] for i in ids])
    g = pm.GATES
    gates = {
        "only listed questions changed": changed <= listed,
        "keyed letter, domain, subtopic, difficulty, and topic unchanged; type unchanged or promoted from knowledge" if allow_type
        else "keyed letter, domain, subtopic, difficulty, type, and topic unchanged": all(kept(before[i], after[i], allow_type) for i in ids),
        "no key length rank above 35%": max(m["key_length_rank_share"]) <= g["length_rank_share"],
        "extreme-word gap within 5 points": abs(m["extreme_words"]["gap"]) <= g["extreme_gap"],
        "governance-word gap within 10 points": abs(m["governance_words"]["gap"]) <= g["governance_gap"],
        "options within 20% of the question's mean length": not m["outside_length_band"],
    }
    for name, ok in gates.items():
        print("PASS" if ok else "FAIL", name)
    print(json.dumps({"changed": len(changed), "not_listed": sorted(changed - listed), "listed_not_changed": sorted(listed - changed),
                      "metrics": m, "scan": pilot_scan.scan(after, ids)}, indent=1))
    return 0 if all(gates.values()) else 1


def human_draw(bank: dict, seed: str) -> list[str]:
    pool = [i for i in untouched(bank) if bank[i]["type"] in HUMAN_TYPES]
    return sorted(random.Random(f"full-pass-{seed}").sample(pool, 10))


def human(seed: str, replies: Path | None) -> None:
    ids = human_draw(pm.load(), seed)
    if replies:
        letters = re.findall(r"[A-D]", replies.read_text(encoding="utf-8").upper())
        if len(letters) != 10:
            sys.exit(f"expected 10 letters, found {len(letters)}")
        r = pm.score("a", seed, {str(n): L for n, L in enumerate(letters, 1)}, pool=ids)
        print(json.dumps({"right": r["right"], "of": r["of"]}))
        return
    for row in map(json.loads, pm.payload("a", seed, pool=ids).splitlines()):
        print(f"**{row['n']}**\n" + "\n".join(f"- {L}. {row[L]}" for L in pm.LETTERS) + "\n")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["baseline", "metrics", "payload", "score", "gemini", "check", "human"])
    ap.add_argument("kind", nargs="?", choices=["a", "b"], default="a")
    ap.add_argument("--ids", nargs="*")
    ap.add_argument("--ids-file", type=Path)
    ap.add_argument("--domain", type=int, choices=range(1, 9))
    ap.add_argument("--seed", default="human-1")
    ap.add_argument("--seeds", nargs="+", default=["1"])
    ap.add_argument("--name", help="name of the saved Gemini file")
    ap.add_argument("--replies", type=Path)
    ap.add_argument("--base", default="origin/main")
    ap.add_argument("--allow-type", action="store_true", help="check: accept knowledge questions promoted to application or managerial")
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    if a.command == "human":
        human(a.seed, a.replies)
        return 0
    bank = pm.load()
    ids = select(a, bank)
    if a.command == "baseline":
        dump(OUT / "baseline-metrics.json", {"word_lists_and_gates": "validation/pilot_metrics.py", **grouped(bank, ids, lambda g: measure(bank, g))})
        print(f"{len(ids)} questions measured")
    elif a.command == "metrics":
        print(json.dumps({**measure(bank, ids), "scan": pilot_scan.scan(bank, ids)}, indent=1))
    elif a.command == "payload":
        print(pm.payload(a.kind, a.seed, pool=ids))
    elif a.command == "score":
        print(json.dumps(pm.score(a.kind, a.seed, json.loads(a.replies.read_text(encoding="utf-8")), pool=ids), indent=1))
    elif a.command == "gemini":
        if not a.name:
            ap.error("gemini needs --name")
        print(json.dumps(run_gemini(a.kind, a.name, ids, a.seeds), indent=1))
    else:
        return check(a.base, ids, a.allow_type)
    return 0


if __name__ == "__main__":
    sys.exit(main())
