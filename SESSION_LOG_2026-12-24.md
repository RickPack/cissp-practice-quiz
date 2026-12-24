# Recall upgrade: setup

- **Goal:** turn the most useful remaining `knowledge` questions into short scenarios, up to about 15 per domain, one domain per session.
- **Baseline:** 312 questions are type `knowledge`; 264 of them have not been rewritten since the pilot began. Bank v2.0, no question changed here.
- **New:** `validation/recall_queue.py` ranks those 264. `CLAUDE.md` holds the working rules, so a session can start from one line.
- **Changed:** `rewrite_metrics.py check` takes `--allow-type`, which accepts a knowledge question promoted to a judgment type. Without it, the check would fail every promotion. The default is the same as before.
- **Fixed:** the README and `progress.json` still described the full pass as unfinished.
- **Outline:** the bank stays on the 2024 outline.
- **Not done here:** question edits. Their source text is kept outside this repository, and editing the built files would be undone by the next rebuild.
