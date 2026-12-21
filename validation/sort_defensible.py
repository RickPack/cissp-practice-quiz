#!/usr/bin/env python3
"""Write the audit's "another option also defensible" rows, riskiest first.

Reads validation/flags.csv and writes validation/review-defensible.csv: only rows
whose reasons include "another option also defensible", sorted by the model's
confidence (lowest first), then by how many other options it defended, then by ID.
A "rank" column is added in front. Record resolutions in flags.csv, not here;
re-run this script after a new audit.

    python validation/sort_defensible.py
    python validation/sort_defensible.py --flags validation/flags-python.csv --out validation/review-defensible-python.csv
"""
from __future__ import annotations

import argparse
import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REASON = "another option also defensible"


def n_alternatives(row: dict) -> int:
    return len([x for x in row["other_defensible"].replace(";", ",").split(",") if x.strip()])


def sort_rows(rows: list[dict]) -> list[dict]:
    picked = [r for r in rows if REASON in r["reasons"]]
    return sorted(picked, key=lambda r: (int(r["confidence"] or 0), -n_alternatives(r), r["id"]))


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--flags", default=str(ROOT / "validation" / "flags.csv"))
    parser.add_argument("--out", default=str(ROOT / "validation" / "review-defensible.csv"))
    args = parser.parse_args(argv)
    with open(args.flags, encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        fields, rows = reader.fieldnames or [], list(reader)
    ranked = sort_rows(rows)
    with open(args.out, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["rank"] + fields, lineterminator="\n")
        writer.writeheader()
        for i, row in enumerate(ranked, 1):
            writer.writerow({"rank": i, **row})
    print(f"{len(ranked)} rows written to {Path(args.out).name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
