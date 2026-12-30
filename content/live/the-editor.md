---
title: The Editor
parent: LIVE
nav_order: 2
nav_group: First session
---

# 2. The Editor

Find the byte called `LEFT` and trace the instructions that use it. Open the project you saved in
[A greeting for Mark](a-greeting-for-mark.md). Type `live greet` at `A:WORK>`
and press Enter. When the Debugger opens, press `E` for the Editor.

## A name and its uses

Press `Ctrl+F` and type `LEFT`. LIVE searches again after each letter, so wait for it to appear in Find before typing the next. Press Enter. The `~` marks the selected
line, `LEFT:`. Press Down once to select the byte it names.

<!-- live:address | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/editor.mjs | find-left-data -->
```text
 0119 DONE:
 0119 RET
 011A LEFT:
 011A~DB 00
```

Both rows have the address `011Ah`. The label gives the address a
name. `DB 00` reserves one byte there and gives it an initial value
of zero.

Press `Ctrl+F`, then Down. The search wraps to `LD (LEFT),A`, where
the program stores the count. Repeat the two keys to visit `LD A,(LEFT)`
and again for `LD HL,LEFT`. Find skips `DEC (HL)` because the name `LEFT` never appears in that instruction. The previous instruction put its address in `HL`, so `DEC (HL)` can subtract one from the count. Press `Ctrl+F`,
then Up to return to `LD A,(LEFT)`.

Try `Ctrl+F`, `0106`, Enter. You land at `0105h` because the byte at
`0106h` belongs to that instruction. Press `Fn+2` to hide the addresses
and give the source 19 columns. Press `Fn+2` again to bring them back.

Find `MSG` and press Down to reach the greeting. Press Right to see
the end of the string and Left to return. Move down to `DB 0D,0A,24`.
Press `Fn+3` to read the same bytes in decimal as `DB 13,10,36`.
Press `Fn+3` again to return to hexadecimal.

## A missing letter

`JR Z,DONE` refers to a name defined further down the listing. Try
leaving off the last letter and see what happens when you save.

1. Press `Ctrl+F`, type `0109` and press Enter. Press Enter again to edit `JR Z,DONE`.
2. Press Backspace once, then Up. At `End run? Enter/Esc` press Enter. This ends the current run and accepts `JR Z,DON`.
3. Press `Ctrl+S`. LIVE can’t save the program because there’s no definition of `DON`. **Press N to keep your edits.** At `Enter drops edits`, Enter would discard them.

<!-- live:undefined | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/editor.mjs | keep-edits-n -->
```text
 0109~JR Z,DON
 010B LD DE,MSG
 010E LD C,09
Error undefined name
```

Press Enter to edit the faulty line, type `E` and press Up. You’re
back on `OR A` with `JR Z,DONE` below it.

## Changing the listing

Press `Ctrl+Enter` to start a line above `OR A`. Type `D` and press
Tab. The first completion is `DAA`. Backspace restores the `D` you
typed. Press Esc to cancel the draft.

Press `Shift+Down`. An asterisk marks each selected row. `Ctrl+C`
copies the selection, `Ctrl+X` cuts it and `Ctrl+V` pastes above the
current line. For this exercise press Esc to clear the marks and
leave the program intact.

Press Esc again to return to the Debugger. Press `Ctrl+S` and wait
for `Project saved`. Press `P` to find the program counter at `0100h`,
then `Fn+0` and Enter to quit. Keep both `GREET.COM` and `GREET.TBG`
for [Your first stop](your-first-stop.md).

<!-- Checked in emulation on starter 163 with the matrix keyboard, 20 × 4 LCD and 40-column VDP. -->
