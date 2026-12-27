---
title: Room on the card
parent: VOL
nav_order: 1
nav_group: On the machine
---

# 1. Room on the card

At `A:WORK>`, type `vol` and press `Enter`. Find WORK on `A:`, STORE on `B:` and SYSTEM on `C:`. A line with `none` names a volume that is on the card and currently has no drive. Press `Space` to continue when the list pauses or `Esc` to return to the prompt.

Try `vol asm`. You can see how many files ASM holds and how much room it has without mounting it. Then compare `dir` and `vol work`. Both concern the files inside WORK. A fresh WORK has 2,032 KiB free for files, with the rest of its 2 MiB reserved for the directory.

## Space for a new volume

Creating a volume takes a contiguous stretch of space outside the existing volumes. Bare `vol` lists the volumes and their sizes. To check space for another volume, you also need the layout and the size of the backing card or image.

The starter image is 31 MiB in revisions 131, 132 and 133. Its 12 volumes fill the image from the 1 MiB mark to the end, and the first MiB is reserved for the card layout. On an image at that exact length, try `vol /n notes`. You’ll see `Card is too small` before any confirmation question. Run `vol` again and check that NOTES is absent.

In [the next lesson](02-two-project-volumes.md) you’ll make a larger practice card for Workbench.

_Checked against starter 131 on the emulated TEC-1G, 27 December 2026._
