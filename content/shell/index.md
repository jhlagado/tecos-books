---
title: A Z80 program of your own
parent: Shell
nav_exclude: true
folio: 8
---

# 8. A Z80 program of your own

You can add a command to Tecos by saving a program in a file with the extension `.COM`. You’ll make a command called `hi` that prints the letters `HI` and returns to the shell.

## The source file

Start at `A:WORK>`. Type `dir hi.*` to check that the name is free. If you already have files called HI, use a different name throughout.

Back at the shell, type `ted hi.asm` and enter the following lines. Type two spaces before `ORG`. TED keeps the same indentation when you press `Enter`, so you can type the next instruction straight away.

```z80
  ORG $0100
  ld e,'H'
  ld c,2
  call 5
  ld e,'I'
  ld c,2
  call 5
  ret
```

Press `Ctrl+S` to save the file and `Ctrl+Q` to return to the shell.

## Printing a character

The Z80 has small storage locations called registers. The first `ld` instruction puts the character H in register E. The next puts the number 2 in register C.

A program can ask the Basic Disk Operating System (BDOS) to do jobs such as displaying a character. Each job has a number. Put 2 in C and the character in E, then use `call 5` to ask BDOS to display it.

The next three instructions do the same for I. The last instruction, `ret`, returns control to the shell.

## Assembling and running HI

The text you saved is the **source** of the program. The TAS assembler translates the instructions into bytes the Z80 can execute. The first line, `ORG $0100`, tells TAS where Tecos will load the program in memory. The dollar sign means the address is in hexadecimal.

```text
tas hi
dir hi.*
```

Look for `HI.COM` alongside `HI.ASM`. TAS also writes `HI.TBG` for the debugger. If TAS reports an error, open `ted hi.asm`, correct the line and assemble again.

At the prompt type `hi` and press `Enter`. You should see `HI` followed by the prompt.

Open `ted hi.asm` again. In the fifth line change the letter I between the quotes to O. Save with `Ctrl+S` and quit with `Ctrl+Q`. Run `hi` again. You’ll still see `HI` because the shell runs `HI.COM`. Type `tas hi` to build a new copy, then run `hi` once more. This time it prints `HO`.

In the [assembly language book](../ted/index.md) you can follow a program one instruction at a time with LIVE.
