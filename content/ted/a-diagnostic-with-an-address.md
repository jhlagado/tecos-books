---
title: A diagnostic with an address
parent: TED
nav_order: 3
nav_group: Editing
---

# 3. A diagnostic with an address

Press `Fn+9` to build a program or `Fn+5` to build and run it. Both keys save your edits first. If the assembler finds an error, TED opens the file at the mistake. You’ll try this with a single extra letter.

## Introducing one error and building with Fn+9 {#introducing-one-error-and-building-with-f9}

Open `SAMP2.ASM` on `A:WORK` if it is not already open (`ted samp2.asm`). Press `Ctrl+G`, type `49` and press `Enter` to find the instruction that loads the greeting address:

```asm
START:
  ld de,HELLO
  call SAY
```

From column 1 press `Right` four times and type `x` so the line reads `ldx de,HELLO`. The first two spaces count as columns. `ldx` is not a Z80 instruction.

Press `Fn+9`. For this first build the status row asks `Build: SAMP2.ASM`. Press `Enter` to confirm `SAMP2.ASM` as the root.

The root is the file TAS starts with. Watch for `SAMP2.ASM:49:3: unknown instruction or directive`. The numbers mean line 49, column 3. Wait for TED to reopen the file. The cursor should be on the `l` of `ldx`.

If the error had occurred inside an included file such as `DIGTONE.INC`, TED would have opened `DIGTONE.INC` at the failing column. `Fn+9` still builds `SAMP2.ASM`.

## Repairing, building and running with Fn+5 {#repairing-building-and-running-with-f5}

Press `Right` three times, then `Backspace`. Check that the line reads `ld de,HELLO` again.

`Fn+5` saves the source, builds the root and runs the program only if the build succeeds. A failed build returns to the error even if an older program is on the card.

Press `Fn+5`. Because `SAMP2.ASM` is now the remembered root file, TED builds immediately without prompting. Watch for these three lines as the output scrolls past. The dimensions describe the active console.

<!-- Tecos 42b5396d, starter 134, 20 × 4 LCD and matrix. Follow chapters 1–3 through F5. Console excerpt after A:WORK>SAMP2. -->

```text
Hello from WORK.
Screen: 20 by 4
Back to the prompt.
```

The program also writes `Hello from SAMPLE` to the LCD during the run. Further console output scrolls it away. At `Press a key`, press `Space` when the run finishes to return straight to `SAMP2.ASM` in TED.

<!-- Tecos 9657e636, starter 164, LCD matrix. Follow Chapters 1–3 through the F5 repair, Space, Ctrl+Q, dir, Space. -->

Quit TED with `Fn+0` or `Ctrl+Q`. At `A:WORK>` type `dir`. Look for the two files you copied in Chapter 1, `SAMPLE.ASM` and `DIGTONE.INC`, along with `TED.SES` and `SAMP2.ASM`. Use `Down` to reach the end of the list. The build added `SAMP2.TBG` and `SAMP2.COM`, bringing the total to `6 files, 12544 B`. The clean build removed `TED.ERR`.

Press `Esc` to close the list and type `samp2` at the prompt. You should see the same `Hello from WORK.` greeting you saw with `Fn+5`.

## Selection, indenting and replace

Type `ted newname.asm` at `A:WORK>` to start an empty draft. You’ll discard it after the exercise. The copy step replaces whatever is on the clipboard.

Type `red blue`. Press `Ctrl+Left` to return to column 1. Hold `Shift` and press `Right` three times to select `red`. On the LCD the letters look the same. Check for `C4` on the status row.

## Copy, cut and paste

Press `Ctrl+C` to copy the selection. Press `Ctrl+Right` to go to the end, then `Space` and `Ctrl+V`. The line should read `red blue red`. To move text instead of copying it, use `Ctrl+X` to cut the selection before you paste.

Press `Ctrl+F`, type `blue` and press `Enter`. The search starts at the end of the line and wraps to the beginning. With the cursor on `blue`, press `Ctrl+R`, type `green` and press `Enter`. Look for `Replaced` and `red green red`.

Press `Ctrl+Left`, then `Tab`. The line moves two spaces to the right. Press `Shift+Tab` to bring it back. To indent several lines together, select them first.

Press `Ctrl+Q` and answer `N` to discard the draft. The clipboard copy of `red` stays in `C:CLIP.TXT`.

## Limits and failed-save recovery

TED can open files up to 65,535 bytes. Opening a larger file stops at the prompt with `EDIT error 04`. TED keeps up to 400 pieces of text in a list and stores new text in a separate area of memory. If either fills up, the status row shows `Full`. Press `Ctrl+S` to save the text as one piece and make room for more edits.

TED writes the complete draft to `NAME.$$$` and closes it. Once TED can reopen that file for reading, it renames the original to `NAME.BAK` and the new file to `NAME.EXT`.

If a save fails, TED keeps your draft in RAM and attempts to restore the original. The status code is hexadecimal. `Save failed 16` means the target is read-only. Use `Ctrl+Shift+S` with a different writable name on the same volume. `Save failed 15` means TED couldn’t restore the original name. Keep your draft open and check `NAME.BAK` before reusing the original name.

For the complete tables of keys, status messages, limits and error codes, see [Chapter 4](keys-limits-and-error-codes.md).

[Assembling with TAS](../tas/index.md) follows a change in the source through to the bytes in the program file.
