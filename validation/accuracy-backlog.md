# Accuracy backlog (from the Gemini Neon audit)

Read-only list, made 2026-12-22 from `validation/flags-gemini.csv`. No question had been edited for it when it was made; fixes are marked below. Every answer key here was confirmed by both audits (Claude and Gemini Neon); these items are about wording in the options, not the key.

How the list was made: 70 of Gemini's 606 item-issue comments match ambiguity or accuracy keywords. 11 of those also match factual-accuracy words ("incorrect", "outdated", "technically"). A manual read kept 3: the other 8 call distractors "obviously incorrect", which is a weak-distractor comment, not a factual error.

Before changing anything, check each item against a primary source (the ISC2 CBK, NIST, or the relevant RFC). Edit `cissp-practice-worklog/src/*.txt`, rebuild with `build_batch.py`, and record the outcome in the `resolution` column of `flags-gemini.csv`. Letters inside Gemini's comments are the letters it saw; **shown as** translates them (shown letter = bank letter).

## Likely accuracy fixes

- [x] **D3-0074** (Site and facility design, key D; shown as A=D, B=B, C=C, D=A). Gemini: the keyed option uses the older term "mantrap"; current ISC2 material prefers "access control vestibule". Suggested fix: use "access control vestibule (mantrap)" in the option and the explanation. **Fixed in the full pass, D3 (bank v1.5):** the option says "vestibule (mantrap)" and the explanation gives the full term.
- [x] **D3-0120** (PKI and key management, key B; shown as A=A, B=B, C=D, D=C). Gemini: the keyed option is technically imprecise. Giving sensitive services their own certificates still leaves them open to impersonation while a `*.example.com` wildcard key sits on low-security hosts. Suggested fix: say the wildcard is replaced or scoped to a separate subdomain. **Fixed in the full pass, D3 (bank v1.5):** the keyed option now retires the wildcard and gives each service its own certificate.

## Possible gap (check scope first)

- [x] **D5-0094** (Provisioning lifecycle, key A; shown as A=A, B=B, C=D, D=C). Gemini: the item does not say whether a returning user should get a new unique account rather than a reused one, which matters for auditability. Decide whether this is in scope for the question before editing. **Fixed in the full pass, D5 (bank v1.7):** the question now says the company gives each person one user ID for life, so reusing the account is not the issue, and the explanation says why that is fine.
