---
title: The starter card
parent: Using Tecos
nav_order: 4
folio: 4
---

# 4. The starter card

The first time you type `dir` on a fresh starter card, Tecos reports `0 files`. The part of the card you’re looking at is empty so you can use it for your own work. The card also holds the Tecos programs and a collection of examples. We’ll find one of those examples and read it on the display you chose.

## Disks and volumes

On a computer running CP/M 2.2, you might have kept your programs on one floppy disk and your letters on another. Each disk had a **directory**, a list of the files on that disk. On a PC you can organise files into folders and put one folder inside another. CP/M 2.2 had just one directory per disk. To start a separate collection of files, you could put another disk in the drive.

An SD card can hold far more than a floppy disk. Tecos divides the space on the card into named areas called **volumes**. Each volume works like a separate disk. It has its own directory and a fixed amount of space for files. The starter card uses two sizes, 2 MiB and 8 MiB. One MiB is 1,048,576 bytes.

You can use a volume much as you’d use a folder for a project. You can even keep a file called `NOTES.TXT` on one volume and a different `NOTES.TXT` on another. Each volume has just one level. You can’t create a folder inside it.

## Three drives

The **drive** was the part of the computer you put the floppy disk into. You could take a disk out of drive B and put another one in. The drive was still B, but you’d see a different list of files.

Tecos gives you three **virtual drives**, called `A:`, `B:` and `C:`. You choose a volume for a drive by typing a command. This is called **mounting** the volume. The SD card stays in the machine.

The starter card has twelve volumes. These three are mounted when you first switch on.

| Drive | Volume | Contents |
| --- | --- | --- |
| `A:` | WORK | Space for your own files |
| `B:` | STORE | Space for copies or a second project |
| `C:` | SYSTEM | The shell, editors and other programs |

Drive C always holds SYSTEM so that you can reach your tools at any time. You can mount any two of the other eleven volumes on A and B. Each volume can be on only one drive at a time.

## The prompt

When you first switched on, you saw this greeting on the four-line LCD.

```text
Tecos 0.1
For help, type HELP.
47062 bytes free
A:WORK>
```

The last line is the **prompt**. It reads the same on all three displays. `A:` tells you which drive you’re using. This is the **current drive**. `WORK` is the name of the volume on that drive. The `>` means the shell is ready for a command.

Type `dir` and press `Enter`. You can leave out the drive letter because `dir` lists the files on the current drive. At `A:WORK>` you’ll see the directory of WORK.

<a id="an-empty-work-area"></a>

![The WORK prompt before and after DIR on the four-line LCD.](/images/sessions/work-dir.svg)

The line `0 files, 0 B` tells you that WORK contains no files. The free space below it is room for files on WORK. The figure you saw at startup was the space in memory for running a program.

## Changing the current drive

Type `b:` and press `Enter`. The prompt changes to `B:STORE>`. Now `dir` lists the files on STORE. Both WORK and STORE are empty on a fresh card, so the easiest way to tell them apart is to read the prompt.

Type `c:` to switch to SYSTEM. At `C:SYSTEM>`, type `dir`. You’ll see the files supplied with Tecos. Press `Esc` when the listing pauses, then type `a:` to return to `A:WORK>`.

You’ve used all three drives. Each still holds the same volume.

## The other volumes

Type `cd` on its own to see every volume on the card. Look at the first four rows. WORK, STORE and SYSTEM each have a drive letter beside them. ASM has a size but no drive letter. Its files are on the card, ready for you to mount ASM on A or B.

On a 40-column video display you can see the whole list at once.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board both 'con vdp 40' con cd 'dir /w c:*.com' -->
```text
WORK        A: 2 MiB
STORE       B: 2 MiB
SYSTEM      C: 8 MiB
ASM         2 MiB
BASIC       2 MiB
CMDR-SRC    2 MiB
TED-SRC     2 MiB
TAS-SRC     2 MiB
BASIC-SRC   2 MiB
UTIL-SRC    2 MiB
LIVE-SRC    2 MiB
TECOS-SRC   2 MiB
```

On the graphics LCD the list takes two screens. On the four-line LCD it takes three. Press any key at each pause to see the next screen.

