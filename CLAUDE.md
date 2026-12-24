# Working notes for Claude Code

CISSP practice bank (1,000 questions) and a static site. Every push to `main` deploys. Goal: help the owner pass the CISSP.
Current work: the recall upgrade. State: `recall_upgrade` in `validation/full-pass/progress.json`. "Run the next recall unit" means the steps below, for one domain.

## Rules
- Never hand-edit `data/batches/*.json`. They are built by `build_batch.py` from `src/*.txt` in a worklog folder kept outside this repository. No worklog on this machine: do not edit questions.
- Before editing, `git status` and a rebuild must show no diff. Otherwise stop and ask. Never discard uncommitted work.
- Keep 1,000 questions, IDs, domain counts, and for each edited question the keyed letter, domain, subtopic, difficulty, `references_topic`, and `version`. `type` may only go from `knowledge` to `application` or `managerial_best_first_most`.
- Stay on the 2024 exam outline. Do not change domain weights, or rewrite to the April 2027 outline.
- Original questions only. Nothing confidential or employer-specific anywhere: no employer, team, internal system, initiative, or colleague names, and no proprietary data or definitions.
- This repository is public: no local paths, keys, progress exports, or drill scores.
- Gemini: $5.00 cap in total, enforced by `rewrite_metrics.py`. No full-bank `audit.py` runs. Options-only scores are not a target.

## Save tokens
- Never open whole: `validation/flags*.csv`, `review-defensible.csv`, `*-before-after.md`, `gemini-*.json`, `data/batches/*.json`, `README.md`, `SESSION_LOG_*.md`. Filter with grep or a short Python script.
- Read the unit's source blocks once and edit them in one scripted pass. Run full tests once per unit, through `tail`.
- One domain per session. Session log entry: 25 lines or fewer, in the worklog folder, never in this repository.

## One recall unit
Windows: set `PYTHONUTF8=1` first. `N` is the domain.
1. `python validation/recall_queue.py --domain N --limit 25`. Mark each PROMOTE (15 at most) or KEEP (the exam needs the bare fact). Show one line each and carry on.
2. Branch `claude/recall-dN`. Write, rebuild, then `python validation/rewrite_metrics.py check --base origin/main --allow-type --ids-file FILE` until all gates pass, before any model reads the draft.
3. Blind check, question showing: a fresh subagent (`payload b`), and `rewrite_metrics.py gemini b --name dN-recall-r1 --seeds 1 --ids-file FILE`. Each at least 90%. One revision round; if two answers are still defensible, restore the original.
4. `python validation/validate.py --strict`, the same with `--data-dir data-python`, `python -m unittest discover -s validation -p "test_*.py"`, `npm test`. New abbreviations go in `lib/glossary.js`.
5. Note the change in `resolution` in both flags files, raise `bank_version` by 0.1, update `progress.json`, add the log entry, open one PR. The owner merges.
6. **Drill the owner, last:** 6 questions, one at a time, question and options only (`python validation/rewrite_metrics.py payload b --seed NAME --ids ...`). Use `flagged_to_drill` first, then earlier rewrites. After each reply: the deciding fact, why the closest wrong answer loses, one general rule. A good argument for another option may mean the question is flawed. Record decisions on flagged questions in `validation/flags.csv`, `resolution` column.

## Writing
- **Question:** 25 to 45 words with one deciding fact (constraint, order, owner, legal duty, safety, availability). Without it, another option would win. Assume the definition is known. BEST, MOST, FIRST, or PRIMARY only when options really compete. Bold **NOT**, **EXCEPT**, **LEAST**.
- **Options:** four sensible actions of the same kind and level. The key must not be the only one that both cuts the risk and respects the constraint. Assign key length ranks in rotation before drafting; keep options within 20% of their mean length. Avoid absolutes, and words from the question that appear only in the key.
- **Explanation:** 45 to 70 words: the deciding fact, why the closest wrong answer loses, one reusable rule. Each wrong-answer reason says what fails.
- Check disputed or dated facts against NIST, an RFC, or ISC2's public outline.
