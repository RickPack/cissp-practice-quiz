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

# Pilot polish: human review, scan, and proposals

## Scan (`python validation/pilot_scan.py`)
| Check | Before the two fixes | After |
|---|---|---|
| A question word is echoed only in the key | 22 | 21 |
| Only the key has an "X and Y" pair | 1 (D7-0046) | 1 |
| Only the key lacks an "X and Y" pair | 1 (D2-0038) | 1 |
| An option is more than 20% from the mean word count | 5 | 5 |

- **Echo, after:** D1-0072, D1-0081, D2-0070, D2-0006, D2-0085, D2-0004, D3-0009, D3-0126, D4-0091, D4-0018, D5-0092, D5-0007, D6-0059, D6-0087, D6-0110, D7-0061, D7-0018, D7-0046, D7-0116, D8-0084, D8-0036. D1-0104 was cleared by its fix.
- **Word count:** D2-0004, D4-0010, D5-0095, D6-0110, D7-0127. The pilot's length gate measures characters, so these passed it.
- The echo check compares the first five letters, so it also flags unrelated words. It missed "owns" / "owner" in D2-0038, which was found by reading.

## Applied: two fixes confirmed by human review
- **D1-0104:** management now requires the transition, the key no longer repeats "handover", and the reason for the "disable today" option says that it breaks that requirement. The explanation was adjusted to match.
- **D1-0081:** the reason for the public-sources option now covers both the unapproved engagement and the unauthorized employee. The explanation was adjusted to match. Question and options unchanged.
- No new failures against `validation/pilot/baseline_failures.txt`: JavaScript 312 pass, Python 37 pass. All six gates pass.
- **The blind-test scores above were measured before this edit to D1-0104.** It has not been retested.

## Proposed, not applied (copy in `validation/pilot/polish-proposals.md`)

### High: word echoes, defensible wrong answers, unclear key (22)

