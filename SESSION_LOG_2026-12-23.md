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
