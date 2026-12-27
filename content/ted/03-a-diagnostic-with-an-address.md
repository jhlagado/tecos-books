---
title: A diagnostic with an address
parent: TED
nav_order: 3
nav_group: Editing
---

# 3. A diagnostic with an address

TED does more than save text. When you press `F9` or `F5`, TED saves your draft, records the active project in `TED.SES` and chains directly to `TAS` through Tecos function 47. When `TAS` finds a syntax error, it writes the failing filename, line, column and message into `TED.ERR` and chains back to TED, which opens the exact line with the cursor on the mistake.

## Introducing one error and building with F9

Open `SAMP2.ASM` on `A:WORK` if it is not already open (`ted samp2.asm`). Near `START:`, find the instruction that loads the greeting address:

```asm
START:
  ld de,HELLO
  call SAY
```

Change `ld` to `ldx` so the line reads `ldx de,HELLO`. Predict what will happen when you press `F9`: `TAS` should reject `ldx` as an unknown instruction or directive, refuse to write `SAMP2.COM` and send TED back to the `ldx` line with the diagnostic on the status row.

Press `F9` (`Fn+9` on the matrix keyboard). Because `SAMP2.ASM` is not yet stored as the session's root file in `TED.SES`, the status row prompts `Build: SAMP2.ASM`. Press `Enter` to confirm `SAMP2.ASM` as the root.

Watch the automatic chain run:

1. TED saves `SAMP2.ASM` and writes `TED.SES` plus a placeholder `TED.ERR`.
2. TED chains `C:TAS A:SAMP2.ASM!C:TED`.
3. `TAS` prints `SAMP2.ASM:<line>:<col>: unknown instruction or directive`, writes that line into `TED.ERR` and exits with status `FF00h`.
4. TED starts again, reads `TED.ERR` and reopens `SAMP2.ASM` with the cursor on `ldx` and the error text on the status row.

If the error had occurred inside an included file such as `DIGTONE.INC`, TED would have opened `DIGTONE.INC` at the failing column instead, while still keeping `SAMP2.ASM` as the root file to build when you press `F9` again.

## Repairing, building and running with F5

Correct `ldx` back to `ld` so the line reads `ld de,HELLO` again.

Predict what `F5` (`Fn+5`) will do: it saves `SAMP2.ASM`, runs `TAS` on the root, clears `TED.ERR` once assembly succeeds, runs `SAMP2` printing `Hello from WORK.`, waits for a key so you can read the output and then returns to TED at the line you were editing. If a build ever fails under `F5`, TED stops at the error and never runs a stale `.COM` file.

Press `F5`. Because `SAMP2.ASM` is now the remembered root file, TED builds immediately without prompting. Read the program output on the display:

```text
Hello from WORK.
Screen: 40 by 24
Back to the prompt.
```

Row 2 of the LCD shows `Hello from SAMPLE`, the seven-segment display scans `123456` and the speaker beeps. Press any key when the run finishes to return straight to `SAMP2.ASM` in TED.

Quit TED with `F10` or `Ctrl+Q`, check `dir` on `A:WORK` and run `samp2` directly from the prompt:

```text
dir
samp2
```

`dir` lists `SAMP2.ASM`, `SAMP2.COM`, `SAMP2.TBG` and `TED.SES`, with `TED.ERR` removed by the clean build. Running `samp2` from the prompt prints the same `Hello from WORK.` greeting, proving that the file on disk matches what ran from `F5`.

## Selection, indenting and replace

Reopen `SAMP2.ASM` to practise block edits and replacement.

Hold `Shift` with any arrow key, `Ctrl+Left`, `Ctrl+Right`, `Ctrl+Up` or `Ctrl+Down` to extend a selection. TED renders selected characters in reverse video. `Ctrl+A` selects the whole document. A plain move key or `Esc` clears the selection without changing text, while typing, `Enter`, `Backspace` or `Delete` replaces it.

With one or more lines selected, press `Tab` to indent every selected line by two spaces and `Shift+Tab` to outdent them by two spaces. Without a selection, `Tab` inserts two spaces at the cursor and `Shift+Tab` outdents the current line.

To replace text safely, find it first with `Ctrl+F` so the cursor sits at an exact match of the current search query. Then press `Ctrl+R`. The status row prompts `Replace: `. Type the replacement text and press `Enter`. TED replaces that match in one splice and shows `Replaced` on the status row. If no query is active, `Ctrl+R` reports `No search`. If the cursor is not on a match, it reports `Not found`.

## Copy, cut and paste

TED shares a plain-text clipboard file named `TED.CLP` on TED's load drive (usually `C:`).

- Select text with `Shift` and a move key, then press `Ctrl+C` to copy it to `TED.CLP` and clear the selection.
- Press `Ctrl+X` to write the selection to `TED.CLP` and then remove it from the buffer. TED deletes the selected text only after `TED.CLP` is written and closed cleanly, so a write failure rings the bell and leaves your text intact.
- Move to the destination and press `Ctrl+V` to insert `TED.CLP` at the cursor. If a selection is active, `Ctrl+V` replaces it.

## Limits and failed-save recovery

TED's piece table holds files up to 65,535 bytes because offsets are 16-bit. Opening a larger file stops at the prompt with `EDIT error 04`. The piece table holds 400 pieces and typed text shares the RAM added-text arena. If either fills up during a long editing session, the status row shows `Full`. Press `Ctrl+S` to save, collapse the pieces back into one file piece and reclaim the arena.

When you save, TED writes the complete file to `NAME.$$$`, closes it, reopens it for reading and only then renames the old file to `NAME.BAK` and `NAME.$$$` to `NAME.EXT`. Because of this staging, a failed save reports `Save failed` with a two-digit code on the status row while leaving both the original file on disk and your edited draft in RAM intact. If a volume is full or a target file is read-only, you can use `Ctrl+Shift+S` to save under another name or free space without losing your edits.

For the complete tables of keys, status messages, limits and error codes, see [Chapter 4](04-reference.md).
