# BASIC replay list

P11 (`p11-books`), P3 F4 (KD-545, KD-546, KD-564), P7 (`p7-baza`).

`content/basic/` is a bounded first increment covering Part I of `outlines/basic.md` (`index.md`, `running-and-saving-a-first-program.md`, `saving-versions-and-recovering-from-errors.md` and `keys-prompts-and-errors.md`). It was drafted from the source and tests at Tecos `cfadebec`, starter 128 (`BASIC.COM` 24,771 bytes, `BASC.COM` 24,704 bytes, `BASC.RTL` 15,744 bytes in `apps/basec/build.json`), under LB-4, LB-8, LB-9 and LB-21.

I replayed the two lessons on Tecos 70c518a4, starter 128, 20 × 4 LCD and matrix keyboard on 27 December 2026. F5 left the card unchanged. I saw 5, 6 and 8, then 6 after discard. DIR showed 128 bytes without pausing. Save As to B worked. The division and square root errors both returned to line 30. The loop printed 5.744563 for 0, broke on line 20 and stopped normally after cutting line 40. After cold boot the two versions returned 6 and 7. The final discard restored 7. No machine violations occurred. Screens are described in prose rather than shown as transcripts. I replayed both lessons, both exercises and a cold restart on starter 134 (Tecos 42b5396d) on 28 December 2026. TRI.BAS and TEST.BAS held the expected bytes. A held Enter did not answer Replace? and a held Ctrl+C did not close [Edit]. The script and results are in studies/p11-books/evidence/basic-134.

## Starter 179 lessons to replay

Run these in order from a fresh starter 179 card at `A:WORK>`. The earlier starter 128 replay used the joined spelling `FNH`. For starter 179, separate `fn` from `H` in both the definition and the call.

| Page | Exact steps | What must be observed |
| --- | --- | --- |
| `running-and-saving-a-first-program.md` | `basic`, `F1` (`Fn+1`), `Esc` | The 20 × 4 LCD shows ` Untitled F1 Help`. Wider displays add `F5 Run` and `F9 Build` as space permits. `F1` shows the four-row help summary and `Esc` returns to the empty listing |
| `running-and-saving-a-first-program.md` | Type `10 def fn H(X)=sqr(X^2+9)`, `Enter`, `20 input "SIDE";A`, `Enter`, `30 print fn H(A)`, then `F5`, `4`, `Enter`, any key | Horizontal scroll keeps line `10` intact on 20 columns. Run asks `SIDE?`, prints `5` above `[Edit]` and returns with `*Untitled F1 Help` on the top row. Card image is unchanged |
| `running-and-saving-a-first-program.md` | Change `9` to `20` on line `10`, `F5`, `4`, `Enter`, any key | Prints `6` above `[Edit]` and returns with `*Untitled F1 Help` still marked |
| `running-and-saving-a-first-program.md` | `Ctrl+S`, `tri.bas`, `Enter`, `Ctrl+Q` (or `F10`), `dir`, `basic tri`, `F5`, `4`, `Enter`, any key | `File:` prompt appears on top row, `*` clears and header becomes ` TRI.BAS F1 Help`. `dir` lists `TRI.BAS` at 128 bytes on `WORK`. `basic tri` reopens the `20` listing and prints `6` for `4` |
| `running-and-saving-a-first-program.md` | Exercise: change `20` to `48`, `F5`, `4`, `Enter`, any key, `F10`, `Esc`, `F10`, `N`, `basic tri`, `F5`, `4`, `Enter`, any key, `F10` | Prints `8` for `4`, shows `Save? Enter/N/Esc`, `Esc` stays in `*TRI.BAS`, `N` discards and returns to `A:WORK>`, reopened `basic tri` still prints `6` for `4` |
| `saving-versions-and-recovering-from-errors.md` | `dir b:`, `basic tri`, `Ctrl+Shift+S`, `b:test.bas`, `Enter` | `STORE` starts empty. `Ctrl+Shift+S` opens `File:` on top row and saves `B:TEST.BAS`. Top row changes to ` B:TEST.BAS F1 Help` |
| `saving-versions-and-recovering-from-errors.md` | Change `20` to `33` on line `10`, `F5`, `4`, `Enter`, any key, `Ctrl+S`, `Ctrl+O`, `tri.bas`, `Enter`, `F5`, `4`, `Enter`, any key, `Ctrl+O`, `b:test.bas`, `Enter` | `B:TEST.BAS` prints `7` for `4`, `*` clears on `Ctrl+S`, `Ctrl+O` opens `TRI.BAS` showing `20` and printing `6`, then returns to `B:TEST.BAS` |
| `saving-versions-and-recovering-from-errors.md` | Append `/0` to line `30`, move cursor to line `10`, `F5`, `4`, `Enter`, any key, remove `/0`, `F5`, `4`, `Enter`, any key | Prints `?DIVISION BY ZERO ERROR IN 30` above `[Edit]`, returns cursor to start of line `30`, and after removing `/0` prints `7` for `4` |
| `saving-versions-and-recovering-from-errors.md` | Add `40 goto 20`, `F5`, `4`, `Enter`, `0`, `Enter`, hold `Ctrl+C` at `SIDE?`, release `Ctrl+C`, press `Space` | Prints `7`, repeats `SIDE?`, prints `5.744563`, repeats `SIDE?`. `Ctrl+C` prints `Break in 20` above `[Edit]`. Holding `Ctrl+C` does not dismiss `[Edit]`, and `Space` returns the cursor to line `20` |
| `saving-versions-and-recovering-from-errors.md` | `Shift+Down`, `Esc`, move to line `40`, `Ctrl+X`, `F5`, `4`, `Enter`, any key, `Ctrl+S`, `F10` | `Shift+Down` selects lines without highlighting them on the four-line LCD, `Esc` clears selection, `Ctrl+X` removes `40 goto 20`, run stops cleanly after `7`, `Ctrl+S` saves `B:TEST.BAS` |
| `saving-versions-and-recovering-from-errors.md` | Cold restart, `basic tri`, `F5`, `4`, `Enter`, any key, `Ctrl+O`, `b:test.bas`, `Enter`, `F5`, `4`, `Enter`, any key, `F10` | After power cycle, `TRI.BAS` on `A:WORK` prints `6` and `B:TEST.BAS` on `B:STORE` prints `7` |
| `saving-versions-and-recovering-from-errors.md` | Exercise: `basic b:test`, change line `30` to `30 print sqr(-A)`, `F5`, `4`, `Enter`, any key, `F10`, `N`, `basic b:test`, `F5`, `4`, `Enter`, any key, `F10` | Prints `?ILLEGAL QUANTITY ERROR IN 30` above `[Edit]`, returns cursor to line `30`, `N` discards, reopened `B:TEST.BAS` still prints `7` |

