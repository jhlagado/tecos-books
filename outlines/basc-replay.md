# BASC chapter 1 replay

P11 books draft under P3 Work F4. The source check used Tecos
`cfadebec0b5623cac9249f04ce21133f3b24c418` and the starter 128 layout.
P7 owns the implementation under `apps/basec/`. P3 owns the starter
media. P11 owns the chapter.

The guide at `apps/basec/docs/guide.md` gives the three-line listing,
drive-qualified save and build forms and the BASIC keys.
`apps/basec/src/base/compile.asm` saves before chaining to BASC.
`apps/basec/src/card/libio.asm` opens the library on the compiler's
load drive. The compiler's file handling and message are in
`apps/basec/src/card/files.asm` and `data.asm` in the same directory.
`test/starter-volumes.test.mjs` checks the SYSTEM inventory.
`apps/basec/test/editor-keys.test.mjs` covers F9 and compiled launch.
`test/display-walkthrough.mjs` covers editor entry, F5, Ctrl-S, F10,
shell compilation and launch with a different listing. I replayed the combined exercise on 27 December 2026 with the starter 128 distribution on Tecos 70c518a4, VDP and matrix keyboard.

| Replay step | What to check on a fresh writable starter 128 |
| --- | --- |
| `dir b:`, `basic`, enter the listing, F5 and input 4 | B: is STORE and the chosen filenames are free. Check the numeric result against 5 and the key that returns to BASIC. |
| F9, `b:trial.bas`, acknowledge success, F10, `dir b:`, `b:trial`, input 4 | Check the success wording, return to BASIC, both files on STORE and the expected result of 5 from the COM. |
| `basic b:trial.bas`, change 9 to 20, Ctrl-S, F10, `b:trial`, input 4 | Check the saved source, compare COM bytes before and after the save and check that the result is still 5. |
| `basc b:trial`, then `b:trial` and input 4 | Confirm replacement of the existing COM, the expected result of 6 and return to the Tecos prompt. |
| Dependency check on a disposable copy | Run the generated COM with the BAS source and RTL absent. Restore the stock layout after the check. |

F5 printed 5. F9 reported COM WRITTEN. DIR B: showed a 128-byte BAS
and a 9,344-byte COM. The first command printed 5. Ctrl+Right, two
Backspaces and 20) changed line 10. Ctrl+S saved the change and left
the COM byte for byte intact. The command printed 5 again. BASC
replaced the COM and the next run printed 6. A cold boot of a copy
without B:TRIAL.BAS and C:BASC.RTL also gave 6. No machine violations.
Repeat on the final candidate.
