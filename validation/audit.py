#!/usr/bin/env python3
"""Independent answer-key audit.

A model answers each question WITHOUT seeing the key, explanation, or rationales,
and without being told the domain. Options are shown in a shuffled order and the
answers are mapped back to the bank's own letters. Disagreements, low-confidence
answers, and questions where the model thinks another option is also defensible
are written to a flags file for human review:

    Claude (default)  validation/flags.csv          (flags-python.csv for the Python track)
    Gemini            validation/flags-gemini.csv   (flags-python-gemini.csv)

Used by validate_bank.ipynb in Colab. It can also run locally:
    ANTHROPIC_API_KEY=... python validation/audit.py --target data/batches/D1_2.json
    ANTHROPIC_API_KEY=... python validation/audit.py --data-dir data-python   # the Python track
    GEMINI_API_KEY=...    python validation/audit.py --provider gemini --limit 10
    GEMINI_API_KEY=...    python validation/audit.py --provider gemini --mode batch
Never commit an API key; in Colab the keys come from Colab Secrets.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import random
import sys
import time
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MODELS = {"anthropic": "claude-sonnet-5", "gemini": "gemini-4-neon"}
DEFAULT_MODEL = DEFAULT_MODELS["anthropic"]
DEFAULT_THRESHOLD = 70
LETTERS = "ABCD"
SHUFFLE_SEED = "audit-v1"
THINKING_LEVELS = ("low", "medium", "high", "xhigh")

# USD per 1M tokens: (input, output). Gemini bills thinking tokens as output.
# Source: Gemini API pricing page, checked 2026-12-22. Used only for the cost estimate.
GEMINI_PRICES = {
    "gemini-4-neon": {"standard": (3.00, 15.00), "flex": (1.50, 7.50), "batch": (1.50, 7.50)},
}

SYSTEM_PROMPT = (
    "You are an experienced information security professional taking a CISSP-style "
    "practice exam. Choose the single BEST answer from the perspective of a security "
    "manager advising the business: prioritize life safety, then governance and risk-based "
    "decisions, then technical fixes. Then critique the item as a reviewer: list any other "
    "option you consider equally defensible, and note any flaw such as an ambiguous stem, "
    "a factual error, or a clue that gives the answer away."
)

# "rationale" comes before "answer" so the model writes its reasoning before it
# commits to a letter. With the answer first, it once picked A and then reasoned
# its way to B in the rationale (D1-0010).
RESPONSE_SCHEMA = {
    "type": "object",
    "properties": {
        "rationale": {"type": "string", "description": "Two or three sentences of reasoning, written before choosing"},
        "answer": {"type": "string", "enum": list(LETTERS)},
        "confidence": {"type": "integer", "description": "0-100: how sure you are the chosen answer is the single best one"},
        "other_defensible": {
            "type": "array",
            "items": {"type": "string", "enum": list(LETTERS)},
            "description": "Other options a well-prepared candidate could reasonably defend; empty if none",
        },
        "item_issue": {
            "type": "string",
            "description": "A flaw worth fixing in the question itself. Use an empty string if there is none; "
                           "do not write 'None' or 'No significant flaw'.",
        },
    },
    "required": ["rationale", "answer", "confidence", "other_defensible", "item_issue"],
    "additionalProperties": False,
}

# shown_order: the bank's letters in the order the model saw them. "CADB" means the
# model's A was the bank's C, and so on. model_rationale and item_issue are the model's
# own words, so letters inside them are the SHOWN letters; use shown_order to translate.
FLAG_FIELDS = [
    "id", "file", "domain", "subtopic", "difficulty", "type", "key", "model_answer",
    "confidence", "other_defensible", "reasons", "model_rationale", "item_issue",
    "model", "audited_at", "shown_order", "resolution",
]


def load_questions(root: Path, target: str = "all", data_dir: str = "data") -> list[dict]:
    """target is 'all' (every manifest batch in data_dir) or a path to one batch file."""
    data = root / data_dir
    if target == "all":
        manifest = json.loads((data / "manifest.json").read_text(encoding="utf-8"))
        files = [data / b["file"] for b in manifest["batches"]]
    else:
        path = Path(target)
        files = [path if path.is_absolute() else root / path]
    questions = []
    for path in files:
        for q in json.loads(path.read_text(encoding="utf-8")):
            q = dict(q)
            q["_file"] = path.name
            questions.append(q)
    return questions


def option_order(qid: str, shuffle: bool = True, seed: str = SHUFFLE_SEED) -> str:
    """The bank's letters in the order they are shown. Fixed per question ID, so a
    batch fetched later (or in another session) maps back the same way."""
    if not shuffle:
        return LETTERS
    letters = list(LETTERS)
    random.Random(f"{seed}:{qid}").shuffle(letters)
    return "".join(letters)


def question_prompt(q: dict, unit: str = "Domain", order: str = LETTERS, show_unit: bool = False) -> str:
    """The stem, any code, and the options in `order`. The key, explanation, and rationales
    stay hidden, and so does the domain unless show_unit is set: the real exam never says it."""
    lines = [f"{unit}: {q['domain_name']}", ""] if show_unit else []
    lines += [q["stem"], ""]
    if q.get("code"):
        lines += ["```python", q["code"], "```", ""]
    lines += [f"{shown}. {q['options'][bank]}" for shown, bank in zip(LETTERS, order)]
    return "\n".join(lines)


def canonicalize(result: dict, order: str) -> dict:
    """Map the letters the model chose (shown letters) back to the bank's letters."""
    if "error" in result:
        return result
    to_bank = dict(zip(LETTERS, order))
    out = dict(result)
    out["answer"] = to_bank[result["answer"]]
    out["other_defensible"] = [to_bank[L] for L in result.get("other_defensible", [])]
    out["shown_order"] = order
    return out


