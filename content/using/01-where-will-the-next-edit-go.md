---
title: The starter card
parent: Using Tecos
nav_order: 1
nav_group: First session
---

# 1. The starter card

Tecos runs the programs on your TEC-1G and looks after the files on its SD card. The starter card comes with an editor, a file manager, games and programming tools. It also has room for your own work.

The card is divided into twelve areas called **volumes**. Each has a name. You start on an empty volume called WORK. To find the programs that came with the machine, you’ll need to look at the other volumes.

## The prompt

Start the TEC-1G with a [new starter card](index.md#the-machine-for-these-lessons). The program that reads your commands is called the **shell**. On a machine with just the four-line LCD you’ll see this greeting.

```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>
```

The amount of free memory depends on the display and other devices in use. The last line is the **prompt**. Read `A:WORK>` as “drive A holds the volume called WORK”. The shell uses this drive unless you specify another one. Type `dir` and press `Enter`. Leave out the prompt.

<a id="an-empty-work-area"></a>

![The WORK prompt before and after DIR on the four-line LCD.](/images/sessions/work-dir.svg)

A **directory** lists the files on a volume. The line `0 files, 0 B` tells you that WORK contains no files. The free space below it is room for files on WORK. The figure you saw at startup was the space in memory for running a program.

## Three drives

You can use three volumes at once, one on each drive. Giving a volume a drive letter is called **mounting** it.

| Drive at startup | Volume | Contents |
| --- | --- | --- |
| `A:` | WORK | Space for your own files |
| `B:` | STORE | A second empty volume for copies or another project |
| `C:` | SYSTEM | The shell, editors and other programs |

Type `b:`. The prompt changes to `B:STORE>`. Type `a:` to return to WORK. You’ve changed the current drive twice. Each drive still holds the same volume.

## The other volumes

Type `cd` on its own. On the LCD, press `Space` at each pause until the prompt returns.

![Three screens from the CD command on the four-line LCD.](/images/sessions/using-cd.svg)

The letters beside WORK, STORE and SYSTEM show which drives hold them. The size beside each name is the capacity of that volume. One MiB is 1,048,576 bytes.

On the four-line LCD, `BASIC-SRC` scrolls off the top as the prompt returns. You can check it separately with `vol basic-src`. Here are all nine volumes you can put on A or B in place of WORK or STORE.

| Volume | Contents |
| --- | --- |
| ASM | Z80 assembly examples, including `SAMPLE.ASM` and the ready-to-run `HELLO.COM` |
| BASIC | BASIC programs and the room descriptions for Caverns |
| CMDR-SRC | Source for Commander, the file manager |
| TED-SRC | Source for TED, the text editor |
| TAS-SRC | Source for TAS, the Z80 assembler |
| BASIC-SRC | Source for the BASIC editor, interpreter and compiler |
| UTIL-SRC | Source for the utilities |
| LIVE-SRC | Source for the LIVE assembly and debugging tools |
| TECOS-SRC | Source for the operating system |

Try `vol asm`. You can see the file count and free space on ASM even though it has no drive letter. Type `vol` to see the whole card. Use [VOL](../vol/index.md) when you need to create, rename or remove a volume.

## A visit to BASIC

Leave WORK on A and put BASIC on B. Type these commands one at a time.

```text
cd b:basic
dir b:*.bas
```

The first command replaces STORE on drive B. Everything on STORE stays on the card. The second lists files on B whose names end in `.BAS`. The star stands for any name. The prompt still reads `A:WORK>`.

Look for `6 files` at the end of the listing. Here are the six programs in alphabetical order.

| File | Program |
| --- | --- |
| `BOUNCE.BAS` | Steer a ship to catch falling balls |
| `CAVERNS.BAS` | Explore a cave by typing commands |
| `HELLO.BAS` | Print a greeting |
| `LIFE.BAS` | Watch successive generations in Conway’s Game of Life |
| `SEAM.BAS` | Dig for gems before your air runs out |
| `TIMES.BAS` | Print a multiplication table |

Try `type b:hello.bas` to read the short listing. The [BASIC book](../basic/index.md) explains how to run and change these programs. If you have fewer files, check the volume with `cd b:`. An older saved card keeps its original examples. You can make a new starter card in Workbench and keep both.

Now try `cd b:asm` and `dir b:*.asm`. When you’ve looked through the assembly examples, type `cd b:store` to put STORE back on B.

## The tools on SYSTEM

Drive C always holds SYSTEM. Type `dir /w c:*.com` to see the program names without their sizes. A file ending in `.COM` contains a program you can run by typing its name. For example, `ted` starts `TED.COM`.

The shell handles commands such as `dir` and `type` itself. For other names it looks for a program on the current drive and then on C. That’s how you can start TED from an empty WORK volume.

You’re already running `SHELL.COM`. Here are the main tools you can start from its prompt.

| Command | Use |
| --- | --- |
| `help` | Look up a command or a key |
| `vol` | Inspect the volumes and manage space on the card |
| `cmdr` | Browse files and copy them between two panels |
| `ted` | Write and edit text |
| `hex` | Inspect the bytes in a file |
| `basic` | Edit and run a BASIC program |
| `basc` | Compile a BASIC program into a `.COM` file |
| `tas` | Assemble Z80 source into machine code |
| `livex` | Recover an assembly listing from a saved LIVE project |

Type `dir c:` for the full directory. You’ll also see files that the programs use. For example, `CMDR.EXT` lists the programs Commander opens for different file types. The commands in its menu are in `CMDR.MNU`.

Enter `type c:startup.cmd` to see the commands the shell runs when Tecos starts. The `.SVC` files provide services such as support for the video display. Type `services` to list the services in memory. On a machine with just the character LCD you may go straight back to the prompt.

<a id="commander"></a>

You can also run `cmdr` to choose files from a list. In [Chapter 3](panels.md) you’ll use Commander to copy a file. First you’ll need a file of your own.

## Help at the prompt

Type `help cd` to open the topic on volumes. Read it with the arrow keys and press `Esc` to return to the prompt. If you’ve forgotten the name of a command, type `help` alone. Select a topic with the arrows and press `Enter`. Press `Esc` to return to the list and `Esc` again to leave.

## Exercise

List the BASIC examples on B, then return B to STORE. Use `cd` to check that you have WORK, STORE and SYSTEM on A, B and C. If the prompt says `B:STORE>`, type `a:`. You’re ready to [make a file on WORK](files.md).
