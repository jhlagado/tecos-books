---
title: BASIC
has_children: true
nav_exclude: true
---

# BASIC on the TEC-1G

BASIC on Tecos is an editor and interpreter in one program, `BASIC.COM` on `C:SYSTEM`. You type a numbered listing, press `F5` to run it straight from memory, edit it again and save it to the storage card when it is worth keeping. When a finished program needs to run on its own at the prompt, [BASC](../basc/index.md) compiles the same `.BAS` file into a `.COM` program.

This book is for someone who can run commands at the Tecos prompt and switch between volumes, perhaps coming from MON 3. If drives and volumes are new, start with [Using Tecos](../using/index.md).

These opening lessons cover Part I of the book. You enter a short triangle program, run it before saving, change one number to test a prediction, save it to `WORK`, keep a second copy on `STORE`, recover from an error and an endless prompt, and reopen both files after switching the machine off. Further chapters on reading `TIMES.BAS`, data files, memory and the VDP are planned next.

## The machine for these lessons

Start with a fresh Tecos starter card (starter 128) at `A:WORK>`. The lessons build on one another, and each expects the files the last one left on `WORK` and `STORE`.

The steps are written for the TEC-1G's 20 × 4 LCD and matrix keyboard, with the Matrix switch on. The same commands and keys work on the GLCD and the VDP, where wider displays show more lines of your listing and print key hints along the top row.

Commands are shown in lower case. Tecos accepts upper and lower case alike and lists file names in upper case. Press `Enter` at the end of each command.

I’ve checked these lessons on the emulated TEC-1G with starter 128, the four-line LCD and the matrix keyboard.

## Keys on the matrix keyboard

- **Ctrl with a letter.** `Ctrl+S` means hold `Ctrl` and press `S`.
- **Ctrl and Shift with a letter.** `Ctrl+Shift+S` opens Save As.
- **Ctrl with an arrow.** `Ctrl+Left` and `Ctrl+Right` jump to the start and end of a line. `Ctrl+Up` and `Ctrl+Down` move a page at a time.
- **Fn with a digit.** The matrix keyboard has no row of function keys. Hold `Fn` and press `1` for `F1`, `5` for `F5`, `9` for `F9` and `0` for `F10`.

The matrix keyboard has no forward `Delete` key. To remove the character under the cursor, press `Right` and then `Backspace`.

## Chapters

1. [What survives a run?](01-what-survives-a-run.md)
2. [How do I recover my work?](02-how-do-i-recover-my-work.md)
3. [Keys, prompts and errors](03-reference.md)
