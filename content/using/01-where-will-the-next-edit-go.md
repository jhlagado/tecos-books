---
title: The starter card
parent: Using Tecos
nav_order: 4
folio: 4
---

# 4. The starter card

A fresh starter SD card contains dozens of programs and examples, yet the first `dir` command at `A:WORK>` reports `0 files`. The listing covers just one part of the card, an empty area called WORK.

## Disks and volumes

On a CP/M 2.2 computer, one floppy disk might hold programs and another a collection of letters. Each disk had a single **directory**, a list of the files on that disk. There were no folders within folders. Changing disks brought a different set of files into use.

An SD card can hold far more than a floppy disk. Tecos divides the space on the card into named areas called **volumes**. Each volume works like a separate disk. It has its own directory and a fixed amount of space for files. The starter card uses two sizes, 2 MiB and 8 MiB. One MiB is 1,048,576 bytes.

A volume can serve much the same purpose as a project folder. Two volumes can each hold a different file called `NOTES.TXT`. Like a CP/M disk, a volume has just one directory, with no subdirectories.

## Three drives

A floppy disk **drive** reads and writes the disk inserted in it. Replacing the disk in drive B changes the list of files available on B. The drive letter stays the same.

Tecos has three **virtual drives**, `A:`, `B:` and `C:`. Assigning a volume to a drive is called **mounting** the volume. A command takes the place of changing a floppy disk. The SD card stays in the machine.

The starter card contains twelve volumes. Three are mounted at startup.

| Drive | Volume | Contents |
| --- | --- | --- |
| `A:` | WORK | Space for new files |
| `B:` | STORE | Space for copies or a second project |
| `C:` | SYSTEM | The shell, editors and other programs |

Drive C always holds SYSTEM so the system programs remain available. Drives A and B can each hold any of the other eleven volumes. A volume can be mounted on only one drive at a time.

## The prompt

With the Matrix switch on, the startup greeting on the four-line LCD looks like this.

```text
Tecos 0.1
For help, type HELP.
47062 bytes free
A:WORK>
```

The last line is the **prompt**. The drive that the shell uses when a command omits the drive letter is called the **current drive**. In `A:WORK>`, the current drive is A and its volume is WORK. The `>` means the shell is ready for a command.

At this prompt, `dir` lists the files on WORK.

<a id="an-empty-work-area"></a>

![The WORK prompt before and after DIR on the four-line LCD.](/images/sessions/work-dir.svg)

The line `0 files, 0 B` confirms that WORK is empty. The free space below it is the space available for files on WORK. The startup figure of 47,062 bytes measures the memory available to run a program.

## Changing the current drive

Type `b:` and press `Enter`. The prompt changes to `B:STORE>`. Now `dir` lists the files on STORE. Both WORK and STORE are empty on a fresh card, so the easiest way to tell them apart is to read the prompt.

Type `c:` to switch to SYSTEM. At `C:SYSTEM>`, `dir` lists the files supplied with Tecos. Press `Esc` when the listing pauses, then type `a:` to return to `A:WORK>`.

Changing the current drive leaves all three volumes in place.

## The other volumes

The command `cd` on its own lists every volume on the card. WORK, STORE and SYSTEM each have a drive letter beside them. ASM has a size but no drive letter. Its files become accessible as soon as ASM is mounted on A or B.

The whole list fits on a 40-column video display.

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

The letters `CD` stand for *change directory*. In Tecos the command changes the directory available on a drive by mounting another volume. In `cd b:asm`, `b:` names the drive and `asm` names the volume. The prompt remains `A:WORK>` because A is still the current drive.

The prefix `b:` now refers to files on ASM. The following command lists the filenames on B that end in `.ASM`. The star stands for any name before the dot. The `/w` option omits file sizes.

```text
dir /w b:*.asm
```

Look for `SAMPLE.ASM`. The `type` command displays a text file on the screen. Enter `type b:sample.asm` to read the program. The first line begins `; A first program for Tecos.` If the listing pauses, press `Esc`.

Making B the current drive saves repeating the drive letter in each command. Type `b:`. At `B:ASM>`, `type sample.asm` displays the same file. If the listing pauses, press `Esc`. At the prompt, type `a:`.

Type `cd b:store` to put STORE back on B. The name `B:SAMPLE.ASM` now refers to a file on STORE. The original file remains on ASM.

Without a drive letter, `cd` mounts the named volume on the current drive. For example, at `A:WORK>` the command `cd asm` puts ASM on A and changes the prompt to `A:ASM>`. The command `cd work` restores the original arrangement.

| Command | Effect |
| --- | --- |
| `b:` | Make B the current drive |
| `cd b:` | Show which volume is on B |
| `cd b:asm` | Mount ASM on B |
| `cd asm` | Mount ASM on the current drive |

The message `ASM is on B:` means ASM must be released from B before it can be mounted on A. Either type `b:` to use it there or mount another volume on B first.

## Space on a volume

With WORK on A and STORE on B, `vol asm` reports these figures for a fresh starter card.

```text
ASM         2M none
Files 19 used 168K
Free 1864K
```

Here `none` means that ASM has no drive letter. All 19 files are still there. The `vol` command can report the space on any volume by name, even when the volume is unmounted.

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

A 40-column display fits four of these filenames across. On the four-line LCD press a key at the pause to finish the list.

The shell carries out commands such as `dir` and `type` itself. To start the TED editor it must find the program file `TED.COM`. At `A:WORK>`, the command `ted` starts a search on WORK. If the file is absent, the shell looks on SYSTEM.

Keeping SYSTEM on C leaves A and B free for a project and its backup. Neither volume needs a copy of TED. The command `c:ted` always runs the copy on SYSTEM.

The shell itself is `SHELL.COM`. The following commands start other programs from the shell prompt.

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

The full directory listing, `dir c:`, includes files used by the programs. For example, `CMDR.EXT` lists the programs Commander opens for different file types. Its menu commands are in `CMDR.MNU`.

<a id="commander"></a>

The initial drive assignments are WORK on A and STORE on B. Check the assignments with `cd a:` and `cd b:`. If the prompt says `B:STORE>`, type `a:`.
