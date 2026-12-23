#!/usr/bin/env python3
"""Scan the 40 pilot questions for leftover clues. It lists things to read by hand; it is not a pass or fail gate.

    python validation/pilot_scan.py           # counts and flagged IDs
    python validation/pilot_scan.py --json    # the same, with details
"""
from __future__ import annotations

import json
import re
import statistics
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pilot_metrics as pm  # noqa: E402

ROOT_LEN = 5
STOP = set("about after again against because before being below between could other should their there these those under until where "
           "which while would first company security".split())
PAIR = re.compile(r",? and ", re.I)


def tokens(text: str) -> list[str]:
    return re.findall(r"[a-z0-9]+", text.lower().replace("'s", ""))


def matches(option: str, stem: str) -> set[str]:
    """Option words that echo the stem: same first five letters, or the same letters once spaces and hyphens go."""
    st, ot = tokens(stem), tokens(option)
    joined = {a + b for a, b in zip(st, st[1:])}
    roots = {w[:ROOT_LEN] for w in st if len(w) >= ROOT_LEN and w not in STOP} | {j[:ROOT_LEN + 2] for j in joined if len(j) >= ROOT_LEN + 2}
    hits = {w[:ROOT_LEN] for w in ot if len(w) >= ROOT_LEN and w not in STOP and w[:ROOT_LEN] in {r for r in roots if len(r) == ROOT_LEN}}
    hits |= {w for w in ot if len(w) >= ROOT_LEN + 2 and w in joined}
    hits |= {a + b for a, b in zip(ot, ot[1:]) if len(a + b) >= ROOT_LEN + 2 and a + b in st}
    return hits


def scan(bank: dict | None = None, ids: list[str] | None = None) -> dict:
    bank = bank or pm.load()
    out = {"echo_only_in_key": {}, "pair_only_in_key": [], "pair_only_missing_from_key": [], "word_spread_over_20_percent": {}}
    for i in ids or [x["id"] for x in pm.pilot()["items"]]:
        q = bank[i]
        key, opts = q["answer"], q["options"]
        hits = {L: matches(opts[L], q["stem"]) for L in "ABCD"}
        echo = hits[key] - set().union(*(hits[L] for L in pm.wrong(q)))
        if echo:
            out["echo_only_in_key"][i] = sorted(echo)
        pair = {L: bool(PAIR.search(opts[L])) for L in "ABCD"}
        if pair[key] and not any(pair[L] for L in pm.wrong(q)):
            out["pair_only_in_key"].append(i)
        if not pair[key] and all(pair[L] for L in pm.wrong(q)):
            out["pair_only_missing_from_key"].append(i)
        n = {L: len(opts[L].split()) for L in "ABCD"}
        mean = statistics.mean(n.values())
        if any(abs(v - mean) > 0.2 * mean for v in n.values()):
            out["word_spread_over_20_percent"][i] = n
    return out


if __name__ == "__main__":
    result = scan()
    if "--json" in sys.argv:
        print(json.dumps(result, indent=1))
    else:
        for name, found in result.items():
            print(f"{name}: {len(found)} of 40: {', '.join(found) or 'none'}")
