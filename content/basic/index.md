---
title: Tecos BASIC
has_children: true
nav_exclude: true
---

# Tecos BASIC

Tecos BASIC shares much of the language of classic Microsoft BASIC. You can use familiar numbered lines, `FOR` and `NEXT`, `GOSUB` and `RETURN`. Line numbers are optional. In [Caverns](04-language.md#caverns) you can follow a move by looking for names such as `Move` and `ShowRoom`. For an older listing, try [classic import on a copy](04-language.md#classic-listings) and check its graphics, file operations and machine addresses against the [language reference](04-language.md).

Tecos BASIC is an editor and interpreter in one program, `BASIC.COM` on `C:SYSTEM`. You type a program, press `F5` to run it (small programs run straight from memory) and save it to the storage card when it is worth keeping. When a finished program needs to run on its own at the prompt, [BASC](../basc/index.md) compiles the same `.BAS` file into a `.COM` program.

This book is for anyone who can run commands at the Tecos prompt and switch between volumes. If drives and volumes are new to you, start with [Using Tecos](../using/index.md).

## The machine for these lessons

Start with a fresh Tecos starter card at `A:WORK>`. The lessons build on one another, and each expects the files the last one left on `WORK` and `STORE`.

The steps are written for the TEC-1G's 20 × 4 LCD and matrix keyboard, with the Matrix switch on. The same commands and keys work on the GLCD and the VDP, where wider displays show more of your listing and print `F1 Help`, `F5 Run` and `F9 Build` along the top row as space allows.

Commands appear in lower case. Tecos accepts upper and lower case alike and lists file names in upper case. Press `Enter` at the end of each command.

## Keys on the matrix keyboard

- **Ctrl with a letter.** `Ctrl+S` means hold `Ctrl` and press `S`.
- **Ctrl and Shift with a letter.** `Ctrl+Shift+S` opens Save As.
- **Ctrl with an arrow.** `Ctrl+Left` and `Ctrl+Right` jump to the start and end of a line. `Ctrl+Up` and `Ctrl+Down` move a page at a time.
- **Fn with a digit.** The matrix keyboard has no row of function keys. Hold `Fn` and press `1` for `F1`, `5` for `F5`, `9` for `F9` and `0` for `F10`.

The matrix keyboard has no forward `Delete` key. To remove the character under the cursor, press `Right` and then `Backspace`.

<a id="chapters"></a>

## Editing and running programs

1. [Running and saving a first program](01-what-survives-a-run.md)
2. [Saving versions and recovering from errors](02-how-do-i-recover-my-work.md)
3. [Decisions and loops](loops.md) on starter 185 or later
4. [Programs on the BASIC volume](05-examples.md)

## Compiling a program with BASC

When you run a listing with `F5`, you can go straight back to the editor and change it. To run the program from the Tecos prompt, [build a command with BASC](../basc/index.md). The command keeps the version you built until you compile again.

1. [Compiling a listing into a command](../basc/01-which-version-did-i-build.md)
2. [Compiler errors and run-time errors](../basc/02-why-did-f5-work.md)

## Reference

- [Keys, prompts and errors](03-reference.md)
- [BASIC language reference](04-language.md)
- [Compiler commands and error messages](../basc/03-reference.md)
