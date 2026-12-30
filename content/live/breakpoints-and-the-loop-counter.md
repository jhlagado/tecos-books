---
title: Breakpoints and the loop counter
parent: LIVE
nav_order: 4
nav_group: Editing and debugging with LIVE
---

# 4. Breakpoints and the loop counter

A breakpoint stops the program just before it runs the instruction you marked. Set one at `AGAIN` and count the stops as the program prints three greetings.

At `A:WORK>`, type `live greet` and press Enter. Check that the arrow is at `0100h`. Set the breakpoint before you run the program.

<!-- Tecos 9657e636, starter 164, 40-column VDP and LCD matrix. Reopen the saved GREET pair from Chapter 1, N, Space, C, P, F5. First stop at 0105h. -->

## A stop by name

Press `N` for Names. Select `AGAIN` at `0105h` and
press Space. The dot beside the address marks the breakpoint.

<!-- live:breakpoint | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/editor.mjs | bp-set-0105 -->
```text
•0105>AGAIN        .
 0119 DONE         .
 011A LEFT         .
BP SET 0105
```

Press `C` for Code, then `P` to select the program counter. Press `Fn+5`.
The arrow stops at `LD A,(LEFT)`. The program has stored the count
but hasn’t printed a greeting yet.

## The byte at LEFT

Press `N`, then `Ctrl+F`. Type `LE`, waiting for each letter to appear.
Press Enter to select `LEFT` and Enter again to follow it into Memory.
On the row starting at `0118h`, the third byte is `03`. That’s the
count at `011Ah`.

<!-- live:memory | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/editor.mjs | left-memory-03 -->
```text
 0118 EC C9>03 48  .
 011C 65 6C 6C 6F  .
 0120 2C 20 4D 61  .
 0124 72 6B 21 0D  .
```

Press `C` to see `DB 03` under `LEFT:` in Code. Esc takes you back to
Memory. Press `C`, then `P` to return to the stopped instruction.

Press `Fn+5` again. This time press Enter on `LD A,(LEFT)` to go
straight to the count. Read the byte after `>` and press Esc to
return. Repeat until the count reaches zero.

| Stop at AGAIN | LEFT | Greetings printed |
| --- | --- | --- |
| First | 03 | 0 |
| Second | 02 | 1 |
| Third | 01 | 2 |
| Fourth | 00 | 3 |

On the fourth visit, step with `Fn+8` three times. `LD A,(LEFT)` loads
zero, `OR A` sets the zero flag and `JR Z,DONE` takes you to `RET`
at `0119h`. The first three visits each led to a greeting. The fourth tested the zero left after the last greeting.

## A single stop

Restart with `Ctrl+Fn+5` and Enter. Press `Fn+5` to reach `AGAIN`.
Press Space once and check for `BP REMOVED 0105`. The program
counter stays at `0105h`.

Press Down twice to select `JR Z,DONE` at `0109h`. Press `Fn+5`.
Execution stops at the selected instruction just this once.
Press `P`, then `Fn+5` to finish all three greetings.

Press `Fn+0`. Changing the breakpoint has marked the project as
changed. If you’ve only followed this exercise, press `N` at `Save?`
to leave the saved greeting as it was.

## Interrupting a running program

Hold `Ctrl+Esc` to stop at the next BDOS call through `0005h`.
Finish any line of input already in progress first. Press `K` for
Stack to inspect the return address. For a loop that never calls
BDOS, set a breakpoint inside the loop before you run it.

<!-- The breakpoint exercise was checked in emulation on starter 163 with
the matrix keyboard, 20 × 4 LCD and 40-column VDP. -->
