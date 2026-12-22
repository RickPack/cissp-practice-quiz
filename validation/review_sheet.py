#!/usr/bin/env python3
"""Build one HTML page for reviewing flagged questions side by side.

For each row of a review list (default: validation/review-cross-model.csv) it shows the stem,
all four options with the key and each model's alternative marked, the bank's explanation and
distractor rationales, and both auditors' reasoning. Letters inside a model's reasoning are the
letters THAT model saw; the "saw" line translates them to the bank's letters.

    python validation/review_sheet.py                       # writes validation/review-sheet.html
    python validation/review_sheet.py --ids D2-0028 D7-0121 # only these questions
"""
from __future__ import annotations

import argparse
import csv
import html
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import audit  # noqa: E402

ROOT = audit.ROOT


def esc(text) -> str:
    return html.escape(str(text or ""))


def saw_line(order: str) -> str:
    if not order or order == "ABCD":
        return "saw the options in the bank's order"
    return "saw " + ", ".join(f"its {shown} = bank {bank}" for shown, bank in zip("ABCD", order))


def auditor_block(name: str, row: dict) -> str:
    if not row:
        return f"<div class='aud'><h4>{esc(name)}</h4><p>Not flagged: agreed with the key, nothing else defensible.</p></div>"
    issue = row.get("item_issue") or ""
    return (
        f"<div class='aud'><h4>{esc(name)} <span class='meta'>answer {esc(row.get('model_answer'))}, "
        f"confidence {esc(row.get('confidence'))}, also defensible: {esc(row.get('other_defensible') or 'none')}</span></h4>"
        f"<p class='meta'>{esc(saw_line(row.get('shown_order', '')))}</p>"
        f"<p>{esc(row.get('model_rationale'))}</p>"
        + (f"<p><b>Item issue:</b> {esc(issue)}</p>" if issue else "")
        + "</div>"
    )


def card(q: dict, review: dict, claude: dict, gemini: dict) -> str:
    alt_a = set(claude.get("other_defensible", ""))
    alt_b = set(gemini.get("other_defensible", ""))
    opts = []
    for L in "ABCD":
        tags = []
        if L == q["answer"]:
            tags.append("<span class='tag key'>KEY</span>")
        if L in alt_a:
            tags.append("<span class='tag a'>Claude alt</span>")
        if L in alt_b:
            tags.append("<span class='tag b'>Gemini alt</span>")
        why = q.get("distractor_rationales", {}).get(L, "")
        cls = "opt keyopt" if L == q["answer"] else ("opt altopt" if L in alt_a | alt_b else "opt")
        opts.append(
            f"<li class='{cls}'><b>{L}.</b> {esc(q['options'][L])} {''.join(tags)}"
            + (f"<div class='why'>Why it is wrong (bank): {esc(why)}</div>" if why and L != q["answer"] else "")
            + "</li>"
        )
    code = f"<pre>{esc(q['code'])}</pre>" if q.get("code") else ""
    return f"""
<section id="{esc(q['id'])}">
  <h2>{esc(q['id'])} <span class="meta">{esc(q.get('domain_name'))} · {esc(q.get('subtopic'))} · {esc(q.get('difficulty'))} · {esc(q.get('type'))}</span></h2>
  <p class="pri">{esc(review.get('priority'))}: {esc(review.get('why'))}</p>
  <p class="stem">{esc(q['stem'])}</p>{code}
  <ol class="opts">{''.join(opts)}</ol>
  <details open><summary>Bank explanation</summary><p>{esc(q.get('explanation'))}</p></details>
  <div class="auds">{auditor_block('Claude', claude)}{auditor_block('Gemini', gemini)}</div>
  <p class="decide">Decide: keep as is · change the key · sharpen the stem · weaken the alternative on its single reason for being wrong. Record it in the <code>resolution</code> column.</p>
</section>"""


STYLE = """
body{font:16px/1.5 system-ui,sans-serif;max-width:880px;margin:2rem auto;padding:0 1rem;color:#1d1d1f}
h1{font-size:1.5rem}h2{font-size:1.2rem;margin-top:2.5rem;border-top:2px solid #ddd;padding-top:1rem}
.meta{font-weight:normal;color:#666;font-size:.85rem}.pri{color:#8a4b00;font-weight:600}
.stem{font-size:1.05rem}.opts{list-style:none;padding:0}.opt{padding:.5rem .75rem;margin:.35rem 0;border:1px solid #ddd;border-radius:6px}
.keyopt{border-color:#1a7f37;background:#eefbf1}.altopt{border-color:#b26a00;background:#fff6e5}
.tag{font-size:.75rem;padding:.05rem .4rem;border-radius:4px;margin-left:.3rem;color:#fff}.key{background:#1a7f37}.a{background:#6b4fbb}.b{background:#1f6feb}
.why{font-size:.85rem;color:#555;margin-top:.25rem}.auds{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.aud{border:1px solid #e3e3e3;border-radius:6px;padding:.5rem .75rem;font-size:.92rem}.aud h4{margin:.2rem 0}
.decide{font-size:.85rem;color:#555}pre{background:#f6f8fa;padding:.75rem;overflow:auto}
nav a{margin-right:.75rem}@media(max-width:640px){.auds{grid-template-columns:1fr}}
"""


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--review", default=str(ROOT / "validation" / "review-cross-model.csv"))
    parser.add_argument("--claude", default=str(ROOT / "validation" / "flags.csv"))
    parser.add_argument("--gemini", default=str(ROOT / "validation" / "flags-gemini.csv"))
    parser.add_argument("--data-dir", default="data")
    parser.add_argument("--ids", nargs="*", help="only these question IDs")
    parser.add_argument("--out", default=str(ROOT / "validation" / "review-sheet.html"))
    args = parser.parse_args(argv)

    with open(args.review, encoding="utf-8", newline="") as fh:
        review = {r["id"]: r for r in csv.DictReader(fh)}
    ids = args.ids or list(review)
    bank = {q["id"]: q for q in audit.load_questions(ROOT, "all", args.data_dir)}
    claude, gemini = audit.read_flags(Path(args.claude)), audit.read_flags(Path(args.gemini))
    missing = [i for i in ids if i not in bank]
    if missing:
        print(f"Not in the bank: {missing}", file=sys.stderr)
        return 1
    nav = " ".join(f"<a href='#{esc(i)}'>{esc(i)}</a>" for i in ids)
    body = "".join(card(bank[i], review.get(i, {}), claude.get(i, {}), gemini.get(i, {})) for i in ids)
    Path(args.out).write_text(
        f"<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
        f"<title>Audit review sheet</title><style>{STYLE}</style></head><body><h1>Audit review sheet: {len(ids)} questions</h1>"
        f"<p>Green = the key. Amber = an option a model called also defensible.</p><nav>{nav}</nav>{body}</body></html>\n",
        encoding="utf-8",
    )
    print(f"{len(ids)} questions written to {Path(args.out).name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