| Item ID | Issue Type | Current Text | Proposed Language | Why It Improves CISSP Fidelity |
|---|---|---|---|---|
| D3-0009 | Echo (bench); distractor relies on equipment the question never mentions | **Question:** A vendor releases a patch for a remotely exploitable flaw in the controllers that dose chemicals at a water plant. The plant runs around the clock and has a small test bench. What is the BEST course of action?<br>**A (key):** Close remote access now, and patch in an outage after bench tests | **Question:** A vendor releases a patch for a remotely exploitable flaw in the controllers that dose chemicals at a water plant. The plant runs around the clock on active and standby controllers and has a small test bench. What is the BEST course of action?<br>**A (key):** Close remote access now, and patch in a planned outage after validation | B becomes a real choice, and it still loses because untested code reaches live dosing |
| D3-0025 | Key can be misread as "no password" | **D (key):** Ship it with extra services off and no preset password | **D (key):** Ship it with unused services off and forced password setup | States the secure default outright: the customer must set a password |
| D4-0058 | Defensible distractor (A) | **Question:** After ransomware spread across a flat network, leadership funds a segmentation project. Nobody has a current picture of how the systems depend on each other. What should happen FIRST? | **Question:** Ransomware spread across a flat network and has since been contained. Leadership funds a segmentation project. Nobody has a current picture of how the systems depend on each other. What should happen FIRST? | With containment finished, isolating systems is no longer an emergency step, so mapping comes first |
| D5-0065 | Defensible distractor (B) | **B:** Have the help desk call back and confirm account details | **B:** Route requests to the help desk to confirm account details | A call back to a number on file is a sound control. The new wording rests only on facts that can be learned |
| D6-0072 | Defensible distractor (A); HR named only in the key | **Question:** A penetration test will include phishing emails and phone calls to employees. HR objects that staff may be punished for failing. No terms for the test have been written yet. What should the test manager do FIRST?<br>**C:** Brief the managers so that they can support their staff<br>**Reason A:** Right action, wrong sequence: management should approve terms that have been worked out.<br>**Explanation:** Planning comes before approval, and a test of people involves HR and counsel. Settling how results are used answers HR's concern and gives management clear terms to approve. A signature now would authorize a test whose limits nobody has set. Briefing managers risks warning the staff. Dropping the calls narrows the test but leaves the question of punishment open. | **Question:** Senior management has agreed in principle to a penetration test that will include phishing emails and phone calls to employees. HR objects that staff may be punished for failing. No terms for the test have been written yet. What should the test manager do FIRST?<br>**C:** Brief HR and the managers so that they can support staff<br>**Reason A:** Right action, wrong sequence: management has agreed in principle, and its formal sign-off should cover terms that have been worked out.<br>**Explanation:** Planning comes before formal approval, and a test of people involves HR and counsel. Settling how results are used answers HR's concern and gives management clear terms to approve. A signature now would authorize a test whose limits nobody has set. Briefing managers risks warning the staff. Dropping the calls narrows the test but leaves the question of punishment open. | Authorization normally leads. Agreement in principle makes the formal sign-off a later step |
| D7-0046 | Echo (threat); defensible distractors (A, C); only the key has an "X and Y" pair | **Question:** A new threat intelligence feed has flooded the SIEM with alerts, and most are false positives. Nobody checked the feed before it was connected. What should the SOC manager do FIRST?<br>**D (key):** Compare the feed with the company's own systems and threats<br>**Explanation:** Assess before acting. The manager does not yet know whether the feed is poor or just a bad match for the company, and the remedy depends on that. Tuning is likely later, but done now it may hide true alerts. A request to the provider needs evidence that this comparison supplies. Requiring a second source may become a good rule, but today it is a guess. | **Question:** A new threat intelligence feed has doubled the alerts in the SIEM, and most of the new ones are false positives. The SOC can keep up for now. Nobody checked the feed before it was connected. What should the SOC manager do FIRST?<br>**D (key):** Assess how well the feed fits the company's environment<br>**Explanation:** Assess before acting. The manager does not yet know whether the feed is poor or just a bad match for the company, and the remedy depends on that. Tuning is likely later, but done now it may hide true alerts. A request to the provider needs evidence that an assessment supplies. Requiring a second source may become a good rule, but today it is a guess. | Removes the case for tuning as immediate relief |
| D6-0110 | Echo (simulation, clicks) | **Question:** Leadership wants a goal for reducing clicks on phishing emails. The company has never run a simulation or kept data on clicks. What should happen FIRST?<br>**D (key):** Run a simulation and record how many employees click | **Question:** Leadership wants a goal for making employees less likely to fall for phishing. The company has never measured this. What should happen FIRST?<br>**D (key):** Send a test email and record how many employees click | The question used to name both halves of the key |
| D2-0038 | Echo (owns / owner); only the key has no "X and Y" pair | **Question:** The retention schedule requires marketing leads to be deleted after two years, and it allows documented exceptions. Marketing owns the leads. A sales director wants to keep them longer for a campaign. What should the security manager do?<br>**C (key):** Pass the request to the owner of the data for a decision | **Question:** The retention schedule requires marketing leads to be deleted after two years, and it allows documented exceptions. Marketing created the leads and is accountable for them. A sales director wants to keep them longer for a campaign. What should the security manager do?<br>**C (key):** Refer the request to the data owner and record the decision | The reader must work out who the data owner is |
| D2-0006 | Echo (deletes / deletion); key presumes a scope | **D (key):** Pause the deletion job for mailboxes that may be relevant | **D (key):** Stop the automated purge until counsel has set the scope | Preserves everything first, which is what a legal hold calls for |
| D2-0070 | Echo (levels) | **A:** Adopt the stricter company's labels and retrain the other's staff | **A:** Adopt the stricter company's levels and retrain the other's staff | Spreads the question's word to a wrong answer |
| D2-0085 | Echo (owner) | **B (key):** A deputy whom the owner has appointed in writing to decide | **B (key):** A deputy named in writing to decide during an absence | Tests delegation without repeating the role |
| D3-0126 | Echo (published / publish) | **D (key):** Limit the message types that each service may publish | **D (key):** Limit the message types that each service may send | Same control in plain words |
| D4-0018 | Echo (network); only the key leaves out laptops | **D (key):** Posture checks at connection, with a network for repairs | **D (key):** Posture checks on laptops at connection, with a repair zone | Removes a word match and an odd-one-out clue |
| D5-0007 | Echo (database) | **A:** Vault the password, rotate it daily, and alert on interactive use | **A:** Vault and rotate the password, and alert on use outside the database | Makes A more tempting; the excess rights still remain |
| D5-0092 | Echo (approved / approve) | **C (key):** Revoke the app's grants and limit what users can approve | **C (key):** Revoke the app's grants and limit what users can authorize | Uses the term that fits OAuth |
| D6-0059 | Echo (reports / report) | **A (key):** Set the old findings aside and report new, reliable ones | **A (key):** Baseline the backlog and show only new, reliable findings | Uses the working term for handling old findings |
| D6-0087 | Echo (operations) | **A (key):** Run benign versions in production at times operations accepts | **A (key):** Run benign versions in production during windows agreed on in advance | Keeps the coordination without naming the objector |
| D7-0018 | Echo (known patterns) | **A (key):** Let a playbook close the known patterns and pass on the rest | **A (key):** Let a playbook close routine cases and pass on the rest | The reader must link routine work to automation |
| D7-0061 | Echo (approved / approve) | **C (key):** Restrict access to them now and wait for the vendor to approve | **C (key):** Restrict access to them now and patch once the vendor clears it | Also says that the patch does get installed |
| D7-0116 | Echo (review / reviewer) | **Question:** A review found that a network change had removed a firewall rule that protected a database. The change had followed the normal approval process. Which process change would BEST prevent a repeat? | **Question:** An audit found that a network change had removed a firewall rule that protected a database. The change had followed the normal approval process. Which process change would BEST prevent a repeat? | One word in the question removes the match |
| D8-0036 | Echo (improvement / improve) | **Question:** A SAMM assessment scores a company low in most practices. The budget covers a modest improvement program this year. What is the BEST use of this year's budget? | **Question:** A SAMM assessment scores a company low in most practices. The budget allows modest progress this year. What is the BEST use of this year's budget? | Keeps the budget limit without the key's verb |
| D8-0084 | Echo (design) | **B (key):** Return it to the design stage and take it through the usual steps | **B (key):** Return it to the planning stage and take it through the usual steps | The reader must recognize the skipped life cycle steps |

### Medium: reasons, clarity, option length (7)

| Item ID | Issue Type | Current Text | Proposed Language | Why It Improves CISSP Fidelity |
|---|---|---|---|---|
| D8-0099 | Unclear key | **A (key):** Filter the outgoing data and raise the breach with the vendor | **A (key):** Block the outbound data and raise the breach with the vendor | "Filter" could mean that some names still leave |
| D1-0101 | Rationale skips a likely objection (B) | **Reason B:** Right action, wrong sequence: counsel first confirms who must be told, when, and how. | **Reason B:** Right action, wrong sequence: a legal deadline may already be running, but counsel first confirms who must be told, by when, and how. | Answers the point that breach notices have deadlines |
| D4-0091 | Rationale skips a likely objection (B) | **Reason B:** Governance without risk reduction: the paperwork is right, but the public servers stay exposed. | **Reason B:** Governance without risk reduction: a dated exception is common practice, but it exposes the public servers for six months to serve two partners. | Admits that the choice is common, then says why it loses |
| D8-0048 | Rationale skips a likely objection (D) | **Reason D:** Point fix: it protects one part and leaves the vendor's own security unexamined. | **Reason D:** Point fix: holding the keys is a useful extra where the product allows it, but it leaves the vendor's own security unexamined. | Separates an added control from assurance about the vendor |
| D4-0010 | Word-count spread | **A:** End-to-end encryption for meetings that include clients | **A:** End-to-end encryption for the meetings that include a client | Brings A in line with the other options |
| D5-0095 | Word-count spread; key is the longest | **B (key):** Give one of the two rights to someone else on the team | **B (key):** Give one of the rights to another person on the team | Shortens the key |
| D7-0127 | Word-count spread | **C:** Patch one server and watch it for a few days | **C:** Patch one server and watch it for two days | Shortens the longest option |

