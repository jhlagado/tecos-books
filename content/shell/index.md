---
title: A small Z80 program
parent: Shell
nav_exclude: true
folio: 8
---

# 8. A small Z80 program

<a id="_8-a-z80-program-of-your-own"></a>

A program saved in a file with the extension `.COM` runs as a Tecos command. The example in this chapter is a command called `hi` that prints the letters `HI` and returns to the shell.

## The source file

Start at `A:WORK>`. Type `dir hi.*` to check that the name is free. If files called HI already exist, use a different name throughout.

At the prompt, type `ted hi.asm` and enter the following lines. Type two spaces before `ORG`. TED repeats the indentation on the next line each time `Enter` is pressed.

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

The Basic Disk Operating System (BDOS) carries out jobs for programs, such as displaying a character. Each job has a number. Job 2 displays the character in register E. The number goes in register C and `call 5` calls BDOS.

The next three instructions do the same for I. The last instruction, `ret`, returns control to the shell.

## Assembling and running HI

The text in `HI.ASM` is the **source** of the program. The TAS assembler translates the instructions into bytes the Z80 can execute. The first line, `ORG $0100`, tells TAS where Tecos will load the program in memory. The dollar sign means the address is in hexadecimal.

```text
tas hi
dir hi.*
```

The listing includes `HI.COM` alongside `HI.ASM`. TAS also writes `HI.TBG` for the debugger. If TAS reports an error, open `ted hi.asm`, correct the line and assemble again.

At the prompt type `hi` and press `Enter`. The program prints `HI` and the prompt returns.

Open `ted hi.asm` again. In the fifth line change the letter I between the quotes to O. Save with `Ctrl+S` and quit with `Ctrl+Q`. Run `hi` again. The output is still `HI` because the shell runs `HI.COM`, which was built from the earlier source. Type `tas hi` to build a new copy, then run `hi` once more. This time it prints `HO`.

The [assembly language book](../ted/index.md) covers LIVE, which runs a program one instruction at a time.
