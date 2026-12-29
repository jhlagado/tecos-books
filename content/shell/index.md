---
title: Shell
has_children: true
nav_exclude: true
---

# At the Tecos prompt

The shell prints the prompt `A:WORK>` and reads the commands you type. Some commands, such as `dir`, run inside the shell. Others start a program from the card.

Before you copy a file, check which volume is on each drive. The [first lesson](../using/01-where-will-the-next-edit-go.md) explains how to read the drive letter and volume name in the prompt.

## The machine for these lessons

Use a separate practice card for these lessons. You’ll delete files and compare directory listings, so start with empty WORK and STORE volumes. Keep this card for the whole section. The screens are from the emulated TEC-1G with its 20 × 4 LCD and matrix keyboard. On a wider display `dir` prints `bytes` in place of `B` and puts the free space and volume on one row.

Two habits from the LCD help throughout:

- A blinking block in the bottom-right corner means that a listing is waiting. `Space` continues and `Esc` stops.
- A long command wraps onto a second row and is still one command.

The lessons build a supplied assembly program with `TAS` because running it shows at once which copy of a file you have. You don't need to know Z80 assembly to follow them.

## Chapters

1. [A name at the prompt](01-a-name-at-the-prompt.md)
2. [Two copies, then one new name](02-two-copies-then-one-new-name.md)
3. [Removing the right files](03-removing-the-right-files.md)
4. [Chains, scripts and recovery](04-chains-scripts-and-recovery.md)
5. [Commands, keys and messages](05-reference.md)
