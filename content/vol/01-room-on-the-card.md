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

Even an empty `WORK` takes up 2 MiB on the card. You can put files in that space. For a new volume you need a single stretch of unused space outside all the volumes. Run `vol` to see the size of each volume. The list doesn’t show where each volume starts on the card.

The starter image is 31 MiB. Its 12 volumes fill the image from the 1 MiB mark to the end, and the first MiB is reserved for the card layout. On an image at that exact length, try `vol /n notes`. You’ll see `Card is too small` before any confirmation question. Run `vol` again and check that NOTES is absent.

In [the next lesson](02-two-project-volumes.md) you’ll make a practice card with space for two more volumes.

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
