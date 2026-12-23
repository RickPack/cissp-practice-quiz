# Session log, 2026-12-22: installable offline app and progress backup

## Fixed: offline was broken on the live site
- **Cause:** `sw.js` requires `silence.wav`, but the deploy step never copied it. The live site returned 404 for it, and one missing file fails the whole install, so new visitors got no offline copy.
- **Why tests missed it:** the file exists in the repository, so local runs passed.
- **Fix:** the deploy step copies it, and a test now checks that every file the worker needs is deployed.

## Decisions
- **Cache first**, so a weak signal never stalls loading. The deploy step stamps `sw.js` with a hash of the site's files; without that, question fixes would never reach installed copies.
- **All-or-nothing install.** The previous copy is deleted only after the new one is complete. Only this site's caches are deleted: the earlier version removed every cache on the origin, which other sites on the same domain share.
- **Updates wait for a tap** on a start-screen banner, then reload once.
- **Byte ranges** are answered from the cache (206 and 416), because Safari will not play audio without them.
- **`localStorage` keys are unchanged.** `lib/store.js` lists them and handles backup; the existing readers and writers stay as they were.
- **Import** replaces only what the backup holds, after a confirmation, and rolls back if a write fails.
- **Share sheet** only on touch devices; computers download the file.
- **Voice offline:** losing the connection no longer switches the saved voice setting off, and commute mode carries on instead of stalling on the question.

## Verification
- JavaScript tests: 245 before, 282 after. All 245 earlier tests still pass, none removed or renamed.
- Python tests: 37 before and after. Both banks: 0 hard failures.
- Chrome at 390 px, on a site built with the real deploy commands and served from `/cissp-practice-quiz/`: install, offline reload with the server down, offline quiz and commute, both banks, update with one reload, copy and paste into an empty profile, file export and import, and the upgrade from the previous version with a review deck in place.
- **Not tested:** a real iPhone. Use the list below.

## Check in desktop Chrome
1. Open the live site and wait for "Offline ready: 1,000 questions cached".
2. DevTools → Application → Manifest: name, icons, and no errors.
3. Application → Service workers: `sw.js` is activated. Cache storage: one `cissp-diagnostic-…` entry.
4. Network → Offline, then reload. The start screen loads, and a 20-question exam reaches its report.
5. Set Network back to No throttling.

## Check on iPhone: install
1. In Safari, open the live site and tap **Copy progress** (skip this if you have no progress there).
2. Tap Share → **Add to Home Screen** → Add.
3. Open the new icon while online and wait for "Offline ready: 1,000 questions cached".
4. Paste into **Paste copied progress**, tap **Import pasted progress**, then Import, then Continue.
5. Check that the review deck shows the same number of questions as Safari.

## Check on iPhone: offline
1. Close the app fully, turn on Airplane Mode with Wi-Fi off, and open it again.
2. Answer a few exam questions, then tap **Save and exit**.
3. Open commute mode and tap Start. The question should be read aloud. Tap A to D to answer.
4. Turn Airplane Mode off and open the app again. Progress is still there.
5. If anything fails, note the step and the exact text on screen.

# Session 2: sprint, streak, review top-up, and phone layout

Session 1 was merged and confirmed on a real iPhone: the installed app loads in Airplane Mode with Wi-Fi off.

## Decisions
- **Sprint** has its own saved slot, locks the first answer, and leaves out the questions of an unfinished exam so it cannot reveal their answers. With an exam and a sprint both open, the app starts on the start screen and offers each.
- **Streak:** one answered question in any mode counts, including commute. Skips do not.
- **Top-up** appears when 1 to 9 cards are due. The extra questions are not deck cards, so the 1, 3, 7, 14 day schedule is untouched.
- **Saved data:** existing keys are unchanged. New keys are two sprint slots and the streak. `upgradeStore` runs at startup and does nothing until a future version needs it.
- **Phone bar:** Previous, Flag, and Next are fixed in one row under 480 px, above the home bar, with matching clearance at the end of the page. Commute mode and wider screens keep their layout.