### Flagged or read, no change proposed (11)

- **D1-0081 (retailer):** the word is in the key, but the review said to keep the question and options.
- **D1-0072 (erase):** option D already says "erasure".
- **D2-0004 (patient services):** the options are job titles, and the question has to say who is accountable. Its word-count flag comes from options of three to five words.
- **D4-0091 (servers / serve):** two different words.
- The other seven questions had no flag and no edit worth making: D1-0152, D3-0114, D3-0123, D4-0078, D5-0058, D8-0062, and D1-0104, which is already fixed.

### Trial run

Tried together on a separate copy: all six gates pass, the validator reports 0 failures and 0 warnings, and the JavaScript and Python tests pass. Echo flags fall from 21 to 5, pair flags from 2 to 0, and word-count flags from 5 to 1. The key would be the shortest option 33% of the time, close to the 35% limit.

**Not blind-tested.** Applying any question or option change means rerunning Test A on all 40 and Test B on the changed questions.

# Pilot polish: all 29 edits applied and retested

- The user approved all 29. They were applied with the usual build script. No keyed letter changed.
- Test A was rerun on all 40. Test B was rerun on the 27 questions whose question or options changed since their last test, including D1-0104: 27 of 27, no ties. The other 13 keep their earlier passes.

| Measure | Original | After rewrite | After polish (final) | Target |
|---|---|---|---|---|
| Test A, fast model (pass or fail) | 39 of 40 | 19 of 40 | **15 of 40** | 16 or fewer; ceiling 20 |
| Test A, fast model, two more shuffles | not run | 17 and 14 | 13 and 15 | for information |
| Test A, strong model | 40 of 40 | 35 of 40 | **36 of 40** | for information |
| Test B, strong model | not run | 40 of 40, no ties | 40 of 40, no ties | 36 or more |
| Extreme words, key / wrong answers | 2.5% / 66.7% | 0.0% / 0.0% | 2.5% / 0.0% | gap within 5 points |
| Governance words, key / wrong answers | 10.0% / 5.0% | 0.0% / 6.7% | 0.0% / 6.7% | gap within 10 points |
| Key length rank, longest to shortest | 30% / 55% / 8% / 8% | 23% / 26% / 24% / 27% | 28% / 19% / 20% / 33% | none above 35% |
| Questions where a question word appears only in the key | 18 | 21 | 5 | for information |

- **The target of 16 is now met on the fast model.** A few points between runs can be chance.
- **The strong model did not improve: 36 of 40.** The options still carry the answer for a reader who knows the subject.
- Picked from the options in all three fast runs: D1-0104, D2-0038, D3-0009, D3-0114, D4-0018, D6-0059, D6-0072, D6-0100.
- The key is now the shortest option in 33% of questions, close to the 35% limit. Watch this in any larger rollout.
- Reviewer notes, none a tie: D7-0116, D6-0072, D3-0009, D6-0110, D8-0084. See `validation/pilot/review-notes.json`.
- JavaScript 312 pass, Python 37 pass, no new failures. All six gates pass. All 40 display in the app at 390 px. Not tested on a real iPhone.

# Calibration check: a model from another family

- **Files:** `validation/pilot/blind_options_40.json` (options only, same order the strong model saw) and `validation/pilot/human_blind_10.md` (10 items for a human self-test). Neither holds question text, IDs, or keys.
- The 10 were drawn at random from the 30 questions whose answers had not been discussed with the reviewer in conversation.
- **Gemini 3.8 Flash, options only: 30 of 40.** Two more shuffles: 32 and 29. Opus scored 36 on the same file, and the two were both right on 29. Haiku scored 15, 13, and 15.
- **This weakens the earlier pass.** The target of 16 was met only on Haiku. A small model from another family still finds most keys without the question, so the gate measured Haiku's limits as much as the questions.
- Both models right, and picked most often across all fast-model runs: D6-0059, D3-0009, D1-0152, D8-0062, D6-0072.
- Common thread: the key is often the one option that both reduces the risk and respects a constraint.
- No question was edited.

# Full pass: setup

- **Goal (user):** evaluate the 960 questions the pilot did not touch, and rewrite the ones that need it, one domain or part of a domain per session. State is in `validation/full-pass/progress.json`.
- **Source check:** the source text rebuilt all 40 batch files exactly before any edit. It was backed up outside the repository.
- **Tool:** `validation/rewrite_metrics.py` works on any list of question IDs. It reuses the pilot's functions, word lists, and gates. `pilot_metrics.py` and `pilot_scan.py` gained one optional argument each. The pilot's options-only payload is byte for byte the same as before.

## Baseline for the 960
Gemini 3.8 Flash saw only the options, in 3 shuffles. Clue counts are in `baseline-metrics.json`, replies in `gemini-options-baseline.json`.

| Group | Questions | Right from the options alone | Extreme words, key / wrong answers | A question word is echoed only in the key |
|---|---|---|---|---|
| All | 960 | 88.0% (849, 846, 840) | 8.2% / 18.0% | 240 |
| BEST / FIRST / MOST | 357 | 99.3% | 12.3% / 25.0% | 113 |
| Application | 291 | 89.3% | 7.2% / 19.0% | 72 |
| Knowledge | 312 | 73.8% | 4.5% / 9.1% | 55 |

