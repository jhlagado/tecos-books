# Commander replay list

Chapters 1 to 3 and their exercises passed on Tecos 42b5396d, starter 134, 28 December 2026, on the 20 × 4 LCD with the matrix keyboard. `CMDR.COM` is 12,216 bytes. The run also covered the F7 table in chapter 1, F3 and F4 with Ctrl and Shift, and a held Enter at each question. The one-Enter volume switch and the four-row questions match the text. The items under **Checked in the source only** remain open. The notes below record the starter 128 draft.

`content/commander/` was drafted from the source and tests at Tecos cfadebec, starter 128 (`starter.img` 261bb2ae…, ROM 9b78a683…, `CMDR.COM` 12,209 bytes). All six chapter 1 sequences passed on Tecos 70c518a4 on 27 December 2026. No SD writes or machine violations occurred and the card hash stayed unchanged. Reconstructed screens were replaced with concise prose descriptions of what to look for.

File names, sizes, directory order and the text searched for in `SAMPLE.ASM` were read from the starter 128 image.

Chapter 2 passed on 27 December 2026 after correcting the search start. From the second copied line, one Up to DONE gave No match. Two Up presses to CRLF then Ctrl+Left allowed replacement. The five STORE files matched expectations with 63 writes and no machine violations.

All seven chapter 3 sequences passed on 27 December 2026 with 34 additional writes and no machine violations. The chapter 2 image matched before continuing. F10 returned to B:STORE. DIR B: paused for Space. The final F3 view on B showed Old message: and the copied lines. Sound and physical displays remain unchecked.

## Lessons to replay

Run these in order from a fresh card.

| Page | Exact steps | What must be observed |
| --- | --- | --- |
| `01-which-pane-owns-the-next-action.md` | `cmdr`, `Tab`, `Tab`, `Left` | `No files`, then the volume row with the arrow on the active side |
| `01-which-pane-owns-the-next-action.md` | `F7`, `Down` past row 4, `Esc` | First four rows (`A:WORK Left`, `B:STORE Right`, `C:SYSTEM`, `ASM`), twelve volumes scrolling and both panels unchanged |
| `01-which-pane-owns-the-next-action.md` | `F7`, `ASM`, `Enter`, `Enter` | The `Replace A:` question (`WORK` with `ASM`), then `HELLO.COM`, `HELLO.TBG`, `SAMPLE.ASM` and the volume row |
| `01-which-pane-owns-the-next-action.md` | `F3` on `SAMPLE.ASM`, type `x` for `View only`, `Ctrl+F` `Screen` `Enter`, `Down`, `Down`, `Esc`, `Esc` | Two matches, `Match   Esc Back`, `No more hits`, then the panel |
| `01-which-pane-owns-the-next-action.md` | `F3` and `F4` on `HELLO.COM` | `Not text` both times |
| `01-which-pane-owns-the-next-action.md` | `F7` to `BASIC`, `F3` on `CAVERNS.BAS`, `F7` to `ASM` | Size 28288, `File too large`, a question at each volume change |
| `copying-files-in-commander.md` | `Space` on `SAMPLE.ASM` and `DIGTONE.INC`, `F9`, any key, `Left`, `F5` | `Free A:`, `Free B:`, `2 files` 5504, `Fits`, marks kept until each copy, `Copied` and `2/2` |
| `copying-files-in-commander.md` | `F5` on `SAMPLE.ASM` with `Enter` tested held, then `Esc` | The `Replace SAMPLE.ASM` question on `B:STORE`, no answer from a held key, `Cancelled` |
| `copying-files-in-commander.md` | `Ctrl+F5`, six `Backspace`, `2.asm`, `Enter`. `Shift+F5`, `spare.asm`, `Enter` | A filled then an empty name, four files on `STORE` |
| `copying-files-in-commander.md` | `F4` on `SAMP2.ASM`, `Ctrl+F` `Back to the prompt.`, `Esc`, `Ctrl+Left`, `Shift+Down`, `Ctrl+C` | All 19 characters accepted, one match, `*` on both rows, `Copied`. Record where the cursor rests after the copy |
| `copying-files-in-commander.md` | `Up` twice to `CRLF:`, `Ctrl+Left`, `Ctrl+R`, `Enter`, `Built in Commander.`, `Enter`, `Enter`, `Ctrl+S` | The search text offered again, `Enter Replace N Skip`, `Replaced`, `Saved` |
| `copying-files-in-commander.md` | `X`, `Esc`, `N`, then `F3` | The save question (`SAMP2.ASM`, `Esc Back`, `Enter Save N Discard`). The saved message kept and no `X` |
| `copying-files-in-commander.md` | `Ctrl+N`, `notes.txt`, `Old message:`, `Enter`, `Ctrl+V`, `Ctrl+S`, `Esc` | Pasting into a new unsaved file works, `Saved`, `NOTES.TXT` listed |
| `copying-files-in-commander.md` | The exercise | The file unchanged after `N`, five files on `STORE` |
| `checking-and-recovering-copies.md` | Type `tas samp2`, `Enter`, a key | `B:>tas samp2_`, `SAMP2.COM written`, `[key]`, then `SAMP2.COM` and `SAMP2.TBG` in the panel |
| `checking-and-recovering-copies.md` | Type `samp2`, `Enter`, a key. Then `Enter` on `SAMP2.COM` | `Built in Commander.` readable above `[key]` on four rows. The second run returns at once |
| `checking-and-recovering-copies.md` | `F2` `NOTES.TXT` to `SAMP2.TXT`, then `SAMP2.TXT` to `SAMP2.ASM` | `Renamed`, then `Exists` |
| `checking-and-recovering-copies.md` | `F8` on `SPARE.ASM`, `Esc`, `F8`, `Enter`. `F8` with two files marked, `Esc`, `Esc` | Both delete questions (`1 file` and `Delete 2 files` / `First ...`), the file kept then deleted, the marks cleared |
| `checking-and-recovering-copies.md` | `Tab`, `F7`, `Ctrl+Left`, `Enter`, `Enter`, `Tab`, mark two files, `Right`, `F6`, `F10` | `WORK` back on `A:`, `Moved` and `2/2`. Record which drive the prompt shows |
| `checking-and-recovering-copies.md` | `dir a:`, `dir b:`, `a:samp2` | The files in the table and the changed message |
| `checking-and-recovering-copies.md` | `cmdr b: a:samp2.txt`, `Right`, `F5`, `Tab`, move to `SAMP2.TXT`, `F3`, `Esc`, `F10` | Right panel active, `SAMP2.TXT` current, copied to `B:` and readable there |

