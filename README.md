# CISSP Practice Diagnostic

> **Unofficial practice tool. Not affiliated with or endorsed by ISC2. CISSP is a registered mark of ISC2.**

A free, static practice exam that draws up to 100 random questions from an original question bank, then produces a diagnostic report of strengths and weaknesses across the eight CISSP domains, with a review of every missed question.

**Live site:** https://rickpack.github.io/cissp-practice-quiz/

Results are for study planning only. They do not predict your result on the real exam.

## What it does

- **Session length** from 20 to min(100, bank size), drawn by a stratified random sample that follows the 2024 domain weights and a 30/45/25 easy/medium/hard mix. If a domain or difficulty runs short, the sampler takes what exists and redistributes the rest.
- **Option order is shuffled** per question, and sessions are reproducible with an optional seed.
- **One question at a time**, with previous/next, flag for review, a progress bar, keyboard shortcuts (`1`–`4` or `A`–`D`, arrow keys, `F`, `R`, `V`), and the answer with its explanation after each question. Turn that off to see results only at the end.
- **Submit and Finish** unlocks after 20 answers. Unanswered questions are excluded from scoring and listed separately.
- **Progress is saved** in your browser (localStorage), so a refresh does not lose your place or your answers. A resumed session opens on the question you were on if it is unanswered, otherwise on the next unanswered one (wrapping to the first unanswered one). Nothing is sent to this site; there is no backend. (The optional voice feature has its own privacy note below.)
- **Works offline**, and installs on a phone's Home Screen. The start screen says "Offline ready: 1,000 questions cached" once everything is saved. See below.
- **Progress backup**: copy, export, and import your review decks, saved session, and settings. See below.
- **Read aloud** (optional): Read aloud / Pause / Stop buttons, an auto-read toggle (off by default), and `R` to start or stop. See below.
- **Voice answers** (optional, off by default, unreliable on iOS): speak A–D and use voice commands. See below.
- **Spaced review deck**: questions you miss come back after 1, 3, 7, and 14 days until you get them right. See below.
- **Quick Sprint**: 10 questions with the answer after each one. **Daily streak**: one answered question a day keeps it going. See below.
- **Commute mode** (separate study mode): eyes-free questions read aloud, answered by voice, with the verdict and explanation read straight back. Never scored. See below.
- **Python track** (second question bank): 60 questions about this site's own Python code, chosen with a **CISSP | Python** switch on the start screen. See below.

### Offline use and installing on iPhone

- **Install:** open the site in Safari, then Share → **Add to Home Screen**. Open the new icon once while online and wait for **Offline ready: 1,000 questions cached**. After that it works in Airplane Mode.
- **Separate storage:** iOS keeps the Home Screen app's data apart from Safari's, so the app starts empty even if you have a review deck in Safari. Use **Copy progress** in Safari and **Import pasted progress** in the app.
- **What is saved:** the whole site and every batch of both question banks (about 1.5 MB). The download is all or nothing: if any file fails, the previous copy stays in use. The status line counts what is really in the cache, and files the phone has evicted are downloaded again the next time you are online.
- **Updates:** a new version downloads in the background and waits. The start screen then shows **Update available. Tap to refresh.** Nothing changes until you tap it (or fully close the app), and it never appears during a quiz or commute run. Saved progress is kept.
- **Read aloud and commute mode offline:** voices installed on the device keep working. Voice recognition usually needs a connection. If it drops out, tap A to D instead; commute mode carries on by itself, and your voice setting is kept for next time.
- **For developers:** the deploy step replaces `VERSION` in `sw.js` with a hash of the site's files, so every content change reaches installed copies without anyone editing the file. Unstamped (`'dev'`, local work), the network is tried first so edits show at once.

### Progress backup

- **Covers** both review decks, both sets of domain totals, the saved session or last report of each bank, unfinished sprints, your streak, your settings, and the chosen bank. It holds question IDs, answers, results, and dates, never question text.
- **Copy progress / Import pasted progress** is the quickest way to move between Safari and the Home Screen app. **Export progress** opens the share sheet on a phone or tablet and downloads a `.json` file elsewhere; **Import from file** reads it back.
- **Importing** first shows what the backup holds and what is on this device, then asks. It replaces only what the backup holds. Every value is checked, unknown data is ignored, and if a write fails the old data is put back.
- Nothing is sent to this site. A shared file goes only where you send it.

### Read aloud

Uses the browser's built-in speech synthesis. No network calls, keys, or dependencies; if the browser has no speech support, the controls are hidden.