def clean_result(out) -> dict:
    """Reject anything that does not follow RESPONSE_SCHEMA instead of guessing at it."""
    if not isinstance(out, dict) or out.get("answer") not in set(LETTERS):
        got = out.get("answer") if isinstance(out, dict) else out
        keys = sorted(out) if isinstance(out, dict) else []
        return {"error": f"response does not follow the schema (answer {got!r}, keys {keys})"}
    try:
        out["confidence"] = max(0, min(100, int(out.get("confidence", 0))))
    except (TypeError, ValueError):
        return {"error": f"confidence is not a number: {out.get('confidence')!r}"}
    out["other_defensible"] = [L for L in out.get("other_defensible") or [] if L in set(LETTERS)]
    return out


def track_settings(root: Path, data_dir: str = "data", provider: str = "anthropic") -> dict:
    """System prompt, prompt label, and output files for a bank and provider. The CISSP bank
    audited by Claude keeps the original names; Gemini gets its own files so runs never clobber."""
    taxonomy = json.loads((root / data_dir / "taxonomy.json").read_text(encoding="utf-8"))
    track = taxonomy.get("track", {})
    suffix = "" if data_dir == "data" else "-" + data_dir.removeprefix("data-")
    if provider != "anthropic":
        suffix += f"-{provider}"
    return {
        "system": track.get("audit_prompt", SYSTEM_PROMPT),
        "unit": track.get("unit_name", "Domain"),
        "flags": root / "validation" / f"flags{suffix}.csv",
        "cache": root / "validation" / f".audit_cache{suffix}.json",
    }


def prompt_for(q: dict, settings: dict | None, shuffle: bool, show_unit: bool) -> tuple[str, str]:
    order = option_order(q["id"], shuffle)
    unit = settings["unit"] if settings else "Domain"
    return order, question_prompt(q, unit, order, show_unit)


def load_cache(cache: Path | None) -> dict:
    return json.loads(cache.read_text(encoding="utf-8")) if cache and cache.exists() else {}


def needs_audit(results: dict, qid: str) -> bool:
    """Missing, failed, or cached before shuffling existed (no shown_order): ask again."""
    r = results.get(qid)
    return r is None or "error" in r or "shown_order" not in r


# ---------- Anthropic (Claude) ----------

def request_params(prompt: str, model: str, effort: str, system: str = SYSTEM_PROMPT) -> dict:
    return {
        "model": model,
        "max_tokens": 16000,
        "system": system,
        "messages": [{"role": "user", "content": prompt}],
        "output_config": {"effort": effort, "format": {"type": "json_schema", "schema": RESPONSE_SCHEMA}},
    }


