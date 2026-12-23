#!/usr/bin/env python3
"""Pilot rewrite of 40 weak BEST / FIRST / MOST questions: selection, metrics, blind-test payloads, and gates.

The word lists, the scoring, and the gates were fixed before any question was rewritten.

    python validation/pilot_metrics.py select                     # choose the 40 and save the baseline (run once, before rewriting)
    python validation/pilot_metrics.py payload a --seed before    # options only, shuffled, numbered, no IDs
    python validation/pilot_metrics.py payload b --seed after     # question and options, no key
    python validation/pilot_metrics.py score a --seed before --replies FILE
    python validation/pilot_metrics.py check                      # gates, compared with the base commit
    python validation/pilot_metrics.py review                     # rewrite before-after.md
"""
from __future__ import annotations

import argparse
import json
import random
import re
import statistics
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PILOT = ROOT / "validation" / "pilot"
TYPE = "managerial_best_first_most"
PER_DOMAIN = 5
LETTERS = "ABCD"

EXTREME = re.compile(r"\b(all|every|never|always|only|immediately|entire|entirely|completely|permanently|any|none|indefinitely)\b", re.I)
GOVERNANCE = re.compile(r"\b(policy|policies|risk assessment|management|governance|escalate|charter|audit)\b", re.I)
# Wording typical of an option nobody would choose. Used to select questions, not as a gate.
SELF_DEFEATING = re.compile(
    r"\b(ignore|secretly|without|wait|until|skip|anyway|tonight|courier|no one|nobody|instead|unchanged|keep the current|since|because|even though)\b", re.I)
STOP = set("the and that for with from this which what most best first should their has have will not been they than into when does "
           "would could company organization security".split())
# Read by hand and put ahead of higher scores, with the reason.
MANUAL = {
    "D3-0114": "raised by the user: 'so that the provider cannot walk away' is a caricature, and 'no plan' leads to 'exit plan'",
}

GATES = {"length_rank_share": 0.35, "extreme_gap": 0.05, "governance_gap": 0.10, "length_band": 0.20,
         "test_a_target": 16, "test_a_ceiling": 20, "test_b_target": 36}


def words(text: str) -> set[str]:
    return {w[:6] for w in re.findall(r"[a-z]{4,}", text.lower()) if w not in STOP}


def load(ref: str | None = None) -> dict[str, dict]:
    """The bank by question ID, from the working tree or from a commit."""
    def read(rel: str) -> str:
        if ref is None:
            return (ROOT / rel).read_text(encoding="utf-8")
        return subprocess.run(["git", "show", f"{ref}:{rel}"], cwd=ROOT, check=True, capture_output=True).stdout.decode("utf-8")
    bank = {}
    for b in json.loads(read("data/manifest.json"))["batches"]:
        for q in json.loads(read("data/" + b["file"])):
            bank[q["id"]] = q
    return bank


def wrong(q: dict) -> list[str]:
    return [L for L in LETTERS if L != q["answer"]]


def leak(q: dict) -> int:
    """Stem words that appear in the keyed option and in no other option."""
    stem = words(q["stem"])
    others = set().union(*(words(q["options"][L]) & stem for L in wrong(q)))
    return len((words(q["options"][q["answer"]]) & stem) - others)


def weakness(q: dict) -> int:
    def skew(rx):
        return max(0, sum(bool(rx.search(q["options"][L])) for L in wrong(q)) - bool(rx.search(q["options"][q["answer"]])))
    sizes = [len(t) for t in q["options"].values()]
    return 2 * skew(EXTREME) + 2 * skew(SELF_DEFEATING) + min(leak(q), 3) + (max(sizes) / min(sizes) > 1.5)


