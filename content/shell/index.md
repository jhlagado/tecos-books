---
title: Shell
has_children: true
nav_exclude: true
---

# At the Tecos prompt

The shell is the program that prints `A:WORK>` and carries out what you type there. It lists files, puts volumes on drives, copies, moves and deletes, and starts every other program.

This manual is for someone who can start a program and wants to know, before pressing `Enter`, which file a command will touch. If the prompt itself is new to you, begin with [Using Tecos](../using/index.md).

## The machine for these lessons

Begin with a fresh starter card at `A:WORK>`. The chapters follow one another, and each expects the files the last one left. The screens are from the emulated TEC-1G with its 20 × 4 LCD and matrix keyboard. On a wider display `dir` prints `bytes` in place of `B` and puts the free space and volume on one row.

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
