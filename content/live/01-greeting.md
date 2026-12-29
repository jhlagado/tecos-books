---
title: A greeting for Mark
parent: LIVE
nav_order: 1
nav_group: First session
---

# 1. A greeting for Mark

You’ll put a name in the greeting and print it three times.

Use one byte of memory to count how many greetings are left to print. Start at three and subtract one after each greeting. When the count reaches zero the program stops.

## A new project

Use a fresh starter card in [Workbench](https://workbench.tec-os.org/)
with the 40-column video display and the matrix keyboard. Keep the
four-line LCD in view. LIVE uses it for editing and debugging. The
greeting will appear on the video display.

At `A:WORK>` type `live greet` and press Enter. At `Create project?`
press Enter again. If the project opens without that question, you’ve
already got a project called GREET. Keep that card and start on a
fresh one.

The Debugger opens at `0100h` with one instruction, `RET`. It returns
control to the caller. We’ll keep it as the last instruction and put
the rest of the program above it.

Press `E` to edit, then `Ctrl+Enter` to insert a line above `RET`.
The arrow beside `0100` marks the line you’re typing. In the Editor
screens here, `~` represents that LCD character.

<!-- live:empty | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | insert-above-ret -->
```text
 0100~
 0100 RET
 0101

```

## The first instruction

Try a number too large for `A`, an eight-bit register in the Z80. Type `LD A,100` and press Enter. LIVE reads `100` as hexadecimal, which is 256 in decimal. A byte holds at most `FF` in hexadecimal, or 255.

<!-- live:range | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | error-out-of-range -->
```text
 0100~LD A,100
 0100 RET
 0101
Error out of range
```

The rejected line is still there. Press Backspace three times, type
`03` and press Enter. This time LIVE asks `End run?`. Even before you run the first instruction, the Debugger has a program ready to start at `0100h`. Your new instruction will take the place of `RET` at that address. Press Enter to accept the change.
`RET` moves to `0102h` and a blank line opens above it.

## The listing

You’ve entered the first line. The listing uses lower-case instructions
as in TAS. LIVE accepts either case. Inside quotes, type the letters
as you want them printed.

Type from `ld (LEFT),a` through `jr AGAIN`, pressing Enter after each
line. **Stop before `DONE: ret`.**
You’ll use the return instruction already in the project. Type each
label and its instruction together, even though LIVE displays them
on separate rows. You can omit leading spaces.

```asm
  ld a,03
  ld (LEFT),a
AGAIN: ld a,(LEFT)
  or a
  jr z,DONE
  ld de,MSG
  ld c,09
  call 0005
  ld hl,LEFT
  dec (hl)
  jr AGAIN
DONE: ret
LEFT: DB 00
MSG: DB "Hello, Mark!"
  DB 0D,0A,24
```

1. Press Enter on the blank line at `0119h`. LIVE selects `RET`.
2. Press Enter to edit it. Press Left three times to put the cursor
   before the R. Type `DONE:` followed by a space, then press Enter.
   You should see `DONE:` and `RET` at the same address.
3. Type the last three lines, starting with `LEFT: DB 00`. Press Enter
   after each one. The message extends past the right edge of the LCD.
   Include the exclamation mark and closing quotation mark.
   You can replace `Mark` in `"Hello, Mark!"` with another four-letter
   name such as `Jane`. The blank line after the data will still be at `012Ah`.
4. Press Enter on the blank line at `012Ah` to finish inserting.
   Press Esc to return to the Debugger, then `Ctrl+S` to save.

<!-- live:saved | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | ctrl-s-saved -->
```text
→0100>LD A,03      .
 0102 LD (LEFT),A  .
AGAIN:             .
Project saved
```

## The greeting loop

`LEFT` names a single byte, defined by `DB 00`. In `LD (LEFT),A` the brackets mean the byte at that address. The first two instructions put three there. At `AGAIN` the program reads the count back into `A`. The instruction `OR A` tests for zero without changing the value. If the count is zero, `JR Z,DONE` jumps to `RET` and the program ends.

For a non-zero count the program goes on to print the message. `DE` holds its address and `C` selects function `09` of BDOS, the part of Tecos that provides console and file operations. `CALL 0005` calls BDOS. After the call, `LD HL,LEFT` puts the address of the count in `HL`. The instruction `DEC (HL)` subtracts one from the byte there. `JR AGAIN` takes you back to the test.

`DB` stands for *define byte*. The quoted line supplies the characters of the greeting, including the comma and space. The last line adds a carriage return, a line feed and the dollar sign (`24h`) where function `09` stops printing. Keep the numeric bytes on their own line. Only the characters between the quotation marks go into memory. You supply the terminator yourself.

## The first run

The program counter holds the address of the next instruction to run. If you select another line, `F5` runs until it reaches that line. Press `P` to select the program counter’s own line. Now `F5` runs until a breakpoint or the end of the program.

Press `F5` once. You should see three lines of `Hello, Mark!` on the video display, or the same greeting with the name you chose.
The LCD shows what you can do next.

<!-- live:ended | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | run-f5 -->
```text
Program ended
Ctrl+F5 restart
F10 Quit LIVE
E Edit
```

Press `Ctrl+F5`. At `Enter restarts RAM` press Enter. You’re back at
`0100h`, ready to start again. Press `F10` and confirm with Enter to
return to Tecos.

Type `dir`. Keep `GREET.COM` and `GREET.TBG` together. The first holds
the program and the second lets LIVE show you the names you used.
In [The Editor](02-editor.md) you’ll find the count by name and
follow the instructions that use it.

<!-- Jane example replayed on emulated starter 164, 29 December 2026. Screens checked in emulation on starter 163 with the matrix keyboard, 20 × 4 LCD and 40-column VDP. -->