- Speaks the question number, the stem, then "Option A", its text, "Option B", and so on, in the order shown on screen. It never speaks whether an answer is correct during the quiz.
- Voice (English, local voices first), speed (0.75x to 1.75x), and volume are saved in your browser. Your on/off choices are remembered across reloads (auto-read, and for voice: enabled and hands-free); only those booleans are stored, never audio or text. Browsers block speech and the microphone until you tap or press a key, so after a reload nothing is spoken or listened to until your first tap or key press, and the page says so.
- Speech stops when you change question, submit, leave the screen, or close the page.
- In the report's question review, each question has a **Read explanation** button. Explanations are spoken only there, after submission.
- Browser notes: voice lists load asynchronously, so the picker can fill in a moment after the page loads. Chrome cuts off long utterances, so text is spoken in sentence-sized chunks. Voices, and whether some are online-only, depend on the browser and operating system.
- Pronunciations: `lib/pronunciations.js` holds `[written, spoken]` pairs applied only to the spoken text. To add one, append a pair such as `['EDR', 'E D R']`; matching is case-sensitive and whole-word, and longer phrases go before shorter words they contain. Add a test case in `tests/speech.test.mjs` if the entry is unusual.

### Immediate feedback

On by default. For a blind practice exam, untick **Show feedback after each answer** and results appear only in the report. While it is on, each answered question shows Correct or Not correct, the correct answer, the explanation, and why your choice was wrong. With auto-read or hands-free on, it is also read aloud: the verdict, "The correct answer is C.", then the explanation. Hands-free waits for it to finish before moving on; press Stop or Next to cut it short. Your first answer counts: once a question's feedback has been shown, its answer locks, so a miss always reaches your score and review deck. Unticking the box or reloading does not unlock it. While feedback is off, you can change an answer until you submit. The choice is remembered across reloads.

### App version

The footer of every screen shows the app version and build, for example "App version 0.15.0 · build 1a2b3c4". The build changes with every deployed change. **Check for updates** asks the server and says whether this is the latest version. The version is in `lib/version.js`; a test keeps it the same as `package.json`.

### Glossary