def parse_message(message) -> dict:
    if getattr(message, "stop_reason", None) == "refusal":
        return {"error": "model declined to answer"}
    text = next((b.text for b in message.content if b.type == "text"), "")
    try:
        out = json.loads(text)
    except json.JSONDecodeError:
        return {"error": f"unparseable response: {text[:200]}"}
    return clean_result(out)


def audit_sync(client, questions: list[dict], model: str, effort: str, cache: Path | None = None, progress=print,
               settings: dict | None = None, shuffle: bool = True, show_unit: bool = False, refresh: bool = False) -> dict:
    """One request per question. Results are cached so an interrupted run resumes."""
    import anthropic

    system = settings["system"] if settings else SYSTEM_PROMPT
    results = load_cache(cache)
    todo = list(questions) if refresh else [q for q in questions if needs_audit(results, q["id"])]
    for i, q in enumerate(todo, 1):
        order, prompt = prompt_for(q, settings, shuffle, show_unit)
        try:
            results[q["id"]] = canonicalize(parse_message(client.messages.create(**request_params(prompt, model, effort, system))), order)
        except anthropic.RateLimitError as exc:
            wait = int(exc.response.headers.get("retry-after", "30"))
            progress(f"rate limited; sleeping {wait}s")
            time.sleep(wait)
            results[q["id"]] = {"error": "rate limited; rerun to retry"}
        except anthropic.APIStatusError as exc:
            results[q["id"]] = {"error": f"API error {exc.status_code}: {exc.message}"}
        except anthropic.APIConnectionError:
            results[q["id"]] = {"error": "connection error; rerun to retry"}
        if cache:
            cache.write_text(json.dumps(results, indent=1), encoding="utf-8")
        if i % 10 == 0 or i == len(todo):
            progress(f"{i}/{len(todo)} audited")
    return results


def audit_batch(client, questions: list[dict], model: str, effort: str, poll_seconds: int = 60, progress=print,
                settings: dict | None = None, shuffle: bool = True, show_unit: bool = False) -> dict:
    """Message Batches API: half the cost, usually done within an hour."""
    from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
    from anthropic.types.messages.batch_create_params import Request

    system = settings["system"] if settings else SYSTEM_PROMPT
    orders, requests = {}, []
    for q in questions:
        orders[q["id"]], prompt = prompt_for(q, settings, shuffle, show_unit)
        requests.append(Request(custom_id=q["id"], params=MessageCreateParamsNonStreaming(**request_params(prompt, model, effort, system))))
    batch = client.messages.batches.create(requests=requests)
    progress(f"batch {batch.id} submitted with {len(questions)} requests")
    while batch.processing_status != "ended":
        time.sleep(poll_seconds)
        batch = client.messages.batches.retrieve(batch.id)
        progress(f"status {batch.processing_status}: {batch.request_counts.succeeded} succeeded, {batch.request_counts.processing} processing")
    results = {}
    for item in client.messages.batches.results(batch.id):
        if item.result.type == "succeeded":
            results[item.custom_id] = canonicalize(parse_message(item.result.message), orders[item.custom_id])
        else:
            results[item.custom_id] = {"error": f"batch request {item.result.type}"}
    return results


# ---------- Gemini ----------

def batch_schema(schema: dict = RESPONSE_SCHEMA) -> dict:
    """RESPONSE_SCHEMA in the form the Batch API honors (response_schema, an OpenAPI subset):
    no additionalProperties, and an explicit propertyOrdering so the rationale still comes first.
    In a 3-question test (2026-12-22) the Batch API ignored response_json_schema and the model
    wrote free-form JSON; response_schema was followed."""
    def convert(node):
        if isinstance(node, list):
            return [convert(v) for v in node]
        if not isinstance(node, dict):
            return node
        out = {k: convert(v) for k, v in node.items() if k != "additionalProperties"}
        if "properties" in node:
            out["property_ordering"] = list(node["properties"])
        return out
    return convert(schema)