## Verification
- JavaScript tests: 282 before, 302 after. One was renamed because the list of saved keys grew; the other 281 still pass unchanged.
- Python tests: 37 before and after. Both banks: 0 hard failures.
- Chrome at 390 px and 320 px, light and dark, with a simulated 34 px home bar: sprint, lock, top-up, streak, reopening, tap targets of 44 px on the start, quiz, and report screens, and no movement when answering an exam question. All Session 1 checks were run again.
- **Not tested on a real iPhone.**

## Check on iPhone
1. Open the app online, wait for "Update available. Tap to refresh." and tap it. The review deck should be unchanged.
2. Start a sprint and answer a question. The explanation should be readable above the bottom bar.
3. Scroll to the end of a long question. Option D and the explanation should clear the bar.
4. Finish the sprint, go back to the start screen, and check the streak line.
5. Turn on Airplane Mode and start another sprint.

# Follow-up: hands-free stuck on "Listening" on iPhone

- **Report:** the installed app sat on "Listening" in hands-free, then worked on a second try.
- **Likely cause:** WebKit bug 321436. After a page cuts a recognition session short, later ones start but hear nothing until the app is closed or left idle. The app cut a session after every answer and after 12 quiet seconds, then silently reopened the mic up to three times.
- **Fix:** sessions end by themselves after an answer; the quiet limit is 30 seconds, with a hint at 8; words with no final result are used after 2.5 seconds; a missing end event no longer blocks anything; and a silent session says so instead of reopening.
- **Also fixed:** unreadable "Stop listening" label, and voice status lines hidden under the phone's bottom bar.
- **Cannot be avoided:** tapping an answer or Next while the mic is open still cuts the session, as does an 8-second skip in commute mode.
- **Verified** against a simulated recogniser that goes deaf as the bug describes. **Not confirmed on a real iPhone.**

# Follow-up: abbreviations with no definition

- **Report:** the explanation for D1-0090 used "RPO" without spelling it out. An automated count found the same in about 386 of 1,000 CISSP questions.
- **Fix:** one glossary, `lib/glossary.js`, shown under each explanation. Question text is unchanged, so the answer-key audit still applies.
- **Guard:** a test checks every abbreviation in every CISSP explanation. The Python bank has no glossary, because the same letters mean other things there.

# Follow-up: hands-free still deaf after one answer, and a version number

- **Report (iPhone, iOS 27.3.1):** "answer C" was heard as "respond", the app said "I didn't catch that", then heard nothing. Leaving the app, coming back, and pressing Talk did not help. It was not known which version was running.
- **Gaps found in 0.10.0:** the app still cut a session if the browser took over 1.5 seconds to finish after final words, or 2.5 seconds after partial words. Talk and quiet restarts opened the mic with no speech before it, which the WebKit report also lists as deaf.
- **Fix, iPhone and iPad only:** wait up to 10 seconds for the browser to finish, leave a bigger gap after speech, and say "Go ahead" before a session that has no speech before it. The "didn't catch that" line now suggests Alpha, Bravo, Charlie, or Delta.
- **Version:** the footer shows the version and build, with a "Check for updates" button.
- **Voice log:** an on-screen, memory-only record of what the mic did, so the next report shows the real sequence instead of a guess.
- **Cannot be avoided:** leaving the app, or tapping while it listens, still cuts the session.
- **Verified** against a simulated recogniser only. **Not confirmed on a real iPhone.**

# Follow-up: interrupt option removed, and the first real iPhone voice log

- **Removed** at the user's request: "Let me say yes or no while it is still speaking". Its label was confusing, and the WebKit report says iOS 27 hears nothing while the phone speaks. Five tests for it were removed with it. A saved setting for it is ignored.
- **What the real log showed (0.11.0, iOS 27.3.1):** sessions that heard speech ended by themselves at once, so cutting them was not the cause that time. iOS reported `audio-capture` within two seconds of the person switching to another app. Sessions after that were unreliable.
- **Fix, iPhone and iPad only:** `audio-capture` no longer turns voice off as "no microphone"; the page explains it instead. Pressing Talk during reading now leaves a gap before "Go ahead", because a line spoken in the same instant as a cancel can be dropped. After 8 seconds with no speech noticed, the hint says the mic may not be hearing.
- **Voice log:** now includes read-aloud start and end, and Talk presses.
- **Not solved:** no published way was found to stop iOS making the mic deaf, or to reset it from a web page. Closing the app fully is still the reliable reset.
- **Not confirmed on a real iPhone.**
