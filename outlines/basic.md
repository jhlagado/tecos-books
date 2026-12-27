# BASIC on the TEC-1G

- Reader — familiar with the prompt and a working volume, perhaps accustomed to entering code through MON 3
- Outcome — change a program on the machine, recover from an error and reopen a working copy after a restart
- Voice — fellow programmer at the keyboard. Ask for a prediction before each run.
- Edition — BASIC is the agreed name. Starter 114 commands below use BASE. Recheck commands, keys and screen captures against the release card.

## Part I · A program worth saving

### 1 · What survives a run?

- **A first result** — start `base` on WORK → enter the complete TRIANGLE example from the BASIC guide → Fn+5 → supply 4 → check 5 → return from [Edit].
- **An experiment** — change the constant 9 to 20 → predict the new answer for 4 → run → check 6 → inspect the unsaved marker. Introduce F5 before Save so the distinction is visible.
- **A file on the card** — Ctrl-S → TRI.BAS → Ctrl-Q → `dir` → reopen with `base tri` → run the same test.
- **Figure** — Debug 80 schematic sequence from one session, preserving header, cursor, prompt and return position. Pair the four-row viewport with the larger display.

### 2 · How do I recover my work?

- **A second version** — check STORE for the proposed name → Ctrl-Shift-S to `b:test.bas` → change the copy → reopen the original → compare results.
- **A reported error** — introduce division by zero → read the line number → return to the indicated statement → repair and rerun.
- **A program that keeps running** — add a jump back to INPUT → break with Ctrl-C → remove the jump → save. Contrast the effect of Ctrl-C on a selected source line.
- **Figure** — the same numbered line in the error report and at the editing cursor. Label the key that crosses between them.
- **Continue** — Commander, comparing files on two drives.

## Part II · Reading someone else's program

### 3 · Where does TIMES get its answer?

- **Follow one input** — copy TIMES.BAS from the BASIC volume to WORK → find lines 70–110 → try 0, 2.5 and 3 → trace the two rejection paths.
- **Account for every row** — trace lines 130–180 for the first two iterations → predict row twelve → check 36, total 234 and average 19.5.
- **Make a six-row version** — locate both uses of 12 in the calculation and the separate input bound → change the loop and divisor → check 63 and 10.5 for 3. Preserve the accepted input range.
- **Editing inset** — select a numbered block with Shift-arrows → copy → paste above the cursor → inspect retained numbers → restore increasing order before Run.
- **Figure** — line numbers beside a three-column trace of I, P and T. Align the trace with the printed rows.

### 4 · What belongs in a data file?

- **One persistent score** — reserve a fresh name on STORE → run the complete SCORE.DAT example from the guide → check FRED and 12500 → separate writer and reader → restart and repeat the read.
- **The cost of replacement** — change the score → close the write channel → inspect the next read. Cover W, R, channel numbers and interrupted output here.
- **An adventure in two forms** — inspect CAVERNS and CAVERND on the card → locate the latter's companion text files → copy the complete set together → compare the same opening action. Verify exact names and action before drafting.
- **Figure** — one directory per version, arrows from actual OPEN statements to the corresponding entries.
- **Continue** — Shell, copying a group of files. BASC, files needed at run time.

## Part III · The machine beneath the listing

### 5 · What happens when I press F5?

- **The shared workspace** — inspect a saved listing in TED → follow text into token rows → locate persistent state in token/core/state.asm → trace switch.asm and the return from token/run/session.asm.
- **Room to run** — account for old and incoming listings during Open → add names, clipboard, arrays and strings → compare opening a large example with launching it afresh after saving. Record the actual card and available space.
- **Figure** — aligned memory strips for Edit, Run and Edit again. Keep resident state at the same addresses. Mark optional maths code from the build map.
- **Continue** — BASC, compiling a saved listing directly.

### 6 · Which part of LIFE talks to the display?

- **A controlled run** — VDP emulator prerequisite → run LIFE → observe R and Q separately → verify both before publishing. Keep the text exercises accessible on the LCD.
- **One visible change** — follow lines 20–90 from service declarations through DATA to a display write → alter one pattern in a copy → compare a single cell → restore it.
- **Figure** — eight pattern bytes beside the corresponding pixel rows and a magnified cell in the captured field.
- **Continue** — Tecos internals, service calls and registers. LIVE, stepping through a native routine.

## Reference and verification

- Language index by task — expressions and two-character names, strings, arrays, control flow, functions, DATA, channels, errors and CALL. Each entry points to a complete listing and a checkable result.
- Evidence — apps/basec/docs/guide.md, docs/call.md, src/token, examples/LIFE.BAS and programs/TIMES.BAS in Tecos.
- Pending — F10 exit, common confirmation prompts and SYSTEM clipboard exchange require release checks. Current clipboard holds text in RAM. Keep serial transfer as a roadmap item.
