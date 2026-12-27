# Using Tecos replay list

## Starter 128 LCD replay

The replay used the emulated 20 × 4 LCD and matrix keyboard. The log identifies ROM `9b78a683093c51e3…` and card `261bb2aeeb0a30e4…`.

| Chapter | Sequence | Observed result |
| --- | --- | --- |
| 1 | Cold start, `dir` | Startup shows `Tecos 0.1 HELP CMDR`, `B:STORE C:SYSTEM`, `47062 bytes free  CD` and `A:WORK>`. Empty `dir` shows `0 files, 0 B` and `2080768 free` above the prompt. |
| 1 | `dir c:`, `Space` through the listing, then repeat with `Space` and `Esc` | The first four files are `STARTUP.CMD` (128), `SHELL.COM` (6016), `HELP.COM` (640) and `VOL.COM` (2560). The full listing ends with `28 files, 208512 B` and `8101888 free`. `Esc` stops the second listing and returns to `A:WORK>`. |
| 1 | `help`, `Down` twice, `Enter`, `Down`, `Up`, `Esc` twice, then `help cd` and `Esc` | The topic list opens. `CD Volumes` scrolls and returns to the list. Direct lookup opens the same topic and exits to the shell. |
| 2 | `cd`, `Space` twice | Three pages. The first shows `WORK`, `STORE`, `SYSTEM` and `ASM`. The second starts with `BASIC`. The final page shows `UTIL-SRC`, `LIVE-SRC` and `TECOS-SRC` above `A:WORK>`. |
| 2 | `cd b:basic`, `copy b:times.bas a:`, `cd b:store`, `dir`, `basic times`, `Fn+0` | Mounts `BASIC` and restores `STORE` on `B:`. The copy reports `A:TIMES.BAS` and `640 bytes`. `dir` shows one 640-byte file, `2076672 free` and the prompt without a pause. BASIC opens the listing and `Fn+0` returns to the prompt. |
| 2 | Reopen `basic times`, insert `x`, press `Ctrl+Q`, `Esc`, `Ctrl+Q`, `N`, then reopen | `Save? Enter/N/Esc` appears. `Esc` returns to the edited listing with the asterisk. `N` quits and reopening shows the original line. The write count and card hash are unchanged after the copy. |
| 4 | `tims`, `cd basc`, `copy tims.bas b:` | `TIMS not found`, `BASC not found` and `No matches` respectively. Each returns to `A:WORK>`. |

## Lesson steps still to replay

- Chapter 1. The Commander walkthrough and exercise, including the return drive when launched from `B:`.
- Chapter 2. `dir b:` on the mounted BASIC volume, saving the six-row version and discarding the nine-row edit. The discard replay above verifies the key sequence with a single inserted character.
- Chapter 3. Open the saved six-row file after a cold start, inspect the original, back up to STORE, delete, restore and replace. The replay above opens the original program and copies from BASIC.
- Chapter 4. Reference entries outside the recorded sequences, including a volume already mounted on another drive.

## Figures replayed on starter 128

| Figure | Starter 128 capture |
| --- | --- |
| `work-dir` | Captured startup and empty `dir`. The summary is on row 2 and the free space is on row 3. |
| `using-cd` | Captured all three pages, including `UTIL-SRC` on the final page. |
| `using-times` | Opened with `basic times` and replayed both runs to the `MORE?` pause. |
| `using-restore` | Replayed deletion and restore. Checked the empty `dir` frame against the new row positions. The current recipe uses the original 640-byte example. |

Check the remaining inline screen examples during those replays. Add the chapter check notes when the lesson replays and figure captures are complete.