def gemini_config(system: str, thinking_level: str = "high", tier: str = "standard", for_batch: bool = False) -> dict:
    """Structured output with the same schema as Claude. No temperature, top_p, or top_k
    (Gemini 4 ignores or rejects them) and no max_output_tokens cap, so thinking is never cut off."""
    config = {
        "system_instruction": system,
        "response_mime_type": "application/json",
        "thinking_config": {"thinking_level": thinking_level},
    }
    if for_batch:
        config["response_schema"] = batch_schema()
    else:
        config["response_json_schema"] = RESPONSE_SCHEMA
    if tier == "flex":
        config["service_tier"] = "flex"
    return config


def add_usage(usage: Counter, response) -> None:
    meta = getattr(response, "usage_metadata", None)
    if meta is None:
        return
    usage["requests"] += 1
    usage["input"] += meta.prompt_token_count or 0
    usage["output"] += meta.candidates_token_count or 0
    usage["thinking"] += meta.thoughts_token_count or 0


def parse_gemini(response) -> dict:
    text = getattr(response, "text", None)
    if not text:
        candidates = getattr(response, "candidates", None) or []
        reason = getattr(candidates[0], "finish_reason", None) if candidates else None
        return {"error": f"no answer returned (finish reason {getattr(reason, 'name', reason)})"}
    try:
        out = json.loads(text)
    except json.JSONDecodeError:
        return {"error": f"unparseable response: {text[:200]}"}
    return clean_result(out)


def audit_gemini_sync(client, questions: list[dict], model: str, thinking_level: str = "high", tier: str = "standard",
                      cache: Path | None = None, progress=print, settings: dict | None = None,
                      shuffle: bool = True, show_unit: bool = False, refresh: bool = False) -> tuple[dict, Counter]:
    """One request per question (standard or flex tier). Cached, so an interrupted run resumes."""
    import httpx
    from google.genai import errors

    config = gemini_config(settings["system"] if settings else SYSTEM_PROMPT, thinking_level, tier)
    results, usage = load_cache(cache), Counter()
    todo = list(questions) if refresh else [q for q in questions if needs_audit(results, q["id"])]
    for i, q in enumerate(todo, 1):
        order, prompt = prompt_for(q, settings, shuffle, show_unit)
        try:
            response = client.models.generate_content(model=model, contents=prompt, config=config)
            add_usage(usage, response)
            results[q["id"]] = canonicalize(parse_gemini(response), order)
        except errors.APIError as exc:
            if exc.code == 429:
                progress("rate limited; sleeping 30s")
                time.sleep(30)
            results[q["id"]] = {"error": f"API error {exc.code}: {exc.message}; rerun to retry"}
        except httpx.HTTPError:
            results[q["id"]] = {"error": "connection error; rerun to retry"}
        if cache:
            cache.write_text(json.dumps(results, indent=1), encoding="utf-8")
        if i % 10 == 0 or i == len(todo):
            progress(f"{i}/{len(todo)} audited")
    return results, usage


GEMINI_DONE = {"JOB_STATE_SUCCEEDED", "JOB_STATE_FAILED", "JOB_STATE_CANCELLED", "JOB_STATE_EXPIRED"}


def submit_gemini_batch(client, questions: list[dict], model: str, thinking_level: str = "high", progress=print,
                        settings: dict | None = None, shuffle: bool = True, show_unit: bool = False):
    """Batch API at half price. Returns the job; its name is what --resume-batch needs."""
    config = gemini_config(settings["system"] if settings else SYSTEM_PROMPT, thinking_level, for_batch=True)
    requests = []
    for q in questions:
        _, prompt = prompt_for(q, settings, shuffle, show_unit)
        requests.append({"contents": [{"role": "user", "parts": [{"text": prompt}]}], "config": config,
                         "metadata": {"id": q["id"]}})
    job = client.batches.create(model=model, src=requests, config={"display_name": f"answer-key-audit-{len(questions)}"})
    progress(f"batch {job.name} submitted with {len(questions)} requests (save this name to resume)")
    return job