def metrics(qs: list[dict]) -> dict:
    n = len(qs)
    ranks = [0.0] * 4  # 1 = longest; ties are shared between the tied ranks
    band = []
    for q in qs:
        sizes = {L: len(t) for L, t in q["options"].items()}
        a = sizes[q["answer"]]
        above, tied = sum(v > a for v in sizes.values()), sum(v == a for v in sizes.values())
        for r in range(above, above + tied):
            ranks[r] += 1 / tied
        mean = statistics.mean(sizes.values())
        if any(abs(v - mean) > GATES["length_band"] * mean for v in sizes.values()):
            band.append(q["id"])

    def rate(rx):
        key = sum(bool(rx.search(q["options"][q["answer"]])) for q in qs) / n
        dist = sum(bool(rx.search(q["options"][L])) for q in qs for L in wrong(q)) / (3 * n)
        return {"key": round(key, 4), "distractors": round(dist, 4), "gap": round(dist - key, 4)}

    def overlap(L_of):
        vals = [len(words(q["options"][L]) & words(q["stem"])) / max(1, len(words(q["options"][L]))) for q in qs for L in L_of(q)]
        return round(statistics.mean(vals), 4)

    return {
        "questions": n,
        "key_length_rank": [round(r, 2) for r in ranks],
        "key_length_rank_share": [round(r / n, 4) for r in ranks],
        "extreme_words": rate(EXTREME),
        "governance_words": rate(GOVERNANCE),
        "self_defeating_words": rate(SELF_DEFEATING),
        "stem_overlap_ratio": {"key": overlap(lambda q: [q["answer"]]), "distractors": overlap(wrong)},
        "questions_with_stem_words_only_in_key": sum(leak(q) > 0 for q in qs),
        "outside_length_band": band,
        "explanation_words_median": statistics.median(len(q["explanation"].split()) for q in qs),
    }


def select() -> None:
    if (PILOT / "items.json").exists():
        sys.exit("items.json already exists: the selection is made once, before rewriting")
    bank = load()
    by_domain = defaultdict(list)
    for q in bank.values():
        if q["type"] == TYPE:
            by_domain[q["domain"]].append(q)
    items = []
    for d in sorted(by_domain):
        ranked = sorted(by_domain[d], key=lambda q: (q["id"] not in MANUAL, -weakness(q), q["id"]))[:PER_DOMAIN]
        items += [{"id": q["id"], "domain": d, "difficulty": q["difficulty"], "weakness": weakness(q),
                   **({"manual": MANUAL[q["id"]]} if q["id"] in MANUAL else {})} for q in ranked]
    base = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, check=True, capture_output=True, text=True).stdout.strip()
    PILOT.mkdir(exist_ok=True)
    write("items.json", {"base_commit": base, "gates": GATES, "items": items})
    write("baseline.json", {"pilot_40": metrics([bank[i["id"]] for i in items]),
                            "all_best_first_most": metrics([q for q in bank.values() if q["type"] == TYPE])})


def write(name: str, data) -> None:
    (PILOT / name).write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")


def pilot() -> dict:
    return json.loads((PILOT / "items.json").read_text(encoding="utf-8"))


def shuffled(seed: str, only: list[str] | None = None, pool: list[str] | None = None) -> list[tuple[str, str]]:
    """(question ID, bank letters in the order shown), in the order shown. The same seed gives the same order.
    pool: the question IDs to draw from; the 40 pilot questions when it is not given."""
    rng = random.Random(f"pilot-{seed}")
    ids = [i for i in (pool or [x["id"] for x in pilot()["items"]]) if not only or i in only]
    rng.shuffle(ids)
    return [(i, "".join(rng.sample(LETTERS, 4))) for i in ids]


def payload(kind: str, seed: str, only=None, pool=None) -> str:
    bank = load()
    rows = []
    for n, (qid, order) in enumerate(shuffled(seed, only, pool), 1):
        q = bank[qid]
        row = {"n": n, "question": q["stem"]} if kind == "b" else {"n": n}
        rows.append({**row, **{shown: q["options"][b] for shown, b in zip(LETTERS, order)}})
    return "\n".join(json.dumps(r, ensure_ascii=False) for r in rows)


def score(kind: str, seed: str, replies: dict, only=None, pool=None) -> dict:
    """replies: {"1": "B", ...} or {"1": {"answer": "B", "also": ["C"]}, ...}, in the letters shown."""
    bank = load()
    right, missed, also = [], [], {}
    for n, (qid, order) in enumerate(shuffled(seed, only, pool), 1):
        r = replies.get(str(n), {})
        r = {"answer": r} if isinstance(r, str) else r
        shown = r.get("answer")
        hit = bool(shown) and order[LETTERS.index(shown)] == bank[qid]["answer"]
        (right if hit else missed).append(qid)
        if r.get("also"):
            also[qid] = [order[LETTERS.index(x)] for x in r["also"]]
    return {"test": kind, "seed": seed, "right": len(right), "of": len(right) + len(missed), "right_ids": sorted(right), "missed_ids": sorted(missed), "also_defensible": also}


