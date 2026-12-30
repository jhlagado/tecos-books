---
title: A change during a run
parent: LIVE
nav_order: 5
nav_group: Editing and debugging with LIVE
---

# 5. A change during a run

Let GREET store three in `LEFT` before you change the first instruction to load two. Count the greetings when you resume the run, then compare that with a run from the beginning.

## The count in memory

Use the saved greeting from [Chapter 4](breakpoints-and-the-loop-counter.md). At
`A:WORK>` type `live greet` and press Enter. Press `Fn+8` twice.
The arrow stops at `0105h` beside `LD A,(LEFT)`. The first two
instructions have put `03` in `LEFT`. Nothing has printed yet.

Press `E`. LIVE asks `Keep RAM data?` because the byte at `LEFT`
has changed since you opened the project. Press Enter to keep
the count at three.

## A patch to the stopped program

Press Up three times. You’ll pass the label `AGAIN:` and the
instruction that stored the count. At `0100~LD A,03` press Enter,
press Backspace once, type `2` and press Down.

<!-- live:patch | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/changes.mjs | patch-ld-a-02 -->
```text
 0100 LD A,02
 0102~LD (LEFT),A
 0105 AGAIN:
Patched. Esc
```

The new instruction fits in the same two bytes. LIVE has changed
the second byte at `0101h`. The count at `011Ah` still holds `03`.

Press Esc to return to the Debugger. Press `Ctrl+S` and wait for
`Project saved`. Check that the arrow is still at `0105h`.

![Resuming at 0105h prints three greetings. Restarting at 0100h prints two.](/images/live/resume.svg)

## Resume and restart

Press `Fn+5`. You’ll see three greetings. Execution continued at
`AGAIN`, so the loop used the count you kept.

At `Program ended` press `Ctrl+Fn+5` and confirm `Enter restarts RAM`
with Enter. The arrow returns to `0100h`. Press `Fn+5` again. This
time `LD A,02` runs and the program prints two greetings.

## The final value of LEFT

Both runs ended with zero in `LEFT`. The copy you saved halfway
through still has three there. Press `E` and accept `Keep RAM data?`
with Enter. Press `Ctrl+F`, type `LEFT` and press Enter. Press Down
from the label and check for `011A~DB 00`.

Press `Ctrl+S` to save the program and its names together. Press
`Fn+0` and Enter to quit. At `A:WORK>` type `greet` and press Enter.
You’ll see two greetings. Keep `GREET.COM` and `GREET.TBG` for
[Giving the count a name](giving-the-count-a-name.md).

<!-- Checked in emulation on starter 163 with the matrix keyboard, 20 × 4 LCD and 40-column VDP. -->