def wait_gemini_batch(client, name: str, poll_seconds: int = 60, progress=print, max_poll_failures: int = 10, sleep=time.sleep):
    """Poll until the job ends. A failed poll (network blip, 429, 5xx) is retried with a growing
    wait; the job keeps running on Google's side either way, and --resume-batch can pick it up."""
    failures, job = 0, None
    while True:
        try:
            job = client.batches.get(name=name)
            failures = 0
        except Exception as exc:  # the SDK raises APIError or httpx errors; neither ends the job
            failures += 1
            if failures > max_poll_failures:
                raise RuntimeError(f"gave up polling {name} after {max_poll_failures} failures; "
                                   f"rerun with --resume-batch {name}") from exc
            wait = min(poll_seconds * 2 ** (failures - 1), 600)
            progress(f"poll failed ({type(exc).__name__}); retrying in {wait}s")
            sleep(wait)
            continue
        if job.state.name in GEMINI_DONE:
            return job
        progress(f"status {job.state.name}")
        sleep(poll_seconds)


def gemini_batch_results(job, questions: list[dict], shuffle: bool = True) -> tuple[dict, Counter]:
    """Inline responses come back in request order; metadata carries the ID when the API echoes it."""
    results, usage = {}, Counter()
    usage["id_echoed"] = 0
    if job.state.name != "JOB_STATE_SUCCEEDED":
        return {q["id"]: {"error": f"batch ended {job.state.name}"} for q in questions}, usage
    for i, item in enumerate(job.dest.inlined_responses or []):
        echoed = (item.metadata or {}).get("id")
        usage["id_echoed"] += bool(echoed)
        qid = echoed or questions[i]["id"]
        if item.error or not item.response:
            results[qid] = {"error": f"batch request failed: {getattr(item.error, 'message', 'no response')}"}
            continue
        add_usage(usage, item.response)
        results[qid] = canonicalize(parse_gemini(item.response), option_order(qid, shuffle))
    return results, usage


def estimate_cost(usage: Counter, model: str, total_questions: int = 1000) -> list[str]:
    """Cost of this run and the projected cost of total_questions, per pricing tier."""
    prices = GEMINI_PRICES.get(model)
    n = usage.get("requests", 0)
    if not prices or not n:
        return []
    billed_out = usage["output"] + usage["thinking"]
    lines = [
        f"Tokens over {n} requests: input {usage['input']:,}, answer {usage['output']:,}, thinking {usage['thinking']:,} "
        f"(per question: {usage['input'] / n:,.0f} in, {billed_out / n:,.0f} out including thinking).",
    ]
    for tier, (p_in, p_out) in prices.items():
        run = (usage["input"] * p_in + billed_out * p_out) / 1e6
        lines.append(f"  {tier:<8} this run ${run:,.3f}   projected {total_questions:,} questions ${run / n * total_questions:,.2f}")
    return lines


# ---------- Flags ----------

NO_ISSUE_PREFIXES = ("none", "no significant", "no flaw", "no issue", "no major", "n/a", "not applicable")


def has_item_issue(text: str) -> bool:
    """True when the model reported a real flaw. Models often answer "None significant." instead
    of leaving the field empty; counting that as an issue flagged 643 sound items in the first audit."""
    t = (text or "").strip().lower()
    return bool(t) and not t.startswith(NO_ISSUE_PREFIXES)


def make_flags(questions: list[dict], results: dict, model: str, threshold: int = DEFAULT_THRESHOLD) -> list[dict]:
    """results must already be in the bank's letters (see canonicalize)."""
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    flags = []
    for q in questions:
        r = results.get(q["id"], {"error": "not audited"})
        reasons = []
        if "error" in r:
            reasons.append(r["error"])
        else:
            if r["answer"] != q["answer"]:
                reasons.append("disagrees with key")
            if r["confidence"] < threshold:
                reasons.append(f"confidence below {threshold}")
            others = [L for L in r.get("other_defensible", []) if L != r["answer"]]
            if others:
                reasons.append("another option also defensible")
            if has_item_issue(r.get("item_issue", "")):
                reasons.append("item issue noted")
        if reasons:
            flags.append({
                "id": q["id"], "file": q["_file"], "domain": q["domain"], "subtopic": q["subtopic"],
                "difficulty": q["difficulty"], "type": q["type"], "key": q["answer"],
                "model_answer": r.get("answer", ""), "confidence": r.get("confidence", ""),
                "other_defensible": "".join(r.get("other_defensible", [])), "reasons": "; ".join(reasons),
                "model_rationale": r.get("rationale", ""), "item_issue": r.get("item_issue", ""),
                "model": model, "audited_at": stamp, "shown_order": r.get("shown_order", ""), "resolution": "",
            })
    return flags


