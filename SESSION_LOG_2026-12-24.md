# Recall upgrade: setup

- **Goal:** turn the most useful remaining `knowledge` questions into short scenarios, up to about 15 per domain, one domain per session.
- **Baseline:** 312 questions are type `knowledge`; 264 of them have not been rewritten since the pilot began. Bank v2.0, no question changed here.
- **New:** `validation/recall_queue.py` ranks those 264. `CLAUDE.md` holds the working rules, so a session can start from one line.
- **Changed:** `rewrite_metrics.py check` takes `--allow-type`, which accepts a knowledge question promoted to a judgment type. Without it, the check would fail every promotion. The default is the same as before.
- **Fixed:** the README and `progress.json` still described the full pass as unfinished.
- **Outline:** the bank stays on the 2024 outline.
- **Not done here:** question edits. Their source text is kept outside this repository, and editing the built files would be undone by the next rebuild.

# Glossary covers questions and options (app 0.17.0)

- **Report:** D3-0053 has "UEFI Secure Boot" in an option, and nothing said what UEFI is.
- **Cause:** the glossary, and the test that guards it, read only the explanation text.
- **Fix:** the list under an explanation now also covers the question and its options, and the test checks them. 44 entries added, including UEFI, PKI, NAC, SDLC, VoIP, DKIM, and TOCTOU. It still appears only after a question is answered.
- **Length:** at most 9 entries under one explanation, and 3 or fewer for 90% of questions.
- No question changed.