- **For comparison:** the 40 rewritten pilot questions scored 31, 33, and 34 of 40 with the same settings. The earlier calibration run got 30, 32, and 29; its thinking level was not recorded.
- A high score on knowledge questions is not a fault by itself: four terms can point to the fact being tested.
- **Thinking level:** low for options-only tests, medium for question-showing tests. Chosen on cost, before anything was scored. Low used no thinking tokens, so these scores are quick guesses.
- **Cost so far:** $0.42 of $5.00. Price checked on 2026-12-23: $0.75 in and $3.75 out per million tokens, doubling on 2027-01-01.

## D5-0092 softened (explanation and password-reset reason only)
- The old text said that an app's grant does not depend on the password. That is too absolute.
- Google revokes OAuth tokens that include mail scopes when the password changes: https://support.google.com/a/answer/6328616
- Microsoft says that resetting passwords is not effective against an illicit consent grant: https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants
- The text now says that a reset may not remove the app's access. Question, options, and key are unchanged, so no blind test was needed. `bank_version` stays at 1.1.

## Verification
- JavaScript tests: 312 before and after. Python tests: 37 before, 43 after (6 new). Both banks: 0 hard failures, 0 warnings.

## Human blind test and decision
- **Score: 5 of 10** on 10 random application and BEST/FIRST/MOST questions from the 960, options only. Chance is 2 or 3. The same person scored 2 of 10 on rewritten questions.
- Ten is a small sample: pure guessing scores 5 or more about 8% of the time.
- **Decision (user):** go ahead. Rewrite questions that can be guessed from the options, as well as wrong, debatable, or badly worded ones. Next unit: D1.

# Full pass: D1a (first part of domain 1)

- **Evaluated:** all 155 domain 1 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each answered every one with the question showing: 155 of 155 each, no ties. Then each question was read by hand. The sorted list is in `validation/full-pass/d1-evaluation.json`.
- **Sorted:** 54 LEAVE, 23 LIGHT FIX, 78 REWRITE, 0 ASK RICK. More than 40 rewrites, so the domain is split: D1a (IDs up to D1-0096: 40 rewrites, 11 light fixes) and D1b (the rest: 38 rewrites, 12 light fixes). D1b reuses the saved list.
- **Why so many rewrites:** the user chose to rewrite guessable questions, and all 59 BEST / FIRST / MOST questions were picked from the options alone in all 3 baseline runs.
- **Changed here:** 51 questions, `bank_version` 1.1 to 1.2. No keyed letter changed. A few keyed options now say something more specific than before, on the same point: D1-0008 asks for a current report instead of "a bridge letter or current report", because a bridge letter usually covers only a few months.

## Blind tests
The targets and word lists are the pilot's. Haiku shuffle 1 was named as the pass or fail run before each round.

| Test | Before | Round 1 | Round 2 (final) | Target |
|---|---|---|---|---|
| Options only, Haiku, 40 rewrites | not run | 27 of 40 | **20 of 40** | 16 or fewer: **missed**; ceiling 20: met |
| Same, two more shuffles | not run | 27 and 28 | 11 and 20 | for information |
| Options only, Haiku, 20 control questions | not run | 18, 19, 19 | 18, 17, 19 | for information |
| Options only, Gemini Flash, 40 rewrites | 40, 40, 40 | 111 of 120 in all | 33, 34, 33 | none |
| Options only, Gemini Flash, 20 control questions | 20, 20, 20 | 20, 20, 20 | 19, 20, 20 | for information |
| Question showing, strong Claude model | 155 of 155 | 51 of 51 | 28 of 28 changed since | 90% |
| Question showing, Gemini Flash | 155 of 155 | 51 of 51 | 28 of 28 changed since | 90% |

- **The one allowed revision round has been used.** Round 2 changed 27 questions that Haiku picked in at least two shuffles, plus one wording fix (D1-0014).
- **Still picked by Haiku in all 3 final shuffles:** D1-0029, D1-0065, D1-0069, D1-0071, D1-0078.
- **Gemini Flash still finds about 83% of the rewritten answers without the question.** The rewrites help a strong guesser only a little.
- The control questions are D1b questions that have not been rewritten, drawn at random.
- What worked: options that share their parts, so no option is the odd one out (D1-0008, D1-0040, D1-0053), and a plainly worded key beside wrong answers that sound like textbook keys.

## Gates on the 51
All six pass. Key length rank 23% / 23% / 30% / 25%. Extreme words, key / wrong answers: 0.0% / 3.3%. Governance words: 2.0% / 5.2%.

## Reader notes, no ties
D1-0004 (a briefing could come earlier), D1-0021 (some countries also require a transfer assessment), D1-0065 (the key joins two terms), D1-0075 (the two months before cover starts), D1-0076 (scheduling the later fixes is sensible too), D1-0078 (option A does not say whether the regulator is told about the control left out). Left as tested.

## Verification
- JavaScript 312 pass, Python 43 pass, both unchanged. Validator: 0 failures, 0 warnings.
- 10 changed questions opened in the app at 390 px: options, explanations, and reasons shown, no sideways scrolling. Not tested on a real iPhone.
- Gemini cost so far: $0.53 of $5.00.
- Review file: `validation/full-pass/D1a-before-after.md`.

# Full pass: scope narrowed after D1a

- **Decision (user):** stop rewriting questions only because a model can guess them. After 40 rewrites, Gemini Flash still found about 83% of the answers from the options, down from 100%.
- **From D1b on:** still evaluate every question. Fix what is wrong, debatable, or unclear. Rewrite only questions with throwaway wrong answers, at most about 10 per domain.
- **Tests:** question showing stays at 90%. Options only is reported without a target. The gates are unchanged.
- **D1a stays as it is,** with its missed target on record. Details are in `scope_from_d1b` in `validation/full-pass/progress.json`.

