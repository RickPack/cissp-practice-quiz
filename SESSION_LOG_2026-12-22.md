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

## Next: Session 2
Quick Sprint, streak (one answered question in any mode counts), review top-up, mobile polish, and startup migration for saved data. The fixed phone navigation bar needs `env(safe-area-inset-bottom)` and scroll clearance so it never covers option D or an explanation.
