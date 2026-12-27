---
title: Commander
has_children: true
nav_exclude: true
---

# Working in Commander

Commander shows the files on two drives and lets you view, edit, copy, move, rename and delete them with single keys. It also runs programs and shell commands, then brings you back to the same files.

This manual is for someone who can start a program from the Tecos prompt and knows that `A:`, `B:` and `C:` are drives with volumes on them. If that is new, begin with [Using Tecos](../using/index.md).

Over three chapters you take a supplied assembly program from the `ASM` volume, copy it to `STORE`, change it, build it and run it. You then clear away the spare files and check the result from the prompt. You don't need to know Z80 assembly.

## The machine for these lessons

Begin with a fresh Tecos starter card at `A:WORK>`. The chapters follow one another, and each expects the files the last one left.

The lessons use the TEC-1G's 20 × 4 LCD and matrix keyboard. The same keys work on the GLCD and the VDP, which show more files at once. Commander needs one of these displays. On a serial terminal use [the shell](../shell/index.md).

This first-publication draft describes Commander on starter 128. Its lessons have not yet been replayed end to end on the release candidate, so screens are described in prose rather than printed as captures. Recorded screen figures will follow once the candidate replay is complete.

## The keys

The matrix keyboard has no row of function keys. Hold `Fn` and press a digit: `Fn+5` is `F5` and `Fn+0` is `F10`. This manual gives the `F` names, which are the names Commander's own Help uses.

`Ctrl+F5` means hold `Ctrl` and `Fn` together, then press `5`.

## Chapters

1. [Which pane owns the next action?](01-which-pane-owns-the-next-action.md)
2. [One file in two places](02-one-file-in-two-places.md)
3. [A safe way back](03-a-safe-way-back.md)
4. [Keys, messages and recovery](04-reference.md)
