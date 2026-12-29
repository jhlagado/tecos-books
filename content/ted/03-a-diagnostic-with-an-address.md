---
title: A diagnostic with an address
parent: TED
nav_order: 3
nav_group: Editing
---

# 3. A diagnostic with an address

Press `F9` to build a program or `F5` to build and run it. Both keys save your edits first. If the assembler finds an error, TED opens the file at the mistake. You’ll try this with a single extra letter.

## Introducing one error and building with F9

Open `SAMP2.ASM` on `A:WORK` if it is not already open (`ted samp2.asm`). Press `Ctrl+G`, type `49` and press `Enter` to find the instruction that loads the greeting address:

```asm
START:
  ld de,HELLO
  call SAY
```

From column 1 press `Right` four times and type `x` so the line reads `ldx de,HELLO`. The first two spaces count as columns. `ldx` is not a Z80 instruction.

Press `F9` (`Fn+9` on the matrix keyboard). Because `SAMP2.ASM` is not yet stored as the session's root file in `TED.SES`, the status row prompts `Build: SAMP2.ASM`. Press `Enter` to confirm `SAMP2.ASM` as the root.

The root is the file TAS starts with. Tecos function 47 lets one program start another. Here’s how TED uses it to get you back to the mistake.

1. TED saves `SAMP2.ASM` and writes `TED.SES` plus a placeholder `TED.ERR`.
2. TED chains `C:TAS SAMP2.ASM!C:TED`.
3. `TAS` prints `SAMP2.ASM:49:3: unknown instruction or directive` and writes the diagnostic to `TED.ERR`.
4. TED starts again, reads `TED.ERR` and reopens `SAMP2.ASM` with the cursor on the `l` of `ldx`. The LCD shows only the start of the message. TED records the result in `TED.SES` and normally removes `TED.ERR`.

If the error had occurred inside an included file such as `DIGTONE.INC`, TED would have opened `DIGTONE.INC` at the failing column instead, while still keeping `SAMP2.ASM` as the root file to build when you press `F9` again.

## Repairing, building and running with F5

Press `Right` three times, then `Backspace`. Check that the line reads `ld de,HELLO` again.

`F5` (`Fn+5`) saves the source, builds the root and runs the program only if the build succeeds. A failed build returns to the error even if an older program is on the card.

Press `F5`. Because `SAMP2.ASM` is now the remembered root file, TED builds immediately without prompting. Watch for these three lines as the output scrolls past. The dimensions describe the active console.

<!-- Tecos 42b5396d, starter 134, 20 × 4 LCD and matrix. Follow chapters 1–3 through F5. Console excerpt after A:WORK>SAMP2. -->

```text
Hello from WORK.
Screen: 20 by 4
Back to the prompt.
```

The program also writes `Hello from SAMPLE` to the LCD during the run. Further console output scrolls it away. At `Press a key`, press `Space` when the run finishes to return straight to `SAMP2.ASM` in TED.

Quit TED with `F10` or `Ctrl+Q`, check `dir` on `A:WORK` and run `samp2` directly from the prompt:

```text
dir
samp2
```

`dir` lists `SAMP2.ASM`, `SAMP2.COM`, `SAMP2.TBG` and `TED.SES`, with `TED.ERR` removed by the clean build. Running `samp2` from the prompt prints the same `Hello from WORK.` greeting, showing that the program on disk produces the same output as `F5`.

## Selection, indenting and replace

Reopen `SAMP2.ASM` to practise block edits and replacement.

Hold `Shift` with any arrow key, `Ctrl+Left`, `Ctrl+Right`, `Ctrl+Up` or `Ctrl+Down` to extend a selection. On the four-line LCD the selected characters look the same as the rest of the text. Keep track of where you started and watch the cursor as you move. `Ctrl+A` selects the whole document. A plain move key or `Esc` clears the selection without changing text, while typing, `Enter`, `Backspace` or `Delete` replaces it.

With one or more lines selected, press `Tab` to indent every selected line by two spaces and `Shift+Tab` to outdent them by two spaces. Without a selection, `Tab` inserts two spaces at the cursor and `Shift+Tab` outdents the current line.

To replace text safely, find it first with `Ctrl+F` so the cursor sits at an exact match of the current search query. Then press `Ctrl+R`. The status row prompts `Replace: `. Type the replacement text and press `Enter`. TED replaces just that match and shows `Replaced` on the status row. If no query is active, `Ctrl+R` reports `No search`. If the cursor is not on a match, it reports `Not found`.

## Copy, cut and paste

TED shares a plain-text clipboard file named `CLIP.TXT` on the SYSTEM volume (`C:`).

- Select text with `Shift` and a move key, then press `Ctrl+C` to copy it to `CLIP.TXT` and clear the selection.
- Press `Ctrl+X` to write the selection to `CLIP.TXT` and then remove it from the buffer. TED deletes the selected text only after `CLIP.TXT` is written and closed cleanly, so a write failure rings the bell and leaves your text intact.
- Move to the destination and press `Ctrl+V` to insert `CLIP.TXT` at the cursor. If a selection is active, `Ctrl+V` replaces it.

## Limits and failed-save recovery

TED's piece table holds files up to 65,535 bytes because offsets are 16-bit. Opening a larger file stops at the prompt with `EDIT error 04`. The piece table holds 400 pieces and TED stores the text you type in a separate area of RAM. If either fills up during a long editing session, the status row shows `Full`. Press `Ctrl+S` to save, collapse the pieces back into one file piece and free the space for new text.

TED writes the complete draft to `NAME.$$$` and closes it. Once TED can reopen that file for reading, it renames the original to `NAME.BAK` and the new file to `NAME.EXT`.

If a save fails, TED keeps your draft in RAM and attempts to restore the original. The status code is hexadecimal. `Save failed 16` means the target is read-only. Use `Ctrl+Shift+S` with a different writable name on the same volume. `Save failed 15` means TED couldn’t restore the original name. Keep your draft open and check `NAME.BAK` before reusing the original name.

For the complete tables of keys, status messages, limits and error codes, see [Chapter 4](04-reference.md).
