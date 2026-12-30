---
title: Tecos BASIC
has_children: true
nav_exclude: true
---

# Tecos BASIC

Tecos BASIC shares much of the language of classic Microsoft BASIC. You can use familiar numbered lines, `FOR` and `NEXT`, `GOSUB` and `RETURN`. Line numbers are optional. In [Caverns](basic-language-reference.md#caverns) you can follow a move by looking for names such as `Move` and `ShowRoom`. For an older listing, try [classic import on a copy](basic-language-reference.md#classic-listings) and check its graphics, file operations and machine addresses against the [language reference](basic-language-reference.md).

Tecos BASIC is an editor and interpreter in one program, `BASIC.COM` on `C:SYSTEM`. You type a program, press `Fn+5` to run it (small programs run straight from memory) and save it to the storage card when it is worth keeping. When a finished program needs to run on its own at the prompt, [BASC](../basc/index.md) compiles the same `.BAS` file into a `.COM` program.

This book is for anyone who can run commands at the Tecos prompt and switch between volumes. If drives and volumes are new to you, start with [Using Tecos](../using/index.md).

## The machine for these chapters

Start with a fresh Tecos starter card at `A:WORK>`. The chapters build on one another, and each expects the files the last one left on `WORK` and `STORE`.

The steps are written for the TEC-1G's 20 × 4 LCD and matrix keyboard, with the Matrix switch on. The same commands and keys work on the GLCD and the VDP, where wider displays show more of your listing and leave room for keyboard shortcuts along the top row.

Commands appear in lower case. Tecos accepts upper and lower case alike and lists file names in upper case. Press `Enter` at the end of each command.

## Keys on the matrix keyboard

- **Ctrl with a letter.** `Ctrl+S` means hold `Ctrl` and press `S`.
- **Ctrl and Shift with a letter.** `Ctrl+Shift+S` opens Save As.
- **Ctrl with an arrow.** `Ctrl+Left` and `Ctrl+Right` jump to the start and end of a line. `Ctrl+Up` and `Ctrl+Down` move a page at a time.
- **Fn with a digit.** Hold `Fn` and press the digit shown. For example, `Fn+5` runs your program.

The matrix keyboard has no forward `Delete` key. To remove the character under the cursor, press `Right` and then `Backspace`.

<a id="chapters"></a>

## Editing and running programs

1. [Running and saving a first program](running-and-saving-a-first-program.md)
2. [Saving versions and recovering from errors](saving-versions-and-recovering-from-errors.md)
3. [Decisions and loops](loops.md) on starter 185 or later
4. [Programs on the BASIC volume](programs-on-the-basic-volume.md)

## Compiling a program with BASC

When you run a listing with `Fn+5`, you can go straight back to the editor and change it. To run the program from the Tecos prompt, [build a command with BASC](../basc/index.md). The command keeps the version you built until you compile again.

1. [Compiling a listing into a command](../basc/compiling-a-listing-into-a-command.md)
2. [Compiler errors and run-time errors](../basc/compiler-errors-and-run-time-errors.md)

## Reference

- [Keys, prompts and errors](keys-prompts-and-errors.md)
- [BASIC language reference](basic-language-reference.md)
- [Compiler commands and error messages](../basc/commands-and-error-messages.md)