## Support in existing tests

These behaviours have automated checks at Tecos `cfadebec` (inspected in source, not run for this draft).

| Behaviour | Test |
| --- | --- |
| `F1` help, `F5` run without modifying card, `Ctrl+S` on `Untitled`, `Ctrl+Shift+S` Save As, `Replace? Enter/Esc` with held `Enter`, `Ctrl+O` with `Save? Enter/N/Esc`, `F10` quit, `Ctrl+C` copy in editor and break in loop | `apps/basec/test/editor-keys.test.mjs` |
| LCD `F1` help, `Ctrl+Left`/`Right`, `Ctrl+Up`/`Down`, `Shift+Ctrl+Down`, `Ctrl+X`, `Ctrl+S`, `CLIP.TXT` validation | `apps/basec/test/editor-keys.test.mjs` |
| `Ctrl+C` break at `INPUT` (`Break in 20`), `?DIVISION BY ZERO ERROR IN`, `?ILLEGAL QUANTITY ERROR IN`, `SQR` | `apps/basec/test/programs.mjs` and `apps/basec/test/basic.mjs` |
| LCD and GLCD matrix walkthrough: `basic`, runtime error cursor return, repair, `F5`, `Ctrl+S`, `F10`, cold restart reopen and `F5` | `test/display-walkthrough.mjs` |

## Additional checks to repeat on the candidate