Under each CISSP explanation, the abbreviations used in the question, its options, and the explanation are spelled out with a short meaning, for example "RPO: Recovery Point Objective. The most data, measured in time, that can be lost." It appears wherever an explanation does (feedback, the report's question review, and commute mode on screen) and never before a question is answered. The entries are in `lib/glossary.js`; a test fails if a question, option, or explanation uses an abbreviation that is missing. MAC and SP mean different things in different domains, so their entries depend on the domain.

### Quick Sprint and daily streak

- **Quick Sprint** is 10 questions with feedback on. The first answer to each question locks, so a miss always reaches the review deck. There are no lives or lockouts.
- **Separate from the practice exam:** a sprint has its own saved slot, leaves out the questions of an unfinished exam, and does not change the exam's feedback setting. Its report is shown once and does not replace your last report.
- **Streak:** one answered question in any mode, in either bank, counts the day. Skipped commute questions do not. Days are local calendar dates, so daylight saving and late nights do not break a run, and flying west does not count a day twice.

### Domain totals across sessions

A 10-question sprint gives one or two answers per domain, too few to judge alone, so answers add up from one session to the next.

- **What counts:** every answered question in a finished sprint, practice exam, or focused retake. Each question counts once, by its latest answer. Review-deck sessions and commute mode do not count, because they mostly repeat questions you missed.
- **Where it shows:** the start screen has a totals card, and every report shows the totals above its own results. Both use the report's labels: a domain needs 4 answers for a status.
- **Starting point:** if the last practice-exam report was still saved when this feature arrived, it is counted. Earlier sessions were never kept.
- **Privacy:** stored only in this browser (localStorage key `cissp-diagnostic:totals`): question IDs, right or wrong, and dates. The Python bank keeps its own totals.

### Spaced review deck

Questions you miss come back on a schedule until you get them right.

- **What goes in:** when you submit a session, every question you answered wrongly, and every flagged question you left unanswered, is added to the deck. A question already in the deck that you miss again goes back to box 1.
- **The schedule** (Leitner boxes): a new card waits 1 day. Each correct answer on a due card moves it to the next box: 3 days, then 7, then 14. A correct answer in the last box graduates the card and removes it. A miss at any point sends it back to box 1 (1 day). Answering a card correctly before it is due changes nothing, so it cannot skip a step.
- **Reviewing:** the start screen shows "N due today" and a **Review due questions** button. It starts a normal session built only from due questions (up to 100, most overdue first), with the usual one-question-at-a-time screen, the same feedback setting as the practice exam, and the usual report. Submitting it updates the deck.
- **Top up to 10:** when 1 to 9 questions are due, this adds questions from your weakest domains: those under 70% in your last report, then those with the most cards in the deck. Added questions do not change any due date, and any you miss join the deck.
- **Report line:** right after you submit, the report says how many new cards were added, how many moved up, how many graduated, and how many went back to box 1. Reopening an old report does not update the deck again.
- **Clear review deck** on the start screen removes every card after a confirmation.
- **Dates:** due dates are local calendar dates (YYYY-MM-DD), so a card becomes due at midnight where you are, and daylight-saving changes do not move it. If the device clock moves backwards, dates in the future are pulled back so cards are not stranded.
- **Privacy:** the deck is stored only in this browser (localStorage key `cissp-diagnostic:review`): question IDs, a box number, and dates. No question text, answers, or scores. Nothing is sent anywhere. Corrupt or unexpected stored data is ignored, and questions no longer in the bank are dropped.
- **The deck repeats what the answer key says.** The independent answer-key audit (below) agreed with all 1,000 keys, but its flagged items have not all been reviewed by a person yet, so a wrong key would still be drilled as if it were right.
- **Changing the intervals:** edit `INTERVALS` in `lib/review-deck.js` (days for box 1, 2, 3, ...). Add or remove entries to change the number of boxes; cards in a box past the end of a shorter list are treated as being in the last box. Update the expected list in `tests/review-deck.test.mjs`.

### Commute mode

Eyes-free study on questions you got wrong. Open it from the start screen with **Open commute mode**. The button appears only when the browser can speak (speech synthesis); voice recognition is optional.

- **A separate study mode, not a practice exam.** Here feedback is the point: after each question you hear whether you were right, the correct answer, and the explanation. It never runs inside a scored session. It does not read or change your practice session or report, and it leaves out the questions of an unfinished session so it cannot reveal their answers. The normal quiz has its own feedback setting.
- **Queue (up to 20 per run):** review cards due today first, then questions you missed in your last submitted report and the newest cards in your review deck, then random questions to fill the run.
- **The loop:** it reads the question number, stem, and options, then listens once for A, B, C, or D. If nothing is heard for about 8 seconds, the question counts as skipped. Then it reads the verdict ("Correct." / "Not correct." / "Skipped."), "The correct answer is C.", and the explanation, and moves to the next question. The mic never listens while the question or the answer is being read.
- **Voice commands:** `repeat`, `next` or `skip` (both reveal the answer and move on), and `stop` (ends the run). Quiz-only commands such as `flag` and `submit` are not used here. If it still has not understood after 2 retries, it skips rather than asking you to tap.
- **Shared voice settings:** it uses the same privacy notice and **Enable voice answers** button as the quiz. Commute mode always runs hands-free; it does not change the quiz's hands-free setting. The mic indicator and screen-reader live region are the same as in the quiz.
- **Buttons:** A–D (tap an answer), Repeat, Skip / Next question, and Stop.
- **Without voice recognition** (or with voice off) it still plays: question, a pause of about 8 seconds, then the answer, and on to the next. Tap an answer or press Skip to go faster.
- **Review deck:** a correct answer moves a due card up a box; a miss sends a card back to box 1, or adds the question if it is not in the deck yet; a skip changes nothing. The run ends with a short summary of counts only (correct, missed, skipped, and deck changes).
- **Locked screen:** browsers stop the mic and speech when the screen locks or the tab is hidden, so commute mode pauses then and reads the current question again when you come back. Keep the screen on (most phones have a setting for this) and the tab in front. This is a browser limit, not something this site can work around.
- **iPhone and iPad:** it reads, you tap. Voice starts off each time the app opens, because voice answers are unreliable on iOS (see [Voice answers](#voice-answers)). You can still turn voice on in the commute screen.

### Python track

A second question bank for learning Python from the code that runs this project. Choose **Python** in the **Question bank** switch at the top of the start screen; the choice is remembered in this browser.

- **What it covers:** 60 original questions (v0.1), 10 in each of six topics: collections and dataclasses, regular expressions and formatting, files/JSON/errors, functions and the command line, the validator's algorithms (TF-IDF, cosine similarity, largest-remainder allocation), and calling an API safely. Every question is about [`validation/validate.py`](validation/validate.py) or [`validation/audit.py`](validation/audit.py), and names the function it comes from.
- **Code in questions:** 37 questions show a short snippet in a code block and ask what it prints. Options and stems can contain `inline code`. Code is always shown as plain text, never as HTML.
- **Answer keys that check themselves:** every "what does this print?" question is run by the validator (see below), and the build fails unless the code prints exactly the keyed option and no other option. The other 23 questions are reviewed by hand. In the independent audit (October 2026), the model agreed with all 60 keys.
- **Same app, separate data:** the sampler, scoring, report, review deck, read-aloud, voice answers, and commute mode all work as for CISSP. Sessions and the review deck are stored under their own keys (`cissp-diagnostic:python:session`, `cissp-diagnostic:python:review`), so switching tracks never touches the other track's progress. The CISSP keys are unchanged from earlier versions.
- **Differences in the report:** results are grouped by topic (T1–T6) instead of domain, there is no exam-weight score and no "think like a manager" note, and question types are knowledge and application only.
- **Read-aloud and commute mode:** code read aloud is noise, so a question with code is read as its stem plus "This question has code. Read the code and the options on screen, then answer." Commute mode uses only the questions without code.
- **If the Python bank cannot load,** the page stays on (or falls back to) CISSP and says so.

Files: `data-python/` has the same layout as `data/` (`schema.json`, `taxonomy.json`, `manifest.json`, `batches/P{n}_{k}.json`). Its schema adds two optional fields: `code` (the snippet) and `verify` (`"stdout"`: run it and compare). Its taxonomy has a `track` block with the ID prefix, labels, report path, and the audit prompt.

### Voice answers

Optional and off by default. Uses the browser's built-in speech recognition (`SpeechRecognition` / `webkitSpeechRecognition`). No dependencies, backend, or API keys. If the browser has no speech recognition, the voice controls are hidden and typing and tapping work as before.

**Privacy.** In some browsers (Chrome and other Chromium browsers, and Safari), the audio is sent to the browser vendor's cloud service for transcription. This site cannot control that, and nothing is sent to this site. Voice is off on your first visit and stays off until you click **Enable voice answers**, which sits next to this notice. After that the choice is remembered, except on iPhone and iPad, where voice starts off each time the app opens; **Turn voice off** forgets it. The browser then asks for microphone permission when you first speak. If you refuse, the page says so and carries on with tapping and typing.

- **Push-to-talk:** press the **Talk** button or `V`, then say a letter. Speech is not captured until you do.
- **Hands-free** (toggle, needs read-aloud support): reads the question and options aloud, then listens once for an answer. The mic never opens while speech is playing or paused. It opens a quarter second after the last utterance ends.
- **Saved at once:** a heard letter is saved straight away, through the same code path as a tap, with nothing read back. The heard text and the letter are shown on screen. If a letter was mis-heard while feedback is off, go back and say or tap another one. With feedback on, and in every sprint, the first answer counts, so a mis-heard letter cannot be changed.
- **Typed or tapped answers keep hands-free going:** in hands-free mode, an answer entered by keyboard or tap is treated like a spoken one: the open mic closes and it moves to the next question, reads it, and listens.
- **Hands-free moves on:** once an answer is saved, hands-free goes to the next question and reads it. On the last question it says so and waits for a command such as "submit".
- **Not understood:** the app says "I didn't catch that" and listens again, up to 2 retries, then asks you to tap.
- **Unreliable on iOS:** after hearing one answer, an iPhone or iPad can stop hearing you for a while, even though the mic shows as listening. The main way to study there is "it reads, you tap": tick **It reads, you tap: read each question automatically**, then tap your answers. Voice starts off each time the app opens. If hands-free was on, the app switches to reading each question automatically instead.
- **If you turn voice on there anyway:** the app says "Go ahead" before listening if nothing else was just spoken, and waits up to 10 seconds for the browser to finish with your words. Neither is a cure (see the table below).
- **Voice log:** under the voice controls, shows what the mic and read-aloud did, and when, with a copy button for reporting problems. It includes the words it heard. It is kept in memory only, never saved or sent.
- **Commands:** `next`, `previous`, `repeat`, `flag`, `skip` (moves on, leaving the question as it is), `stop listening` (turns the mic and hands-free off), and `submit`. Submit goes through the same 20-answer gate and the same confirmation dialog as the Submit button; the dialog is always answered on screen.
- **Feedback is separate from voice:** the voice flow itself never works out whether an answer is correct. With **Show feedback after each answer** on, as it is by default (see below), it reads the verdict and explanation aloud. The voice code is never given answer data: the app hands it a prepared line to play.
- **The mic stops** immediately when you change question, submit, hide the tab, or leave the page.
- **Status:** a visible indicator shows idle, listening, or processing, and a screen-reader live region announces changes. Screen-reader users may prefer push-to-talk, since hands-free reading and a screen reader can speak over each other.
- **Accepted answers:** letters (and mis-hearings such as "bee", "dee", "see", "sea"), "alpha / bravo / charlie / delta", "option 1" to "option 4", "first" to "fourth", "number two", and so on. "B as in boy" and "D for dog" also work: the letter and the first letter of the word must agree, or if the letter was mis-heard the word's first letter (A to D) is used. Filler such as "um", "I think", and "my answer is" is ignored. The best match across the interim and alternative transcripts wins. Two different letters in one phrase ("B or C") count as unclear.

Browser support (as of v0.3; engines change, so check your own browser):

| Browser | Voice answers | Notes |
|---|---|---|
| Chrome / Edge (desktop and Android) | Yes | Speech goes to the vendor's cloud service. Sessions end on their own, so hands-free reopens the mic. |
| Safari (macOS, iOS) | Partly | Unreliable on iOS: a [WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=321436) can leave the mic "listening" but hearing nothing. In two logs from one iPhone, the mic heard nothing when opened within about 47 seconds of the last answer it heard, and worked after about a minute. The app says so when nothing is heard. Waiting a minute or two, or closing the app fully and opening it again, resets the mic. Starting the mic needs a tap or key press. If hands-free cannot restart it, the page asks you to press Talk. |
| Firefox | No | No `SpeechRecognition`; the controls are hidden. Commute mode still plays without voice answers. |
| iPhone Home Screen app | Unreliable, same bug | Use "it reads, you tap" instead. Switching to another app can make iOS take the microphone back; voice stays on and the page says so. If it stops hearing you, tap your answers (reading aloud carries on), or close the app fully and open it again. |

Other quirks handled: a listen timeout, the `no-speech` error (counts as a miss), permission denial, a missing microphone, and network errors (each turns voice off with a plain message).

**How to extend the alias list.** All spoken forms live in `lib/voice-parse.js`:

- A new word for a letter: add it to `LETTER_ALIASES` (for example `B: [..., 'bea']`).
- A number word: `NUMBER_ALIASES` (counted alone or after "option", "number", and similar words in `CONTEXT_WORDS`).
- A sound-alike that is too risky alone (such as "for"): `CONTEXT_ONLY_ALIASES`.
- A lead-in like "as in" or "for" before a clarifying word: `SPELLING_LEAD_INS`.
- Spoken padding to ignore: `FILLER_PHRASES` and `FILLER_WORDS`.
- A command phrase: `COMMANDS`.

Each word may map to one letter only. Add a test case in `tests/voice-parse.test.mjs`; the alias-table test fails if a word is listed under two letters. Everything the app says in the voice flow is in `MESSAGES` in `lib/voice-flow.js`, and a test checks that none of it mentions correctness.

### The diagnostic report

- Raw score, a difficulty-weighted score (easy 1, medium 1.5, hard 2), and an exam-weight-adjusted score.
- A per-domain table with answered count, percent correct, a Wilson 95% confidence interval, and difficulty-weighted percent.
- Each domain is classified by comparing its interval to a 70% study target:
  - **Strength**: the whole interval is at or above 70%.
  - **Weakness**: the whole interval is below 70%.
  - **Adequate**: the interval crosses 70%.
  - **Insufficient data**: fewer than 4 questions answered in the domain. Never labeled a strength or weakness.
- Charts of percent correct by domain (with interval whiskers and the target line), by difficulty, and by question type (knowledge, application, managerial best/first/most).
- A "think like a manager" note that appears only when you have at least 4 managerial and 4 technical answers and your managerial score trails the technical score by 15 points or more. It never appears otherwise.
- Study guidance for each Weakness domain: missed subtopics, concrete focus areas, and concepts to review.
- A review of missed and flagged questions, filterable by domain and difficulty, showing your answer, the correct answer, the explanation, and why each distractor is wrong.
- JSON export, a print-friendly layout, and a "Retake focusing on weak domains" option that draws about 60% of the next session from Weakness domains.

## Run locally

The site is plain HTML, CSS, and JavaScript with no build step. It uses ES modules, so serve it over HTTP instead of opening the file directly:

```sh
python -m http.server 8000
# then open http://localhost:8000
```

### Tests

```sh
npm test                                            # JS unit tests (Node 20+, no dependencies)
python -m pip install -r validation/requirements.txt
python validation/validate.py                       # bank validator; writes validation/report.md
python validation/validate.py --data-dir data-python   # Python track; writes validation/report-python.md
python -m unittest discover -s validation -p "test_*.py"   # tests for the code checker
```

**How question code is checked** (`validation/snippets.py`): each snippet must parse, and a lint rejects imports outside a short standard-library allowlist (`collections`, `re`, `json`, `csv`, `io`, `pathlib`, `argparse`, `dataclasses`, `math`, and a few more) and names such as `open`, `eval`, `exec`, and file-writing `Path` methods. A "what does this print?" snippet then runs in a separate Python process with no site packages, an empty temporary working folder, a minimal environment, and a 5-second timeout, twice with different hash seeds so output that depends on set order is caught. It must exit cleanly and print one line equal to the keyed option. This is a lint plus isolation, not a sandbox: the snippets are written and reviewed in this repository, and the checker should never be pointed at code nobody has read. CI runs it on Python 3.12.

The offline tests run the real `sw.js` against the real site files: all-or-nothing install, cache-first answers, byte ranges, repair, and a check that the deploy step copies every file the worker needs. The backup tests cover round trips, damaged and hostile files, and rollback. Unit tests also cover the voice parser (letters, homophones, aliases, filler, ambiguity), the confirmation state machine, the no-correctness-leak rule, and the controller against mocked `SpeechRecognition` and `speechSynthesis` (the mic never opens while speech plays; the mic stops on navigate, submit, and unload). The track tests check that the CISSP storage keys are unchanged, that each track's session and deck stay separate, that hostile stored values fall back to CISSP, inline-code parsing, and that the Python bank runs through the unchanged sampler and scorer. The commute-mode tests drive the loop with mocked `SpeechRecognition`, `speechSynthesis`, timers, and clock: answer, verdict, next question, the 8-second skip, repeat/next/skip/stop, play-only mode without recognition, pausing on a hidden tab, and review-deck updates. The review deck tests use an injectable clock and storage and cover the box schedule, day boundaries, daylight-saving dates, a clock moving backwards, corrupt and hostile stored data, and review-session building. They also cover sampling proportions and graceful degradation, answer remapping after shuffling, the 20-answer gate, scoring, and the Wilson interval math. They run against synthetic banks of 80, 250, and 1,000 questions, plus a 1,000-session simulation that checks per-domain draw proportions stay within ±3 points of the targets.

## Question bank

The bank lives in `data/`:

| File | Purpose |
|---|---|
| `data/schema.json` | JSON Schema for a batch file (an array of questions) |
| `data/taxonomy.json` | Domain names, exam weights, v1.0 targets, difficulty mix, and the controlled subtopic list with study focus areas |
| `data/manifest.json` | Bank version and the list of batch files the app loads |
| `data/batches/D{n}_{k}.json` | Batch files, at most 50 questions each |

Every question is original. None are reproduced or paraphrased from ISC2 materials, official study guides, or commercial question banks. Scenarios use generic fictional organizations only.

Each question has an `id` (for example `D3-0042`), `domain`, `domain_name`, `subtopic` (from the taxonomy), `difficulty`, `type` (`knowledge`, `application`, or `managerial_best_first_most`), `stem`, `options` A–D, `answer`, `explanation`, `distractor_rationales` for the three wrong letters, `references_topic` (a concept name), and `version`.

### Add and validate a batch

1. Write the new file, for example `data/batches/D4_3.json`, following `data/schema.json`. Use the next unused IDs for that domain and subtopics listed in `data/taxonomy.json`.
2. Stage-check it before listing it: `python validation/validate.py --include data/batches/D4_3.json`
3. Fix every hard failure. Hard failures are schema errors, duplicate IDs, manifest mismatches, all/none-of-the-above options, rationale letters that don't match the key, unknown subtopics, and near-duplicate stems (TF-IDF cosine above 0.85).
4. Review the warnings in `validation/report.md`: answer-letter balance (20–30% per letter once the bank has 200+ questions), how often the correct answer is the longest option (limit 35%), and the managerial-question share (target 35%+).
5. Add the file to `data/manifest.json` with its `domain` and `count`, bump `bank_version`, re-run the validator, and commit the batch, manifest, and report together. No code changes are needed.

### Independent answer-key audit (Colab)

`validation/validate_bank.ipynb` runs the same validator in Google Colab and adds an optional audit: a Claude or Gemini model answers each question **without** seeing the key, explanation, rationales, or domain (the real exam never names the domain), with the four options in a shuffled order. Answers are mapped back to the bank's letters before comparing; the `shown_order` column records what the model saw (`CADB` means its A was the bank's C), and letters inside `model_rationale` and `item_issue` are the shown letters. Items where the model disagrees with the key, answers with low confidence, thinks another option is also defensible, or notes a flaw in the item are written for human review: Claude to `validation/flags.csv`, Gemini to `validation/flags-gemini.csv`, so neither run overwrites the other.

1. Open the notebook in Colab: https://colab.research.google.com/github/RickPack/cissp-practice-quiz/blob/main/validation/validate_bank.ipynb
2. Add your keys in **Colab Secrets** (key icon) as `ANTHROPIC_API_KEY` and/or `GEMINI_API_KEY`, and allow notebook access for each. Never paste a key into a cell or commit it.
3. Set `PROVIDER` (`"gemini"` or `"anthropic"`), `MODEL` (`None` picks `gemini-4-neon` or `claude-sonnet-5`), `THINKING_LEVEL` (Gemini) or `EFFORT` (Claude), `TARGET` (`"all"` or one batch file), and `MODE` (`"batch"` is half price and asynchronous; `"sync"` is immediate and resumable). Try `LIMIT = 10` first: Gemini prints the projected cost of 1,000 questions at each pricing tier.
4. Run all cells and download the flags file into `validation/`. With both files present, the comparison cell lists what to review: **review first** (an audit error, either model disagrees with the key, or both see another defensible option) and **review later** (only Gemini sees another defensible option or answers below the confidence threshold).
5. For each flagged row, correct or replace the question and record what you did in the `resolution` column. A re-audit keeps a non-empty `resolution`. Re-run the validator and commit.

**Latest audit results:**

| Bank | Run | Model agreed with the key | Rows in the flags file | Notes |
|---|---|---|---|---|
| CISSP (1,000) | December 2026, `claude-sonnet-5`, batch mode | 1,000 | 495 (`flags.csv`) | First run with the rationale asked before the answer. 222 rows say another option is also defensible; those are the ones worth a human review (31 of them with confidence below 85). The other 273 note only an item issue, mostly wording. The October run's one disagreement (D1-0010) is gone. |
| CISSP (1,000) | December 2026, `gemini-4-neon` (high thinking), batch mode, blind and shuffled | 1,000 | 606 (`flags-gemini.csv`) | A second model family. 7 rows say another option is also defensible; 6 of them overlap with Claude's list (5 name the same alternative letter). All 606 note an item issue, mostly wording that gives the answer away. Cost $6.33. |
| Python (60) | October 2026 | 60 | 38 (`flags-python.csv`) | Not yet re-run with the current `audit.py`. |

The October CISSP run flagged 997 rows, 643 of them only because the model wrote "None significant" in the item-issue field; `audit.py` no longer counts that as an issue. The `resolution` column records what changed in questions edited since the audits; a blank one means that nobody has recorded a decision on that row.

**Cross-model review:** `validation/review-cross-model.csv` (from `compare_flags`) lists the 7 questions both audits care about most. All 7 were reworded with their keys unchanged; a Gemini re-audit of just those 7 found no other defensible option, and the `resolution` column in both flags files says what changed. `python validation/review_sheet.py` turns such a list into `validation/review-sheet.html`: stem, options with the key and each model's alternative marked, the explanation, and both models' reasoning side by side. `validation/accuracy-backlog.md` lists 3 possible factual fixes from Gemini's comments, all made in the full pass.

**December 2026 pilot:** 40 BEST / FIRST / MOST questions were rewritten so that the right answer is harder to spot from the options alone (bank v1.1). `validation/pilot_metrics.py` holds the measurements and gates, and `validation/pilot/before-after.md` shows each question before and after. The audits above ran before this, so their rows for these 40 describe the old wording.

**Full pass (done, December 2026):** the other 960 CISSP questions were evaluated and, where needed, rewritten, one part of a domain at a time (bank v2.0). State is in `validation/full-pass/progress.json`; each part has a before-and-after file beside it. Notes in the `resolution` columns mark rows that describe old wording.

**Recall upgrade (in progress):** 264 `knowledge` questions had not been rewritten when this began. Domains 7, 5, and 4 are done: 44 of them are now scenarios (bank v2.3). `python validation/recall_queue.py` ranks them, and the most useful ones, up to about 15 per domain, become short scenarios. State is under `recall_upgrade` in the same `progress.json`; the working rules are in `CLAUDE.md`.

**Review order (Claude only):** `validation/review-defensible.csv` lists the 222 "another option also defensible" rows from `flags.csv`, riskiest first: lowest model confidence, then the most alternatives defended, then ID, with a `rank` column in front. Start at rank 1; ranks 1–31 are the rows with confidence below 85.

| Model confidence | Rows |
|---|---|
| Below 70 | 1 |
| 70–79 | 13 |
| 80–84 | 17 |
| 85–89 | 61 |
| 90 and up | 130 |

It is a generated view: record resolutions in `flags.csv`, and regenerate it after a new audit with `python validation/sort_defensible.py` (pass `--flags validation/flags-python.csv --out validation/review-defensible-python.csv` for the Python track).

The same audit runs locally (install `validation/requirements-audit.txt` first, and set the key in your environment):

```bash
python validation/audit.py --target data/batches/D4_3.json                         # Claude, needs ANTHROPIC_API_KEY
python validation/audit.py --provider gemini --limit 10 --thinking-level high      # Gemini smoke test, needs GEMINI_API_KEY
python validation/audit.py --provider gemini --mode batch                          # full bank, Batch API at half price
python validation/audit.py --provider gemini --resume-batch batches/NAME           # collect a batch after a disconnect
python validation/audit.py --provider gemini --ids D2-0028 D7-0121                 # re-audit edited questions, asked fresh
```

Gemini options: `--thinking-level low|medium|high|xhigh` (default `high`), `--tier flex` for half-price one-at-a-time calls, `--show-unit` to tell the model the domain, `--no-shuffle` for the bank's own option order. No temperature, top-p, top-k, or output-token cap is sent. Every Gemini answer, rationale, and confidence is kept in a local cache, `validation/.audit_cache-gemini-<model>-<level>.json` (not committed); a sync rerun at the same level retries only the questions that failed.

For the Python track, set `DATA_DIR = "data-python"` in the notebook (or pass `--data-dir data-python` to `audit.py`). The model then gets a Python reviewer's prompt and sees each question's code, still without the key or explanations, and flags go to `validation/flags-python.csv`.

## Repository layout

```
index.html, app.js, styles.css   the site
lib/core.js                      sampling, remapping, scoring, statistics (shared with tests)
lib/charts.js                    inline SVG charts
lib/speech-text.js               spoken-text builder and chunking (no DOM)
lib/pronunciations.js            acronym pronunciation map
lib/speech.js                    read-aloud controller (speechSynthesis injectable)
lib/voice-parse.js               spoken-answer parser and alias tables (no DOM)
lib/voice-flow.js                confirmation state machine and message table (no DOM)
lib/voice.js                     voice controller (SpeechRecognition injectable)
lib/review-deck.js               spaced review deck: schedule, storage, review sessions (no DOM)
lib/commute.js                   commute-mode loop, built on the voice controller (no DOM)
lib/tracks.js                    CISSP and Python track settings and storage keys (no DOM)
lib/rich-text.js                 **bold** and `code` runs for question text, without HTML (no DOM)
lib/offline.js                   offline status and updates, page side (service worker injectable)
lib/store.js                     list of saved keys, upgrades of older data, and progress export and import (no DOM)
lib/streak.js                    daily streak (no DOM)
lib/totals.js                    running domain totals across sessions (no DOM)
lib/glossary.js                  abbreviations in questions and explanations, spelled out after answering (no DOM)
lib/version.js                   app version shown in the footer
lib/voice-log.js                 what the microphone did, for problem reports (no DOM)
sw.js                            offline cache (service worker)
manifest.json, icons/            name, icons, and colours for the installed app
data/                            CISSP question bank (CC BY 4.0)
data-python/                     Python question bank about this repository's code (CC BY 4.0)
validation/                      validate.py, snippets.py (code checker), audit.py, sort_defensible.py, recall_queue.py, Colab notebook, reports, flags, review list
tests/                           Node unit tests
.github/workflows/ci.yml         validate, test, and deploy to GitHub Pages from main
```

## Continuous integration

Every push runs the code-checker tests, the bank validator on both banks, and the unit tests. Pushes to `main` that pass both are deployed to GitHub Pages. Workflow actions are pinned to full commit SHAs, and Python dependencies are pinned to exact versions.

## Licensing

- **Code** (everything outside `data/`) is under the [MIT License](LICENSE).
- **Question banks** (`data/` and `data-python/`) are under [Creative Commons Attribution 4.0 International](data/LICENSE). You may share and adapt the questions, including commercially, if you give appropriate credit and indicate changes. Code excerpts quoted in the Python questions come from this repository's MIT-licensed files.

The split keeps the code freely reusable while making sure anyone who reuses the questions credits their source.

## Disclaimer

Unofficial practice tool. Not affiliated with or endorsed by ISC2. CISSP is a registered mark of ISC2. The questions are original practice material and have not been reviewed by ISC2. Scores are for study planning only and are not predictive of exam results.