def summarize(questions: list[dict], results: dict, flags: list[dict]) -> str:
    answered = [q for q in questions if "error" not in results.get(q["id"], {"error": 1})]
    agree = sum(results[q["id"]]["answer"] == q["answer"] for q in answered)
    return (
        f"Audited {len(answered)}/{len(questions)} questions. "
        f"Model agreed with the key on {agree}/{len(answered) or 1} ({agree / (len(answered) or 1):.0%}). "
        f"{len(flags)} flagged for review."
    )


def write_flags(flags: list[dict], path: Path, audited_ids: set[str]) -> None:
    """Rows for questions audited in this run are replaced; rows for other questions are kept.
    A non-empty resolution is a human note, so it outlives a re-audit: it is copied onto the new
    row, and a row whose question is no longer flagged is kept as it was."""
    previous = read_flags(path)
    existing = {qid: row for qid, row in previous.items()
                if qid not in audited_ids or (row.get("resolution") or "").strip()}
    for f in flags:
        old = (previous.get(f["id"], {}).get("resolution") or "").strip()
        existing[f["id"]] = dict(f, resolution=f.get("resolution") or old)
    with path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=FLAG_FIELDS, lineterminator="\n")
        writer.writeheader()
        for qid in sorted(existing):
            writer.writerow({k: existing[qid].get(k, "") for k in FLAG_FIELDS})


def read_flags(path: Path) -> dict[str, dict]:
    if not path.exists():
        return {}
    with path.open(encoding="utf-8", newline="") as fh:
        return {row["id"]: row for row in csv.DictReader(fh)}


FLAG_REASONS = ("disagrees with key", "confidence below", "another option also defensible", "item issue noted")


def is_error_row(row: dict) -> bool:
    """A row whose reasons are not audit findings: the question was never answered (API or batch error)."""
    reasons = [r.strip() for r in (row.get("reasons") or "").split(";") if r.strip()]
    return any(not r.startswith(FLAG_REASONS) for r in reasons)


def compare_flags(a: dict[str, dict], b: dict[str, dict], threshold: int = DEFAULT_THRESHOLD) -> list[dict]:
    """Rows for human review when two auditors ran (a = Claude, b = Gemini). A question absent
    from a file was not flagged there, so that model agreed with the key.

    priority "review first": either run failed on it, either model disagrees with the key,
        or both models say another option is defensible.
    priority "review later": only b says another option is defensible, or b is below threshold.
    """
    def answer(rows, qid):
        row = rows.get(qid)
        return (row.get("model_answer") or "?") if row else "key"

    def has(row, reason):
        return reason in (row.get("reasons") or "")

    def low(row):
        try:
            return int(row.get("confidence") or 100) < threshold
        except ValueError:
            return False

    out = []
    for qid in sorted(set(a) | set(b)):
        ra, rb = a.get(qid, {}), b.get(qid, {})
        if is_error_row(ra) or is_error_row(rb):
            why, priority = "audit error: rerun", "review first"
        elif has(ra, "disagrees with key") or has(rb, "disagrees with key"):
            why, priority = "disagrees with key", "review first"
        elif has(ra, "another option also defensible") and has(rb, "another option also defensible"):
            why, priority = "both: another option defensible", "review first"
        elif has(rb, "another option also defensible") or low(rb):
            why, priority = "only b: " + ("another option defensible" if has(rb, "another option also defensible") else f"confidence below {threshold}"), "review later"
        else:
            continue
        out.append({
            "priority": priority, "id": qid, "key": ra.get("key") or rb.get("key"), "why": why,
            "answer_a": answer(a, qid), "answer_b": answer(b, qid),
            "defensible_a": ra.get("other_defensible", ""), "defensible_b": rb.get("other_defensible", ""),
            "confidence_a": ra.get("confidence", ""), "confidence_b": rb.get("confidence", ""),
        })
    out.sort(key=lambda r: (r["priority"] != "review first", r["id"]))
    return out


# ---------- Command line ----------

