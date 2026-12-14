---
title: A change during a run
parent: LIVE
nav_order: 5
nav_group: Using LIVE
---

# 5. A change during a run

You’ve stopped at `AGAIN` with three in `LEFT` and the breakpoint removed. Change the first instruction to load two and see whether you still get three greetings.

## The choice about RAM

Press `F2`. The program has changed `LEFT` from the saved value `00` to `03`. When you see `Keep RAM data? Y/N`, press `Y` to take the current value into the Editor. The selection should be on `LD A,(LEFT)` under `AGAIN`.

You can keep changes to literal data on `DB` and `DW` lines. The next save includes those values. Press `N` to reload from disk and give up the stop. Press `Q` to quit without saving the changed data.

For changes to code or lines containing references, your choices are reload or quit. For example, changing the address encoded in `LD DE,MSG` could leave the bytes pointing somewhere other than `MSG`.

## A patch to the stopped program

Press `Up` twice to reach `LD A,03`. Press `Enter`, `Backspace`, `2` and `Up`. The new instruction is `LD A,02`. Both versions occupy two bytes and the following store still starts at `0102h`.

<!-- live:patch | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 ORG 0100
>LD A,02
 LD (LEFT),A
Patched. Ctrl+S F6
```

Press `Ctrl+S`. You’ve saved the new instruction and the current count of three. When `F6 resume` appears, press `F6`. The Debugger should be back at `0105h`, waiting to run. The instruction you changed is five bytes behind the program counter.

Press `F5`. You’ll still see **three** greetings. The program took its count from `LEFT` and went round the loop without ever executing the changed instruction.

Now press `F10`, `Y` and `F5`. This time execution begins with the changed instruction. You’ll see **two** greetings.

![The saved instruction changes the next run. The stopped loop still has three greetings left.](/images/live/resume.svg)

## Changes that end a run

You can replace an instruction with another of the same encoded length and keep its label unchanged. Check the effect on registers and the stack before continuing. A `PUSH` in place of a `POP` would fit, but it would move the stack pointer in the opposite direction.

If you insert a line or change data, you’ll see `End run? Y/N`. Press `N` or `Esc` to abandon the proposed change. Pressing `Y` ends the run even if the edit later fails. After you finish editing, `F5` in the Editor starts afresh at `0100h`.

## A saved project and a runnable copy

After the two greetings, press `F2`. The counter has returned to zero. Choose `Y` to keep that zero and press `Ctrl+S`. Find `LEFT` with `Ctrl+F` and check that the line reads `DB 00`.

Press `F9` in the Editor. Look for `Exported`. You’ve written `GREET.COM`, a copy of the assembled program you can run from the Tecos prompt. Further changes to the project need another export to update that copy.

Press `Ctrl+Q` to save and leave. At the prompt, type `greet` and press `Enter`. Check for two greetings and the return of the prompt.

## The next visit

Type `live greet.env` and press `Enter`. This time you have a runnable project, so the Debugger opens at `0100h`. Check for `LD A,02`. Press `F2` to see that instruction in the Editor. Find `MSG` to check the spelling and punctuation of the saved text.

The project holds the lines and names you need for editing. Keep its files together on the card. To take the whole project away, save and quit with `Ctrl+Q`, wait for Workbench to finish saving and export the card. When you import it into the LIVE edition, open `live greet.env` again.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