![Three screens from the CD command on the four-line LCD.](/images/sessions/using-cd.svg)

These are the nine other volumes on the starter card. The names ending in `-SRC` identify volumes that hold the source files used to build Tecos and its programs.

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

## The assembly examples

The ASM volume contains a short program called `SAMPLE.ASM`. To read it, leave WORK on A and put ASM on B.

At `A:WORK>`, type `cd b:` to check which volume is on B. Then type `cd b:asm` to change it. Here’s the exchange, including the prompts.

```text
A:WORK>cd b:
B:STORE 2 MiB
A:WORK>cd b:asm
B:ASM
A:WORK>
```

The letters `CD` stand for *change directory*. On Tecos you change the directory you see on a drive by mounting another volume there. In `cd b:asm`, the `b:` names the drive and `asm` names the volume. The prompt still says `A:WORK>` because A is still your current drive.

You can now refer to a file on ASM by putting `b:` before its name. Type this command to list the files on B that end in `.ASM`. The star stands for any name before the dot. The `/w` option lists filenames only.

```text
dir /w b:*.asm
```

Look for `SAMPLE.ASM`. The `type` command displays a text file on the screen. Enter `type b:sample.asm` to read the program. The first line begins `; A first program for Tecos.` If the listing pauses, press `Esc`.

If you’re going to work with several files on ASM, it’s easier to make B the current drive. Type `b:`. At `B:ASM>`, enter `type sample.asm`. You’ll see the same file again. If it pauses, press `Esc`. At the prompt, type `a:`.

Type `cd b:store` to put STORE back on B. The file `SAMPLE.ASM` is still on ASM. If you ask for `B:SAMPLE.ASM` now, Tecos will look on STORE.

You can also change the volume on the current drive. For example, at `A:WORK>` the command `cd asm` would put ASM on A and change the prompt to `A:ASM>`. If you try this, type `cd work` afterwards to put WORK back on A.

| Command | Effect |
| --- | --- |
| `b:` | Make B the current drive |
| `cd b:` | Show which volume is on B |
| `cd b:asm` | Mount ASM on B |
| `cd asm` | Mount ASM on the current drive |

If Tecos says `ASM is on B:` when you try to mount ASM on A, type `b:` to use it there. To move it to A, first put another volume on B.

## Space on a volume

With WORK on A and STORE on B, type `vol asm`. On a fresh starter card you’ll see these figures.

```text
ASM         2M none
Files 19 used 168K
Free 1864K
```

Here `none` means that ASM has no drive letter. All 19 files are still there. You can check the space on any volume this way because `VOL` looks up the volume by name.

Use `cd` for a quick list of volumes and their drive letters. Use `vol` for a fuller account of the space on the card. [Managing volumes](../vol/index.md) covers creating, renaming and removing volumes.

## The tools on SYSTEM

Tecos programs such as the editor have filenames ending in `.COM`. At `A:WORK>`, type `dir /w c:*.com` to list the filenames of the programs on SYSTEM. On the graphics LCD all thirteen filenames fit on one screen.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board glcd 'con glcd' con cd '@key  ' 'dir /w c:*.com' -->
```text
BASC.COM BASIC.COM
CMDR.COM HELP.COM
HEX.COM LIVEX.COM
SHELL.COM TAS.COM
TED.COM UNZIP.COM
VOL.COM XFER.COM
ZIP.COM
```

On the 40-column display you’ll see four filenames across. On the four-line LCD press a key at the pause to finish the list. Look for `TED.COM`, the text editor.

The shell carries out commands such as `dir` and `type` itself. To start TED, it needs to find the program file. When you type `ted` at `A:WORK>`, the shell looks for `TED.COM` on WORK first. If it can’t find it there, it looks on SYSTEM.

That’s why C always holds SYSTEM. You can keep a project on A and a backup on B, and still run TED without copying it to either volume. To run the copy on SYSTEM explicitly, type `c:ted`.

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

<a id="commander"></a>

Before you go on, check that `cd a:` shows WORK and `cd b:` shows STORE. If the prompt says `B:STORE>`, type `a:`.