def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--provider", default="anthropic", choices=["anthropic", "gemini"])
    parser.add_argument("--target", default="all", help="'all' or a batch file path")
    parser.add_argument("--data-dir", default="data", help="bank folder (default: data; the Python track is data-python)")
    parser.add_argument("--model", default=None, help="default: claude-sonnet-5 (anthropic), gemini-4-neon (gemini)")
    parser.add_argument("--effort", default="high", choices=["low", "medium", "high", "max"], help="Claude only")
    parser.add_argument("--thinking-level", default="high", choices=THINKING_LEVELS, help="Gemini only")
    parser.add_argument("--tier", default="standard", choices=["standard", "flex"],
                        help="Gemini sync mode only: flex is half price but may be slower or briefly unavailable")
    parser.add_argument("--mode", default="sync", choices=["sync", "batch"])
    parser.add_argument("--resume-batch", default="", help="Gemini: fetch the results of an earlier batch job by name")
    parser.add_argument("--no-shuffle", action="store_true", help="show options in the bank's order")
    parser.add_argument("--show-unit", action="store_true", help="tell the model the domain (off: the real exam never does)")
    parser.add_argument("--threshold", type=int, default=DEFAULT_THRESHOLD)
    parser.add_argument("--limit", type=int, default=0, help="audit only the first N questions (smoke test)")
    parser.add_argument("--ids", nargs="+", default=None,
                        help="audit only these question IDs, asked fresh even if cached (re-audit after an edit)")
    parser.add_argument("--estimate-for", type=int, default=1000, help="question count for the projected cost")
    args = parser.parse_args(argv)

    model = args.model or DEFAULT_MODELS[args.provider]
    shuffle = not args.no_shuffle
    settings = track_settings(ROOT, args.data_dir, args.provider)
    questions = load_questions(ROOT, args.target, args.data_dir)
    if args.ids:
        unknown = sorted(set(args.ids) - {q["id"] for q in questions})
        if unknown:
            print(f"Not in {args.target}: {unknown}", file=sys.stderr)
            return 2
        questions = [q for q in questions if q["id"] in set(args.ids)]
    if args.limit:
        questions = questions[: args.limit]
    opts = {"settings": settings, "shuffle": shuffle, "show_unit": args.show_unit}
    refresh = bool(args.ids)
    usage = Counter()

    if args.provider == "anthropic":
        import anthropic

        if not os.environ.get("ANTHROPIC_API_KEY"):
            print("Set ANTHROPIC_API_KEY in the environment (never in a file in this repo).", file=sys.stderr)
            return 2
        client = anthropic.Anthropic()
        label = model
        if args.mode == "batch":
            results = audit_batch(client, questions, model, args.effort, **opts)
        else:
            results = audit_sync(client, questions, model, args.effort, cache=settings["cache"], refresh=refresh, **opts)
    else:
        from google import genai

        key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
        if not key:
            print("Set GEMINI_API_KEY in the environment (never in a file in this repo).", file=sys.stderr)
            return 2
        client = genai.Client(api_key=key)
        label = f"{model} ({args.thinking_level})"
        # One cache per model and thinking level, so a resumed run never mixes them. Batch results
        # land in it too: every rationale is kept locally, and a sync rerun retries only the errors.
        cache = settings["cache"].with_name(f"{settings['cache'].stem}-{model}-{args.thinking_level}.json")
        if args.resume_batch or args.mode == "batch":
            name = args.resume_batch or submit_gemini_batch(client, questions, model, args.thinking_level, **opts).name
            job = wait_gemini_batch(client, name)
            results, usage = gemini_batch_results(job, questions, shuffle)
            cache.write_text(json.dumps({**load_cache(cache), **results}, indent=1), encoding="utf-8")
            print(f"Batch {name}: question ID echoed back in metadata for {usage['id_echoed']}/{len(results)} responses.")
            tier = "batch"
        else:
            results, usage = audit_gemini_sync(client, questions, model, args.thinking_level, args.tier,
                                               cache=cache, refresh=refresh, **opts)
            tier = args.tier
        if usage:
            print(f"Pricing used for this run: {tier}.")

    flags = make_flags(questions, results, label, args.threshold)
    write_flags(flags, settings["flags"], {q["id"] for q in questions})
    print(summarize(questions, results, flags))
    for line in estimate_cost(usage, model, args.estimate_for):
        print(line)
    print(f"Flags written to {settings['flags'].relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