# Full pass: D1b (second part of domain 1), first unit under the narrower scope

- **Sorted again before editing:** of the 38 questions marked REWRITE, 10 stay as rewrites (the worst throwaway wrong answers), 1 becomes a light fix, and 27 are left alone. With the 12 light fixes already listed, that is 23 changed questions. Both sorts are in `validation/full-pass/d1-evaluation.json`.
- **Rewritten:** D1-0107, D1-0113, D1-0114, D1-0116, D1-0121, D1-0133, D1-0138, D1-0149, D1-0151, D1-0154.
- **Light fixes:** D1-0103, D1-0122, D1-0123, D1-0126, D1-0127, D1-0128, D1-0129, D1-0131, D1-0136, D1-0139, D1-0145, D1-0146, D1-0150. Most made the options alike in form. D1-0127 now says that the license counts installations, D1-0131 asks for a pair of factors, and D1-0139 names the United States.
- **ASK RICK:** none. No key looked wrong or debatable, and no keyed letter changed. Some keyed options are reworded on the same point.
- `bank_version` 1.2 to 1.3. TOGAF added to the glossary.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 23 changed | all right in the domain evaluation | **23 of 23**, no ties | 90% |
| Question showing, Gemini Flash, 23 changed | all right in the domain evaluation | **23 of 23**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 6, 4, 8 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 20, 20, 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 30 of 30 in all | 27 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 60 of 60 in all | 60 of 60 in all | none |

- The controls are 20 of the 27 questions that were left alone, drawn at random.
- Reader notes, no ties: D1-0133 (joint credit also names the colleague), D1-0126 (GDPR says "unambiguous" where the key says "clear"). Left as tested.

## Gates on the 23
All six pass. Key length rank 22% / 25% / 30% / 23%. Extreme words, key / wrong answers: 0.0% / 2.9%. Governance words: 13.0% / 4.3%. The first draft failed the governance gate (17.4% / 0.0%). It was fixed before any blind test.

## Verification
- JavaScript 312 pass, Python 43 pass, both unchanged. Validator: 0 failures, 0 warnings.
- All 23 changed questions opened in the app at 390 px: questions, options, explanations, and reasons shown, no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.54 of $5.00.
- Review file: `validation/full-pass/D1b-before-after.md`.

# Full pass: D2 (all of domain 2)

- **Evaluated:** all 95 domain 2 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each answered every one with the question showing: 95 of 95 each, no ties. Then each question was read by hand. The sorted list is in `validation/full-pass/d2-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 74 LEAVE, 11 LIGHT FIX, 10 REWRITE, 0 ASK RICK.
- **Rewritten:** D2-0015, D2-0020, D2-0034, D2-0048, D2-0058, D2-0061, D2-0068, D2-0075, D2-0094, D2-0099.
- **Light fixes for something wrong, debatable, or unclear:** D2-0023 (purge before the array is returned), D2-0063 (the explanation said that most DVDs are read-only), D2-0081 (pulping is a recognized way to destroy paper), D2-0088 (says that the phones are encrypted), D2-0089 (some tokenization products need no vault), D2-0097 (says that the drive was not encrypted), D2-0098 (the terminal has no key to decrypt).
- **Light fixes because the key was the only bare term:** D2-0055, D2-0056, D2-0065, D2-0087. D2-0056 now asks where disk encryption protects data.
- **Near-duplicates found:** D2-0068 repeated D2-0036, and D2-0075 repeated D2-0025. Both also had throwaway options, so they were rewritten with new scenarios on the same topics.
- **Reader notes left alone:** D2-0076 (Unclassified is not strictly a level), D2-0073 (the key names two solutions), D2-0018 (the key pairs two controls), D2-0002, D2-0005, D2-0007, D2-0013, D2-0031, D2-0039. None makes the key wrong or another option as good.
- No keyed letter changed. Some keyed options are reworded on the same point. `bank_version` 1.3 to 1.4.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 21 changed | all right | **21 of 21**, no ties | 90% |
| Question showing, Gemini Flash, 21 changed | all right | **21 of 21**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 5, 8, 7 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 12, 13, 14 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 30 of 30 in all | 28 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 47 of 60 in all | 45 of 60 in all | none |

- The controls are 20 of the 74 questions that were left alone, drawn at random. Many are knowledge questions, which are harder to guess, so they are not like for like with the rewrites.
- **The Gemini tests were run twice.** The first run was on a text that then failed the length gate. One option in D2-0094 changed by one word, and both tests were run again on the final text. The first run's scores were not read, and its files were replaced. Its cost is included.
- Reader notes, no ties: D2-0094 (the isolate-and-accept option includes a sound interim step), D2-0098 (allowlisting would also stop much of the malware), D2-0023 (a single overwrite is close to a valid clear for some media). Left as tested.

## Gates on the 21
All six pass. Key length rank 21% / 33% / 24% / 21%, close to the 35% limit. Extreme words, key / wrong answers: 4.8% / 6.3%. Governance words: 4.8% / 3.2%.

## Verification
- JavaScript 312 pass, Python 43 pass, both unchanged. Validator: 0 failures, 0 warnings.
- All 21 changed questions opened in the app at 390 px: questions, options, explanations, and reasons shown, no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.60 of $5.00.
- Review file: `validation/full-pass/D2-before-after.md`.

# Full pass: D3 (all of domain 3)

- **Evaluated:** all 125 domain 3 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each answered every one with the question showing: 125 of 125 each, no ties. Then each question was read by hand. The sorted list is in `validation/full-pass/d3-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 103 LEAVE, 12 LIGHT FIX, 10 REWRITE, 0 ASK RICK.
- **Rewritten:** D3-0008, D3-0032, D3-0064, D3-0074, D3-0076, D3-0082, D3-0089, D3-0102, D3-0116, D3-0128.
- **Light fixes for something wrong, debatable, or unclear:** D3-0120 (below), D3-0030 (the square root is an estimate), D3-0053 (Secure Boot stops the changed bootloader from running, not from being changed), D3-0058 (a timestamp has to be renewed to last ten years), D3-0070 (says that the settings can be changed), D3-0105 (options that did not fit the question).
- **Light fixes to option form only:** D3-0067, D3-0069, D3-0073, D3-0079, D3-0097, D3-0109.
- **Accuracy backlog:** two items are closed. D3-0074 now says "vestibule (mantrap)". D3-0120's keyed option used to limit the wildcard and give sensitive services their own certificates, which leaves them open to impersonation while the wildcard key sits on weak hosts. It now retires the wildcard and gives each service its own certificate. Same letter, corrected advice. D5-0094 is still open and belongs to D5.
- **Left alone:** D3-0057 says "perfect forward secrecy", an older name that is still in wide use.
- No keyed letter changed. `bank_version` 1.4 to 1.5.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 22 changed | all right | **22 of 22**, no ties, no issues | 90% |
| Question showing, Gemini Flash, 22 changed | all right | **22 of 22**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 10, 9, 10 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 17, 16, 18 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 30 of 30 in all | 30 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 54 of 60 in all | 50 of 60 in all | none |

