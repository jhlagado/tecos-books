# Using Tecos replay list

Parts of `content/using/` written to the decided 0.1 design. Everything else was replayed on starter 118, Tecos 2ed1e040, on the emulated 20 × 4 LCD with the matrix keyboard. The BASIC steps were replayed there under the name `BASE`.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `01-where-will-the-next-edit-go.md` | Cold start | The startup screen names the Tecos version, `HELP` and `CMDR` and ends at `A:WORK>` with no startup commands left on the LCD (KD-547). Starter 118 shows the last startup lines and `Type HELP` |
| `01-where-will-the-next-edit-go.md` | `dir c:` | The first page lists `STARTUP.CMD`, `SHELL.COM` and `HELP.COM` with their sizes. Correct the sizes and order after `HELP.TXT`, `VOL`, `XFER` and `UNZIP` join `SYSTEM` |
| `01-where-will-the-next-edit-go.md` | `help`, arrows, `Enter`, `Esc`, then `help cd` | A scrolling topic menu opens, `Esc` returns and `help cd` goes straight to the topic (KD-547). Starter 118 pages one fixed text |
| `02-a-program-of-your-own.md`, `03-tomorrows-session.md` | `basic times` | `BASIC.COM` opens `TIMES.BAS` (KD-546). Starter 118 uses `base times` |
| `02-a-program-of-your-own.md` | `F10` (`Fn+0`) in BASIC | Quits to the prompt (KD-545). Starter 118 uses `Ctrl+Q` only |
| `02-a-program-of-your-own.md` | `Ctrl+Q` with unsaved changes | Asks to save. `Esc` returns to the listing and `N` leaves without saving (KD-545). Starter 118 asks `Save changes? Y/N` with the same two keys working |
| `02-a-program-of-your-own.md` | `cd` | Three pages end at `TECOS-SRC`. A new utility source volume adds a row and changes the figure |
| `04-reference.md` | `tims`, `cd basc`, `copy` with no match | Check the message wording after the KD-551 changes. If a volume called `BASC` appears, choose another misspelling |

## Figures

`using-cd`, `using-times` and `using-restore` are current for starter 118. `using-times` types `base times`. Change it to `basic times` and regenerate when the name changes. `work-dir` includes startup text above the first prompt and changes with KD-547.
