---
title: A greeting for Mark
parent: LIVE
nav_order: 1
nav_group: First session
---

# 1. A greeting for Mark

You’re going to print a greeting three times. Keeping a count in memory gives you a way to check how far the program has progressed each time you stop it.

## An empty project

This lesson uses the earlier LIVE test card with `GREET.ENV`. For the
current card use [A first project on starter 128](index.md#a-first-project-on-starter-128).
On the earlier card type this command and press `Enter`.


```text
live greet.env
```

The card already contains `GREET.ENV`, the file that sets the opening screen for the `GREET` project. On the first visit you’ll see `ORG 0100` above an empty line in the Editor. That’s the starting address of the program. Leave it where it is.

<!-- live:empty | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 ORG 0100
>


```

If you see instructions, you’ve opened an existing project. Save and leave with `Ctrl+Q` in the Editor or quit with `Q` then `Y` in the Debugger. Keep that card and start the exercise on a fresh one.

## The first instruction

Press `Enter` at the empty line. Type `LD A,100` and press `Enter` again. You should see `Error out of range`. The instruction loads a number into `A`, an eight-bit register in the Z80. Numbers here are hexadecimal. The largest number that will fit in a byte is `FF`, so `100` is one too many.

<!-- live:range | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
>LD A,100


Error out of range
```

The rejected line stays on the LCD with the cursor ready for a correction. Rub out the three digits with `Backspace`, type `03` and press `Enter`. You’ve now entered the first line of the program.

## The listing

Continue with the **second** line. Press `Enter` after each line to accept it and start another. Keep the label and instruction together where they appear together here. The Editor displays the label on a separate row. You can omit the leading spaces.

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

Press `Enter` on the empty new line to finish typing. Press `Ctrl+S` to save the project on the card. Look for `Saved. Errors 0`. If you have errors, [Chapter 2](02-editor.md) explains how to find the line that needs attention.

<!-- live:saved | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
Saved. Errors 0
 DB "Hello, Mark!"
 DB 0D,0A,24
>
```

`LEFT` names a single byte, defined by `DB 00`. In `LD (LEFT),A` the brackets mean the byte at that address. The first two instructions put three there. At `AGAIN` the program reads the count back into `A`. The instruction `OR A` tests for zero without changing the value. If the count is zero, `JR Z,DONE` jumps to `RET` and the program ends.

For a non-zero count the program goes on to print the message. `DE` holds its address and `C` selects function `09` of BDOS, the part of Tecos that provides console and file operations. `CALL 0005` calls BDOS. After the call, `LD HL,LEFT` puts the address of the count in `HL`. The instruction `DEC (HL)` subtracts one from the byte there. `JR AGAIN` takes you back to the test.

`DB` stands for *define byte*. The quoted line supplies the characters of the greeting, including the comma and space. The last line adds a carriage return, a line feed and the dollar sign (`24h`) where function `09` stops printing. Keep the numeric bytes on their own line. Only the characters between the quotation marks go into memory. You supply the terminator yourself.

## The first run

Press `F5` in the Editor. The Debugger stops before the first instruction at `0100h`. Press `F5` again without moving the selection. You should see three lines of `Hello, Mark!` on the video display.

When the LCD shows `Program ended`, press `F2` to return to the Editor. The count has reached zero, the same value you saved on the `LEFT` line. Leave the project open for the next chapter.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