## Support in the tests

These statements have tests at cfadebec, mostly on small prepared cards. I read the tests and did not run them for this draft.

| Statement | Test |
| --- | --- |
| Name prompts from `Ctrl` and `Shift` with `F3` to `F6` | `test/cmdr-chord.test.mjs` |
| Command prompt, held output and `[key]`, scripts and `Ctrl+C` | `test/cmdr-prompt.test.mjs` |
| `F7` replacement from fixed `C:` | `test/cmdr-volume.test.mjs` |
| `F9` figures and `Fits` | `test/cmdr-info.test.mjs` |
| Whole-line clipboard and protected files | `test/cmdr-clip.test.mjs` |
| Find, replace, save and `Ctrl+N` | `test/cmdr-text.test.mjs` |
| Refused names, `Split name` and its retry | `test/cmdr-ops.test.mjs` |
| `TC.EXT` starting TED | `test/cmdr-gate.test.mjs` |

## Checked in the source only

| Page | Statement | What must be observed |
| --- | --- | --- |
| `commander-reference.md` | `No drive`, `Not mapped`, `Bad copy`, `File` and `Check` | Produce each on a prepared card |
| `commander-reference.md` | `TC.EXT` on `SYSTEM` | Create it with the two printed lines and open an `.ASM` and a `.TXT` file |
| `01-which-pane-owns-the-next-action.md`, `commander-reference.md` | About 17,000 bytes of text (a little over 18,000 on the LCD) | Measure each display on starter 128 (`CMDR.COM` 12,209 bytes). Notes for the 12,205-byte build before 128 give 17,129 on GLCD, 17,385 on VDP and 18,367 on LCD |
| `01-which-pane-owns-the-next-action.md` | GLCD and VDP layouts | Compare at 21, 32, 40 and 80 columns |

## Differences from the outline

- `SAMPLE.ASM` includes `DIGTONE.INC`, so the lesson copies both. Copying `SAMPLE.ASM` alone and building it on `STORE` would fail.
- `HELLO.COM` launched with plain `Enter` returns before its output can be read. The lesson types a command name to get `[key]`.
- The outline's full-volume copy needs a prepared card. The manual lists `Disk full` in the reference and has no exercise for it.
- The phone keypad and **Commander keys** are left out until their modified `F3` to `F6` keys have been replayed (KD-564).

## Product documentation to correct

`apps/cmdr/README.md` at cfadebec still says that `CMDR.COM` is on every `A:` volume and quotes text limits from starter 109. The manual follows the current card.

## Figures

No figures are included. `commander-glcd` matches starter 135 and is not embedded. The planned recipes are the LCD panel before and after `Tab` (C1), `F7` (C2), the replacement question (C5), the save question (C6), `F8` (C7) and the return from `tas samp2` (C8).
