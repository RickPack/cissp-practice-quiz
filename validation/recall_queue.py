#!/usr/bin/env python3
"""Rank the recall questions no earlier pass has rewritten, worst first. Read-only.

    python validation/recall_queue.py                                # counts per domain
    python validation/recall_queue.py --domain 5 --limit 15          # one batch: IDs and why
    python validation/recall_queue.py --progress PATH_TO_BACKUP.json # misses per domain, from the app's Export progress
"""
import argparse, json, sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pilot_metrics as pm  # noqa: E402
import pilot_scan  # noqa: E402

START = "95390b1"  # the last commit before the full pass
bank, start = pm.load(), pm.load(START)
done = {x["id"] for x in pm.pilot()["items"]} | {i for i in bank if bank[i] != start.get(i)}
guessed = json.loads((pm.ROOT / "validation/full-pass/gemini-options-baseline.json").read_text(encoding="utf-8"))["times_right"]
ids = [i for i, q in bank.items() if q["type"] == "knowledge" and i not in done]
echo = pilot_scan.scan(bank, ids)["echo_only_in_key"]


def why(i):
    q, sizes = bank[i], [len(t) for t in bank[i]["options"].values()]
    tests = {"short stem": len(q["stem"].split()) <= 20, "guessed 3 of 3": guessed.get(i) == 3,
             "echo in key": i in echo, "uneven options": max(sizes) > 2.2 * min(sizes)}
    return [k for k, hit in tests.items() if hit]


ap = argparse.ArgumentParser()
ap.add_argument("--domain", type=int, choices=range(1, 9))
ap.add_argument("--limit", type=int, default=15)
ap.add_argument("--progress", type=Path)
a = ap.parse_args()
if a.progress:
    data = json.loads(a.progress.read_text(encoding="utf-8")).get("data") or {}
    deck = Counter(i[:2] for i in data.get("cissp-diagnostic:review") or {})
    # The practice exam and the sprint are saved apart, so an answer in either one counts.
    replies = [r for slot in ("session", "sprint") for r in ((data.get(f"cissp-diagnostic:{slot}") or {}).get("responses") or {}).items()]
    seen, right = Counter(i[:2] for i, _ in replies), Counter(i[:2] for i, r in replies if i in bank and r == bank[i]["answer"])
    for d in sorted(set(deck) | set(seen)):
        print(d, f"deck cards {deck[d]}, last session and sprint {right[d]} of {seen[d]} right")
elif a.domain:
    for i in sorted((i for i in ids if bank[i]["domain"] == a.domain), key=lambda i: (-len(why(i)), i))[: a.limit]:
        print(i, bank[i]["difficulty"], "|", ", ".join(why(i)) or "-", "|", bank[i]["stem"])
else:
    print(len(ids), dict(sorted(Counter(i[:2] for i in ids).items())))
    print("two or more signs:", dict(sorted(Counter(i[:2] for i in ids if len(why(i)) > 1).items())))
