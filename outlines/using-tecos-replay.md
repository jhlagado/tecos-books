# Using Tecos replay list

All four chapters passed in reading order on Tecos 42b5396d, starter 134, 28 December 2026. The run used the 20 × 4 LCD and matrix keyboard, two cold starts and 34 card writes, with no machine violations. The saved and restored 768-byte files matched, and the original on BASIC was unchanged. The full `dir c:` listing now ends with `28 files, 209152 B`. SHELL.COM is 6,272 bytes.

The four screen recipes match starter 135, which has the same programs. The tables below record the earlier starter 128 runs.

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

## Full lesson replay, 27 December 2026

I used the same starter 128 pins on Tecos 4a0c8d11. The earlier replay
saved a six-row program without the pause. The following results include
line 205 as printed in the lesson.

| Chapter | Sequence | Observed result |
| --- | --- | --- |
| 1 | Open Commander from A, Tab, Fn+0. Repeat from B and run DIR. | The active drive marker moved to B. Exiting returned to the launch drive in both cases. DIR on B showed empty STORE. |
| 2 | DIR on BASIC, two Spaces. Open the copy, run with SAM and 3, insert the pause and run again. | The original scrolled to [Edit]. At MORE? the twelve-row total and average were 234 and 19.5. |
| 2 | Change lines 140 and 200 to six rows. Run, save and reopen. Try nine rows, cancel the quit, then discard. | Six gave 63 and 10.5. Nine gave 135 and 15. The card hash and write count stayed unchanged during the nine-row edit. Reopening gave six rows. |
| 3 | Boot from the same bytes. Run TIMES, read the original, back up to STORE, delete from WORK and restore. | The pause survived. The restored 768 bytes matched the saved file and the program gave 63 and 10.5. The original still had twelve rows. |
| 3 | Cancel a replacement. Replace with the original and restore from STORE. Separately change line 140 to 9, save, cold start and replace from STORE. | Esc left the card unchanged. After both replacements from STORE the bytes and output matched the six-row version. |
| 4 | Test prompt history, duplicate mount, BASIC line navigation and F5 on 10 PRINT ( | Up recalled the last command. Down returned to the empty line. The duplicate mount reported BASIC is on A:. Ctrl+Left and Ctrl+Right moved to columns 0 and 10. F5 reported ?SYNTAX ERROR IN 10. |

The saved, backed up and restored file had SHA-256
`e97d735551a00703697844d8dd211c0b6d1ccc87453f17f0aa9f67a4f1f29f5e`.
The combined save and restore run recorded 48 writes and no machine or
EXPAND 1 violations.

The four screen recipes cover startup and DIR, three pages of CD,
the two MORE? pauses and restoration of the edited 768-byte file.