| Page | Item | What must be checked on replay |
| --- | --- | --- |
| `running-and-saving-a-first-program.md` | `pHead` width threshold (`apps/basec/src/card/screen.asm`) | Confirm ` Untitled F1 Help`, `*Untitled F1 Help` and ` TRI.BAS F1 Help` on the 20-column LCD. Check that the VDP adds `F5 Run` and `F9 Build` as space permits. |
| `running-and-saving-a-first-program.md` | `TRI.BAS` size in `dir` | Confirm `128` bytes and whether the pager pauses on a one-file `WORK` listing at `cfadebec` |
| `saving-versions-and-recovering-from-errors.md` | `Ctrl+Shift+S` three-key chord on the 20 × 4 LCD | Verify matrix `Ctrl+Shift+S` on LCD (existing `editor-keys.test.mjs` exercises it on VDP) |
| `saving-versions-and-recovering-from-errors.md` | `Replace? Enter/Esc` with held `Enter` on LCD | Confirm Save As over an existing file ignores held `Enter` on LCD and accepts a fresh `Enter` |
| `saving-versions-and-recovering-from-errors.md` | Optional numbers | Remove `30`, run with `4` and check for `7`. Append `/0` and repeat for `ERROR IN ROW 3` |
| `saving-versions-and-recovering-from-errors.md` | `SQR(33)` formatted digits and `Ctrl+X` on final line `40 goto 20` | Confirm `5.744563` on 20-column LCD and clean removal of the final row with cursor landing on line `30` |
| `saving-versions-and-recovering-from-errors.md` | `basic b:test` drive-qualified launch without `.BAS` | Verify `cold.asm` adds `.BAS` and opens `B:TEST.BAS` from `A:WORK>` |
| `keys-prompts-and-errors.md` | Large-program save-before-run threshold (16,997 bytes) | Confirm against `apps/basec/docs/guide.md` and current build map if Part III quotes exact byte figures |

## Remaining lessons from `outlines/basic.md`

These chapters were left out of this bounded first increment and stay outside Tecos 0.1. No published page promises them:

- **Part II, Chapter 3: Where does TIMES get its answer?** Copy `TIMES.BAS` from `BASIC` to `WORK`, trace lines 70 to 110 (`0`, `2.5`, `3`) and lines 130 to 180 (`36`, `234`, `19.5`), make a six-row version (`63`, `10.5`) and practise block copy/paste (`Shift+arrows`, `Ctrl+C`, `Ctrl+V`) and restoring ascending line numbers.
- **Part II, Chapter 4: What belongs in a data file?** Run the `SCORE.DAT` example (`OPEN` `"W"`/`"R"`, `PRINT#`, `INPUT#`, `CLOSE`), separate writer and reader across a restart, inspect replacement cost and channel errors, and inspect `CAVERNS.BAS` alongside `CAVERND1.TXT` to `CAVERND3.TXT`.
- **Part III, Chapter 5: What happens when I press F5?** Inspect a saved listing in TED, trace the token rows and persistent state in `apps/basec/src/card/`, and measure editing and running room when opening a large program versus launching it afresh.
- **Part III, Chapter 6: Which part of LIFE talks to the display?** Run `LIFE.BAS` on the VDP emulator (`R` and `Q`), trace lines 20 to 90 from service declarations through `DATA` to a display write, alter one pattern in a copy and restore it.
- **Full language index by task.** Expressions and names of up to 16 characters, strings, arrays, control flow, functions, `DATA`, channels, errors, `ON CHANGE`/`YIELD`/`KEY` and `CALL`, each linked to a complete runnable listing and checkable result.

## Catalogue, checks and figures pending

- **Catalogue and links (caller scope).** Add the `basic` entry (`parent: "BASIC"`) to `books.json`, link it from `content/index.md` and `content/tools/index.md` and run `npm run check`, `npm test` and `npm run build` under `mem-guard.mjs`.
- **Figures.** No figures are embedded yet. Planned Part I figures from `outlines/basic.md`:
  1. One `TRI.BAS` edit, `F5` run, `SIDE?` prompt and `[Edit]` return sequence pairing the 20 × 4 LCD with a wider VDP view (preserving header, cursor and return position).
  2. One error-return pair showing `?DIVISION BY ZERO ERROR IN 30` above `[Edit]` beside the editing cursor returned to line `30`.
- **Starter 114 note.** `outlines/basic.md` still refers to starter 114 `BASE` commands, `src/token` and pending `F10` and clipboard items that landed in starter 128 (`BASIC.COM`, `apps/basec/src/card/`, `F10`, `C:CLIP.TXT`, `F1` help). Keep `outlines/basic.md` aligned when updating outlines separately.