- **The D3 rewrites are as easy to guess from the options as before.** Haiku picked 6, 4, 8 in D1b and 5, 8, 7 in D2, but 10, 9, 10 here. The wrong answers are now sensible choices, but in this technical domain the options still show which control fixes the cause. There is no target for this test, so nothing was revised for it.
- One Haiku reply for shuffle 3 had 29 letters instead of 30. It was voided, and the shuffle was run again with a fresh reader. Both replies are in `d3-blind-r1.json`.

## Gates on the 22
All six pass. Key length rank 26% / 22% / 24% / 28%. Extreme words, key / wrong answers: 4.5% / 3.0%. Governance words: 0.0% / 0.0%. The first draft failed the length gate (the key was longest in 40%). It was fixed before any blind test.

## Verification
- JavaScript 312 pass, Python 43 pass, both unchanged. Validator: 0 failures, 0 warnings.
- All 22 changed questions opened in the app at 390 px: questions, options, explanations, and reasons shown, no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.66 of $5.00.
- Review file: `validation/full-pass/D3-before-after.md`.

# Full pass: D4 (all of domain 4)

- **Evaluated:** all 125 domain 4 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each answered every one with the question showing: 125 of 125 each, no ties. Then each question was read by hand. The sorted list is in `validation/full-pass/d4-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 102 LEAVE, 13 LIGHT FIX, 10 REWRITE, 0 ASK RICK.
- **Rewritten:** D4-0026, D4-0043, D4-0046, D4-0048, D4-0061, D4-0085, D4-0120, D4-0124, D4-0125, D4-0127.
- **Light fixes for something debatable, unclear, or incomplete:** D4-0012 (a stateful firewall also allows new connections that match a rule), D4-0021 and D4-0033 (other customers share the CDN's addresses), D4-0028 (asked for a first step, but the key is the whole cleanup), D4-0035 (StartTLS is also sound), D4-0036 (WPA3 still runs the four-way handshake), D4-0065 (now says TLS 1.3, which the reason depends on), D4-0097 (RPKI does not stop every hijack), D4-0103 (moving to WPA3 can also end WPS, so that option was partly right).
- **Light fixes to form:** D4-0075 (the key stood out), D4-0086 (garbled reason), D4-0109 (the options printed the host counts the question asks for), D4-0111 (a reason mentioned "the stem").
- **Glossary:** StartTLS added.
- **Left alone:** D4-0073. A reader noted that its options start with "It" after a "Why must" question. They still read clearly.
- No keyed letter changed. `bank_version` 1.5 to 1.6.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 23 changed | all right | **23 of 23**, no ties | 90% |
| Question showing, Gemini Flash, 23 changed | all right | **23 of 23**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 8, 6, 10 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 17, 18, 18 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 30 of 30 in all | 30 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 52 of 60 in all | 54 of 60 in all | none |

- The strong Claude model left three notes. D4-0033 (shared CDN addresses) and D4-0097 (RPKI is a partial control) are points the new explanations already make. D4-0028's keyed option does not name the allow-any rule, but its explanation does.

## Gates on the 23
All six pass. Key length rank 25% / 34% / 32% / 10%. Extreme words, key / wrong answers: 17.4% / 14.5%. Governance words: 4.3% / 0.0%. The first draft failed two gates (key second longest in 38%, and uneven option lengths in D4-0021 and D4-0035). Both were fixed before any blind test.

## Verification
- JavaScript 312 pass, Python 43 pass, both unchanged. One JavaScript test failed at first because StartTLS was not in the glossary. Validator: 0 failures, 0 warnings.
- All 23 changed questions opened in the app at 390 px: questions, options, explanations, and reasons shown, no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.71 of $5.00.
- Review file: `validation/full-pass/D4-before-after.md`.

# Feedback on by default (app 0.15.0)

- **Asked for by Rick:** "Show feedback after each answer" now starts ticked.
- **Why the setting has a new name:** the app saves its settings on every iPhone page load, so "off" was stored even for people who never touched the box. Changing the default alone would have done nothing for them. The setting is now stored as `showFeedback`, and the old `feedback` value is ignored. Everyone starts with feedback on, and unticking it is remembered.
- **Checked in the browser at 390 px:** a new visitor, and an iPhone user agent with the old setting saved as off. In both, the box is ticked, the answer appears after a tap, and unticking it survives a reload.
- **Not changed:** in the practice exam an answer can still be changed after the feedback shows, and the final answer is the one scored. In a Quick Sprint the first answer locks.

# Full pass: D5 (all of domain 5)

- **Evaluated:** all 125 domain 5 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each matched all 125 keys with the question showing. Gemini had no ties. The Claude model had one, D5-0104. Then each question was read by hand. The sorted list is in `validation/full-pass/d5-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 108 LEAVE, 6 LIGHT FIX, 10 REWRITE, 1 ASK RICK.
- **ASK RICK:** D5-0104 (birthright access). The key says "every new employee in a role", but many sources use the term for what everyone in the company gets, which is wrong answer B. Left as it is. A suggested fix is in the review file.
- **Rewritten:** D5-0036, D5-0038, D5-0045, D5-0059, D5-0063, D5-0077, D5-0088, D5-0096, D5-0107, D5-0115.
- **Light fixes:** D5-0015 (the built-in encryption of TACACS+ is weak; Diameter replaces LDAP as an option), D5-0016 (how the user authenticated is optional in an ID token), D5-0018 (least privilege is also broken, so the reason now rests on the remedy), D5-0031 (older wording), D5-0090 (the sign-in is now at the keyboard, which rules out a remote session), D5-0094 (below).
- **Accuracy backlog:** D5-0094 is closed, and the backlog is now empty. The question now says that the company gives each person one user ID for life, so reusing the account is not the issue.
- **Left alone:** two pairs test nearly the same thing, D5-0011 with D5-0098 and D5-0022 with D5-0124. Nothing in them is wrong.
- No keyed letter changed. `bank_version` 1.6 to 1.7.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 16 changed | all right | **16 of 16**, no ties | 90% |
| Question showing, Gemini Flash, 16 changed | all right | **16 of 16**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 8, 9, 9 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 15, 15, 15 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 30 of 30 in all | 30 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 52 of 60 in all | 51 of 60 in all | none |

