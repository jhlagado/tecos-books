---
title: LIVE
has_children: true
nav_exclude: true
---

# Using LIVE

How many times will a loop run if you change its starting count halfway through? In LIVE you can pause a Z80 program and change an instruction in the Editor. When you return to the Debugger, the counter is still in memory. You can then compare the rest of that run with a fresh start.

LIVE stands for **LIVE Interactive Visual Environment**. You write assembly language on the four-line LCD of the TEC-1G. The Editor assembles each line as you go. In the Debugger you can follow the same lines by name, examine the bytes they produce and step through the program. The console stays free for your program’s output.

## A first project on starter 128

Open [Workbench](https://workbench.tec-os.org/). Choose **Cards** and
**New starter card**. At the A:WORK prompt type `live mark`. Press
`Enter` to create the project. The Debugger opens at address 0100
with a single instruction, `RET`, which returns to Tecos.

1. Press `E` to edit. Press `Ctrl+Enter` to insert a line above `RET`.
2. Type `NOP` and press the up arrow. Confirm **End run?** with `Enter`.
   You’ve added an instruction that does nothing. The return instruction
   has moved down one byte.
3. Press the down arrow to select `NOP` and `Esc` to return to the
   Debugger. Press `Ctrl+S` and wait for **Project saved**.
4. Press `F5` to run. After **Program ended**, press `F10` and confirm
   with `Enter`. On the matrix keyboard use `Fn+5` and `Fn+0`.
5. Type `live mark` again. Look for `NOP` at 0100 and `RET` at 0101.
   Keep `MARK.COM` and `MARK.TBG` together when copying your project.

*Checked in emulation on starter 128, Tecos cfadebec.*

## Earlier LIVE lessons

The chapters below use the December test edition with `.ENV` projects.
Their keys and file names differ from starter 128. Use the exercise
above for the current Workbench.


![The first session, from entering the program to returning to the Editor.](/images/live/session.svg)

## Chapters

1. [A greeting for Mark](01-greeting.md)
2. [The Editor](02-editor.md)
3. [Your first stop](03-first-stop.md)
4. [Breakpoints and the loop counter](04-breakpoints.md)
5. [A change during a run](05-changes.md)
6. [Giving the count a name](06-constants.md)
7. [Keys, limits and fault finding](07-reference.md)
