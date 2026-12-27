---
title: LIVE
has_children: true
nav_exclude: true
---

# Using LIVE

How many times will a loop run if you change its starting count halfway through? In LIVE you can pause a Z80 program and change an instruction in the Editor. When you return to the Debugger, the counter is still in memory. You can then compare the rest of that run with a fresh start.

LIVE stands for **LIVE Interactive Visual Environment**. You write assembly language on the four-line LCD of the TEC-1G. The Editor assembles each line as you go. In the Debugger you can follow the same lines by name, examine the bytes they produce and step through the program. The console stays free for your program’s output.

## A first project on starter 133

Start with [A greeting for Mark](01-greeting.md). Save the project
and go straight to [Your first stop](03-first-stop.md). You’ll reopen
the project, print one greeting and check the count before the program
subtracts one.

Chapters 2 and 4 to 7 describe an earlier edition with `.ENV` projects.
Their keys and file names differ from those on starter 133.

## Chapters

1. [A greeting for Mark](01-greeting.md)
2. [The Editor](02-editor.md)
3. [Your first stop](03-first-stop.md)
4. [Breakpoints and the loop counter](04-breakpoints.md)
5. [A change during a run](05-changes.md)
6. [Giving the count a name](06-constants.md)
7. [Keys, limits and fault finding](07-reference.md)