- The strong Claude model left two notes. D5-0018 (least privilege is also broken) is what its new reason says. D5-0015 says "entire payload", which is right if it means the packet body, and the explanation says "packet body".

## Gates on the 16
All six pass. Key length rank 31% / 31% / 22% / 16%. Extreme words, key / wrong answers: 0.0% / 2.1%. Governance words: 0.0% / 0.0%. The first draft failed two gates (key second longest in 38%, and uneven option lengths in four light-fix questions). Both were fixed before any blind test.

## Verification
- JavaScript 313 pass (one new test for the feedback setting), Python 43 pass. Validator: 0 failures, 0 warnings.
- All 16 changed questions, plus 4 untouched ones to reach the 20-question minimum, opened in the app at 390 px: no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.78 of $5.00.
- Review file: `validation/full-pass/D5-before-after.md`.

# First answer locks once feedback is shown (app 0.16.0)

- **Approved by Rick:** with feedback on, the first answer to a question now counts in the practice exam and in review sessions, as it already did in a Quick Sprint. A miss can no longer be corrected and hidden from the score and the review deck.
- **What locks an answer:** seeing its feedback. The lock is saved with the session, so it survives a reload, a backup, and unticking the box. With feedback off, answers can be changed until the exam is submitted.
- **Keyboard:** the up and down arrow keys used to pick an option as they passed over it, which would now lock it. They move the focus instead, and Space picks. The number and letter keys work as before.
- **Side effect:** with feedback on, a mis-heard voice answer cannot be corrected. The README says so.
- **Checked in the browser at 390 px:** 11 checks, including tap, keys, arrows, unticking, ticking again, and reload. All passed.

# Full pass: D6 (all of domain 6)

- **Evaluated:** all 115 domain 6 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each matched all 115 keys with the question showing, with no ties. Then each question was read by hand. The sorted list is in `validation/full-pass/d6-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 97 LEAVE, 8 LIGHT FIX, 10 REWRITE, 0 ASK RICK.
- **D5-0104 (birthright access):** changed with the fix Rick approved. Wrong answer B is now "Access copied from the person who held the job before". The key keeps its meaning but now says "new employees in a role receive automatically", because "every" failed the extreme-word gate.
- **Rewritten:** D6-0038, D6-0054, D6-0056, D6-0058, D6-0069, D6-0078, D6-0080, D6-0097, D6-0116, D6-0118.
- **Light fixes:** D6-0016 (a SOC 3 report can also cover a year, so the question now asks for the tests and results), D6-0039 (the client sets the owner and due date), D6-0042 (rules out mobile roaming), D6-0052 (a bridge letter covers a short gap, so seven months became two; it is also unaudited, and one reason implied otherwise), D6-0063 (planning is done), D6-0082 (no fixed "next year"), D6-0099 (SSAE 18 has been updated; ISAE 3402 matches SOC 1 only), D6-0113 (exact meaning of an unqualified opinion).
- No keyed letter changed. `bank_version` 1.7 to 1.8.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 19 changed | all right | **19 of 19**, no ties | 90% |
| Question showing, Gemini Flash, 19 changed | all right | **19 of 19**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 7, 9, 7 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 18, 16, 17 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 29 of 30 in all | 25 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 56 of 60 in all | 55 of 60 in all | none |

- The strong Claude model left five notes. Four are points the new reasons or explanations already make (D6-0052, D6-0058, D6-0099, D6-0113). The fifth only says that D5-0104 is a domain 5 question.

## Gates on the 19
All six pass. Key length rank 20% / 32% / 17% / 31%. Extreme words, key / wrong answers: 0.0% / 0.0%. Governance words: 5.3% / 3.5%. The first draft made the key the longest option too often, and the second failed two gates (key shortest in 36%, and "every" in the D5-0104 key). All were fixed before any blind test.

## Verification
- JavaScript 315 pass (two new tests for the lock), Python 43 pass. Validator: 0 failures, 0 warnings.
- All 19 changed questions, plus 1 untouched one to reach the 20-question minimum, opened in the app at 390 px: no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.82 of $5.00.
- Review file: `validation/full-pass/D6-before-after.md`.

# Full pass: D7 (all of domain 7)

- **Evaluated:** all 125 domain 7 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each matched all 125 keys with the question showing. Gemini had no ties. The Claude model had one, D7-0104, which is now fixed. Then each question was read by hand. The sorted list is in `validation/full-pass/d7-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 107 LEAVE, 8 LIGHT FIX, 10 REWRITE, 0 ASK RICK.
- **Rewritten:** D7-0042, D7-0045, D7-0055, D7-0060, D7-0070, D7-0086, D7-0093, D7-0094, D7-0107, D7-0118.
- **Light fixes:** D7-0001 and D7-0056 (sources differ on whether a parallel test handles real transactions), D7-0019 (the tool now reverts only changes with no ticket, so an urgent fix survives), D7-0043 (the point is now the missing permission, because rules on excluding evidence vary), D7-0059 (the machine is already isolated; memory now comes before disk), D7-0074 (many sources call guards a stronger deterrent, so that wrong answer is replaced), D7-0104 (current signatures and 60 days without a restart rule out the second answer), D7-0113 (many programs require destruction).
- **Left alone:** D7-0001 and D7-0056 still test nearly the same thing. Nothing in them is wrong.
- No keyed letter changed. `bank_version` 1.8 to 1.9.

