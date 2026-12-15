---
title: LIVE
has_children: true
nav_exclude: true
---

# Using LIVE

How many times will a loop run if you change its starting count halfway through? In LIVE you can pause a Z80 program and change an instruction in the Editor. When you return to the Debugger, the counter is still in memory. You can then compare the rest of that run with a fresh start.

LIVE stands for **LIVE Interactive Visual Environment**. You write assembly language on the four-line LCD of the TEC-1G. The Editor assembles each line as you go. In the Debugger you can follow the same lines by name, examine the bytes they produce and step through the program. The console stays free for your program’s output.

If your card has `HELLO.COM` and `HELLO.TBG` and the Debugger uses **S** to save, follow [The two-file edition](08-two-files.md). Chapters 1 to 7 describe the earlier card that opens `HELLO.ENV`.

## The Workbench test card

Open the [LIVE test edition of Workbench](https://workbench.tec-os.org/live/). Its card library is separate from the regular Workbench library.

If you’ve already used the example project, open **Cards**. Select **New starter card**. Keep this new card throughout the book. Before clearing browser storage, export your card.

Click the LCD to give the keyboard to Workbench. Keep the LCD and the larger video display in view. The Tecos prompt appears on the video display. Choose **LIVE keys** for keyboard help.

This book uses computer function keys. On the TEC-1G matrix keyboard hold `Fn` and press the digit, for example `Fn+2` for `F2` and `Fn+0` for `F10`. The words `Edit` and `Debug` on the LCD identify the Editor and the Debugger. In the Debugger, pressing `L` opens Labels. In the Editor, the same key types a letter. Press `F2` to switch at the selection. The [key reference](07-reference.md) puts the two sets of controls side by side.

![The first session, from entering the program to returning to the Editor.](/images/live/session.svg)

## Chapters

1. [A greeting for Mark](01-greeting.md)
2. [The Editor](02-editor.md)
3. [Your first stop](03-first-stop.md)
4. [Breakpoints and the loop counter](04-breakpoints.md)
5. [A change during a run](05-changes.md)
6. [Giving the count a name](06-constants.md)
7. [Keys, limits and fault finding](07-reference.md)
8. [The two-file edition](08-two-files.md)
