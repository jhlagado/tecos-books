---
title: A greeting for Mark
parent: LIVE
nav_order: 1
nav_group: First session
---

# 1. A greeting for Mark

You’re going to print a greeting three times. Keeping a count in memory gives you a way to check how far the program has progressed each time you stop it.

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

<!-- live:empty | Tecos 8d95ebe0, starter 133, Books a5df8a9 | node studies/p11-books/evidence/greet-133/replay.mjs | insert-above-ret -->
```text
 0100~
 0100 RET
 0101

```

## The first instruction

Type `LD A,100` and press Enter. We’re trying to load a number into
`A`, an eight-bit register. LIVE reads numbers in hexadecimal. The
largest number that fits in a byte is `FF`, so `100` is one too many.

<!-- live:range | Tecos 8d95ebe0, starter 133, Books a5df8a9 | node studies/p11-books/evidence/greet-133/replay.mjs | error-out-of-range -->
```text
 0100~LD A,100
 0100 RET
 0101
Error out of range
```

The rejected line is still there. Press Backspace three times, type
`03` and press Enter. This time LIVE asks `End run?`. Inserting the
instruction will move `RET` and change the meaning of the address
where the Debugger stopped. Press Enter to accept the change.
`RET` moves to `0102h` and a blank line opens above it.

## The listing

You’ve entered the first line. Type from `LD (LEFT),A` through
`JR AGAIN`, pressing Enter after each line. **Stop before `DONE: RET`.**
You’ll use the return instruction already in the project. Type each
label and its instruction together, even though LIVE displays them
on separate rows. You can omit leading spaces.

```asm
  LD A,03
  LD (LEFT),A
AGAIN: LD A,(LEFT)
  OR A
  JR Z,DONE
  LD DE,MSG
  LD C,09
  CALL 0005
  LD HL,LEFT
  DEC (HL)
  JR AGAIN
DONE: RET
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
4. Press Enter on the blank line at `012Ah` to finish inserting.
   Press Esc to return to the Debugger, then `Ctrl+S` to save.

<!-- live:saved | Tecos 8d95ebe0, starter 133, Books a5df8a9 | node studies/p11-books/evidence/greet-133/replay.mjs | ctrl-s-saved -->
```text
→0100>LD A,03      .
 0102 LD (LEFT),A  .
AGAIN:             .
Project saved
```

## How the count works

`LEFT` names a single byte, defined by `DB 00`. In `LD (LEFT),A` the brackets mean the byte at that address. The first two instructions put three there. At `AGAIN` the program reads the count back into `A`. The instruction `OR A` tests for zero without changing the value. If the count is zero, `JR Z,DONE` jumps to `RET` and the program ends.

For a non-zero count the program goes on to print the message. `DE` holds its address and `C` selects function `09` of BDOS, the part of Tecos that provides console and file operations. `CALL 0005` calls BDOS. After the call, `LD HL,LEFT` puts the address of the count in `HL`. The instruction `DEC (HL)` subtracts one from the byte there. `JR AGAIN` takes you back to the test.

`DB` stands for *define byte*. The quoted line supplies the characters of the greeting, including the comma and space. The last line adds a carriage return, a line feed and the dollar sign (`24h`) where function `09` stops printing. Keep the numeric bytes on their own line. Only the characters between the quotation marks go into memory. You supply the terminator yourself.

## The first run

Press `P` to select the instruction at the program counter, then `F5`
once. You should see three lines of `Hello, Mark!` on the video display.
The LCD shows what you can do next.

<!-- live:ended | Tecos 8d95ebe0, starter 133, Books a5df8a9 | node studies/p11-books/evidence/greet-133/replay.mjs | run-f5 -->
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
[Your first stop](03-first-stop.md) opens the saved project and
follows the count through its first trip round the loop.

_Checked in emulation on starter 133 with the matrix keyboard, 20 × 4 LCD and 40-column VDP._
