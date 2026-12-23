# iPhone and iPad: "it reads, you tap"

- **Report (0.12.0, iPhone):** hands-free missed question 3, heard question 4, missed question 5, then heard it later. The person did not leave the app.
- **Earlier diagnosis corrected:** the 2026-12-22 log blamed the app for cutting mic sessions short. Two real voice logs do not support that. What fits is the time since the mic last heard an answer: all six sessions opened within 47 seconds heard nothing, and all four opened after 59 seconds or more worked. One worked two seconds after a cut. This is a pattern in two logs from one phone, not proof.
- **Decision (user):** stop trying to repair hands-free on iOS. Label it unreliable, with no iOS version number, and make reading aloud plus tapping the main way to study there.

## Changes, iPhone and iPad only
- Voice starts off each time the app opens, in the quiz and in commute mode. It can still be turned on, next to a note saying it is unreliable.
- A saved hands-free choice becomes "read each question automatically". Nobody else has reading turned on for them.
- Commute mode describes tapping instead of speaking. It already played without voice.
- Other browsers are unchanged.

## Verification
- JavaScript tests: 324 before, 327 after. The 324 all still pass and 3 are new.
- Python tests: 37 before and after. Both banks: 0 hard failures.
- Chrome set up as an iPhone, at 390 px and 320 px: saved hands-free becomes automatic reading, a tap reads the feedback, Next reads the next question, commute mode works by tapping, and the mic never opens unless voice is turned on. Desktop keeps voice, hands-free, and its wording. The earlier browser checks were run again.
- **Not tested on a real iPhone.**

# Read-back removed

- **Decision (user):** remove "Read back and confirm my answer" everywhere. A heard letter is now always saved at once, which is what unticking the box used to do. The yes/no step, its messages, and its word lists are gone.
- **Effect:** a mis-heard letter is saved too. In an exam it can be changed. In a sprint the first answer counts, so it cannot.
- **Saved data:** the old saved choice is ignored. No key changed.

## Verification
- JavaScript tests: 327 before, 312 after. 15 tests that covered only the read-back were removed. Tests that ran both with and without it now cover the one remaining behaviour.
- Python tests: 37 before and after.
- The browser checks were run again with an old saved "read back" choice in place.
- **Not tested on a real iPhone.**

# Pilot: 40 BEST / FIRST / MOST questions rewritten

- **Why:** the right answer could be picked from the options alone. In a first test on 40 random questions that worked for 35, including 17 of 17 BEST/FIRST/MOST questions.
- **Selected:** 5 per domain, by a fixed score in `validation/pilot_metrics.py`, plus D3-0114 by hand. IDs are in `validation/pilot/items.json`.
- **Method:** edits were applied to the bank's source text and built with the usual build script, which is kept outside this repository. No keyed letter, topic, difficulty, or type changed. No key was found to be wrong.

## Batches
- **Batches 1 to 4 (10 each):** domains 1 and 2, 3 and 4, 5 and 6, 7 and 8. Each passed the bank validator with 0 failures and 0 warnings when it was built.
- **Round 1 result:** Test B 40 of 40. Test A 28 of 40 on the fast model and 38 of 40 on the strong model, above the ceiling of 20. Removing the wording clues was not enough: the right answer still sounded the wisest.
- **Revision, once, for the 28 questions the fast model still picked:** the deciding fact moved into the question, and each wrong answer became one that would win without that fact.
- **Round 2 result:** Test A 19 of 40 on the fast model, Test B 28 of 28 on the revised questions.

## Before and after
| Measure | Before | After | Target |
|---|---|---|---|
| Test A, fast model (pass or fail) | 39 of 40 | 19 of 40 | 16 or fewer; ceiling 20 |
| Test A, fast model, two more shuffles | not run | 17 and 14 of 40 | for information |
| Test A, strong model | 40 of 40 | 35 of 40 | for information |
| Test B, strong model | not run | 40 of 40, no ties | 36 or more |
| Extreme words, key / wrong answers | 2.5% / 66.7% | 0.0% / 0.0% | gap within 5 points |
| Governance words, key / wrong answers | 10.0% / 5.0% | 0.0% / 6.7% | gap within 10 points |
| Key length rank, longest to shortest | 30% / 55% / 8% / 8% | 23% / 26% / 24% / 27% | none above 35% |
| Questions with an option outside 20% of the mean length | 11 | 0 | 0 |
| Share of option words also in the question, key / wrong answers | 19.4% / 24.4% | 23.5% / 23.9% | for information |
| Questions where a question word appears only in the key | 18 | 21 | for information |
| Median explanation length, words | 26 | 64 | about 70 at most |

Test A shows only the options. Test B shows the question and options without the key. Each run was a fresh agent that made one read of a numbered file with no question IDs. The pass or fail run was named before it started.

## What this does and does not show
- The hard ceiling was met. The target of 16 was missed.
- **The strong model still picks 35 of 40 from the options alone.** It knows the subject well enough to guess the scenario behind them.
- Two flags in `validation/pilot/review-notes.json` point to possible misreadings (D3-0025, D3-0009). They were left as tested, so the scores describe the published text.
- The tests used Claude models on questions written by a Claude model. No other model family and no person has checked the 40 yet. Rows for them in both flags files describe the old wording.
- Keys now use no governance words, against 6.7% of wrong answers. That is inside the limit, but a larger rollout should keep some in keys, or "never pick the policy answer" becomes a new clue.

## Notes from the Test B reviewer (none was a tie)
- **D2-0006:** 'Mailboxes that may be relevant' presumes some idea of scope; pausing the whole job would be cleaner.
- **D3-0009:** Assumes standby controllers that the question does not mention.
- **D3-0025:** 'No preset password' could be misread as 'no password'. The option does not say that the installer must set one.
- **D4-0058:** Isolating critical systems first is a reasonable interim step.
- **D4-0091:** A documented exception is common in practice, but leaves the public servers exposed.
- **D6-0072:** Management sign-off is a strong competitor.
- **D6-0110:** Naming an owner first is arguable.
- **D7-0046:** Tuning or a second source could be defended as immediate relief.
- **D7-0116:** Comparing with a baseline could be argued for as a safety net.
- **D8-0048:** Holding the encryption keys is a useful extra, and may not be possible in a SaaS product.
- **D8-0099:** 'Filter the outgoing data' would be clearer as blocking the unneeded connection.

## Verification
- JavaScript tests: 312 before and after. Python tests: 37 before and after. No new failures compared with `validation/pilot/baseline_failures.txt`.
- Both banks: 0 hard failures, 0 warnings. All six gates in `pilot_metrics.py check` pass.
- All 40 opened in the app at 390 px: explanation and reason shown, no sideways scrolling, no page errors.
- **Not tested on a real iPhone.**