def review() -> None:
    """Write before-after.md from the base commit, the current bank, and the saved blind-test replies."""
    old, new = load(pilot()["base_commit"]), load()
    blind = json.loads((PILOT / "blind-after.json").read_text(encoding="utf-8"))
    notes = json.loads((PILOT / "review-notes.json").read_text(encoding="utf-8"))
    edited = blind.get("edited_after_tests", {})
    missed = [set(blind["round 3 (after polish)"][k]["missed_ids"]) for k in ("fast run 1 (gate)", "fast run 2", "fast run 3")]
    out = ["# Pilot rewrite: before and after", "",
           "The 40 questions, for review. **Bold** marks the keyed answer. Letters are the bank's own; the app shuffles them.", "",
           "For each one, ask: is the bold answer clearly best, and is each other option something a sensible person might choose?", ""]
    for i in (x["id"] for x in pilot()["items"]):
        a, b = old[i], new[i]
        out += [f"## {i}: {b['references_topic']}", ""]
        out += [f"**Edited after the blind tests, not retested:** {edited[i]}"] if i in edited else [
            f"Picked from the options alone in {sum(i not in m for m in missed)} of 3 fast-model runs."]
        out += [f"**Reviewer note:** {notes[i]}"] if i in notes else []
        out += ["", f"**After.** {b['stem']}", ""]
        for L in LETTERS:
            bold = "**" if L == b["answer"] else ""
            why = "" if bold else f"  \n  _{b['distractor_rationales'][L]}_"
            out.append(f"- {bold}{L}. {b['options'][L]}{bold}{why}")
        out += ["", f"Explanation: {b['explanation']}", "", "<details><summary>Before</summary>", "", a["stem"], ""]
        for L in LETTERS:
            bold = "**" if L == a["answer"] else ""
            out.append(f"- {bold}{L}. {a['options'][L]}{bold}")
        out += ["", "</details>", ""]
    (PILOT / "before-after.md").write_text("\n".join(out), encoding="utf-8", newline="\n")


def check() -> int:
    p = pilot()
    ids = {i["id"] for i in p["items"]}
    before, after = load(p["base_commit"]), load()
    changed = {i for i in before.keys() | after.keys() if before.get(i) != after.get(i)}
    kept = all(before[i]["answer"] == after[i]["answer"] and all(before[i][k] == after[i][k] for k in ("domain", "subtopic", "difficulty", "type", "references_topic")) for i in ids)
    m = metrics([after[i] for i in sorted(ids)])
    gates = {
        "exactly the 40 pilot questions changed": changed == ids and len(ids) == 40,
        "keyed letter, domain, subtopic, difficulty, type, and topic unchanged": kept,
        "no key length rank above 35%": max(m["key_length_rank_share"]) <= GATES["length_rank_share"],
        "extreme-word gap within 5 points": abs(m["extreme_words"]["gap"]) <= GATES["extreme_gap"],
        "governance-word gap within 10 points": abs(m["governance_words"]["gap"]) <= GATES["governance_gap"],
        "options within 20% of the question's mean length": not m["outside_length_band"],
    }
    out = {"gates": gates, "changed": len(changed), "outside_pilot": sorted(changed - ids), "not_changed_yet": sorted(ids - changed), "pilot_40": m}
    old = json.loads((PILOT / "after.json").read_text(encoding="utf-8")) if (PILOT / "after.json").exists() else {}
    write("after.json", {**old, **out})
    for name, passed in gates.items():
        print("PASS" if passed else "FAIL", name)
    print(json.dumps({k: v for k, v in m.items()}, indent=1))
    return 0 if all(gates.values()) else 1


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["select", "payload", "score", "check", "review"])
    ap.add_argument("kind", nargs="?", choices=["a", "b"])
    ap.add_argument("--seed", default="before")
    ap.add_argument("--only", nargs="*", help="question IDs, for a retest")
    ap.add_argument("--replies", type=Path)
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    if a.command == "select":
        select()
    elif a.command == "payload":
        print(payload(a.kind, a.seed, a.only))
    elif a.command == "score":
        print(json.dumps(score(a.kind, a.seed, json.loads(a.replies.read_text(encoding="utf-8")), a.only), indent=1))
    elif a.command == "review":
        review()
    else:
        return check()
    return 0


if __name__ == "__main__":
    sys.exit(main())