## Blind tests (one revision round)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 18 changed | all right, one tie | **18 of 18**, no ties, in both rounds | 90% |
| Question showing, Gemini Flash, 18 changed | all right | **18 of 18**, no ties, in both rounds | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 7, 8, 7 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 17, 19, 17 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 29 of 30 in all | 27 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 57 of 60 in all | 55 of 60 in all | none |

- **The revision:** in round 1 the strong Claude model noted that the key of D7-0059 listed the disk before memory. The order is now memory first. All 18 were then read again by both readers. The options-only tests were not repeated, because D7-0059 is not a rewrite.
- The round 2 notes are saved beside each question in the review file. The main ones: D7-0113 depends on the classification rules, and D7-0019 needs a quick ticket for urgent fixes. Both explanations already say so.

## Gates on the 18
All six pass. Key length rank 28% / 33% / 22% / 17%. Extreme words, key / wrong answers: 0.0% / 0.0%. The first draft failed one gate (key longest in 39%), which was fixed before any blind test.

## Verification
- JavaScript 315 pass, Python 43 pass. Validator: 0 failures, 0 warnings.
- All 18 changed questions, plus 2 untouched ones to reach the 20-question minimum, opened in the app at 390 px: no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost so far: $0.90 of $5.00.
- Review file: `validation/full-pass/D7-before-after.md`.

# Full pass: D8 (all of domain 8)

- **Evaluated:** all 95 domain 8 questions the pilot did not touch. A strong Claude model and Gemini 3.8 Flash each matched all 95 keys with the question showing, with no ties. Then each question was read by hand. The sorted list is in `validation/full-pass/d8-evaluation.json`.
- **Sorted under `scope_from_d1b`:** 74 LEAVE, 11 LIGHT FIX, 10 REWRITE, 0 ASK RICK.
- **Rewritten:** D8-0030, D8-0034, D8-0044, D8-0046, D8-0050, D8-0051, D8-0058, D8-0060, D8-0095, D8-0096.
- **Light fixes:** D8-0006 and D8-0085 (one gave the answer to the other; the second now says SAMM version 2), D8-0009 (a shared secret value is a pepper, not a salt), D8-0043 (the user is signed in), D8-0053 (phishing-resistant MFA does not stop the theft of session tokens), D8-0057 (no browser is involved), D8-0059 (CMMI has replaced the original model), D8-0078 (a signature shows who signed, not who wrote the code), D8-0093 (a reason named a real website as the attacker), D8-0094 (restricting introspection does not limit query cost), D8-0097 (signed images stop untested code from running, not the push itself).
- **Left alone:** in D8-0027, D8-0028, and D8-0077 the key is shorter and plainer than the wrong answers, which can give it away. Nothing in them is wrong, unclear, or debatable, so they are outside the narrower scope.
- No keyed letter changed. `bank_version` 1.9 to 2.0.

## Blind tests (one round, no revision needed)
| Test | Before | After | Target |
|---|---|---|---|
| Question showing, strong Claude model, 21 changed | all right | **21 of 21**, no ties | 90% |
| Question showing, Gemini Flash, 21 changed | all right | **21 of 21**, no ties | 90% |
| Options only, Haiku, 10 rewrites, 3 shuffles | not run | 7, 8, 9 of 10 | none |
| Options only, Haiku, 20 control questions | not run | 18, 19, 17 of 20 | none |
| Options only, Gemini Flash, 10 rewrites, 3 shuffles | 30 of 30 in all | 30 of 30 in all | none |
| Options only, Gemini Flash, 20 control questions | 59 of 60 in all | 59 of 60 in all | none |

## Gates on the 21
All six pass. Key length rank 31% / 29% / 19% / 21%. Extreme words, key / wrong answers: 9.5% / 6.3%. The first draft failed two gates (key longest in 36%, and uneven option lengths in D8-0085). Both were fixed before any blind test.

## Verification
- JavaScript 315 pass, Python 43 pass. Validator: 0 failures, 0 warnings.
- All 21 changed questions opened in the app at 390 px: no sideways scrolling, no page errors. Not tested on a real iPhone.
- Gemini cost for the whole pass: $0.95 of $5.00.
- Review file: `validation/full-pass/D8-before-after.md`.

# Full pass complete

- **All 9 units are done.** All 960 questions the pilot did not touch were evaluated.
- **Changed since the pass began:** 215 of the 1,000 questions, 214 of them among the 960. No keyed letter changed. Counted by comparing the bank with commit 95390b1.
- **What the pass did not fix:** most questions can still be guessed from the options alone by a language model, both the rewritten ones and the untouched ones. The scope was narrowed after D1a, so this was measured but had no target.
