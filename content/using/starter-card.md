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

An SD card can hold far more than a floppy disk. Tecos divides the space on the card into named areas called **volumes**. Each volume works like a separate disk. It has its own directory and a fixed capacity of either 2 MB or 8 MB.

A volume can serve much the same purpose as a project folder. Two volumes can each hold a different file called `NOTES.TXT`. Like a CP/M disk, a volume has just one directory, with no subdirectories.

## Three drives

A floppy disk **drive** reads and writes the disk inserted in it. Replacing the disk in drive B changes the list of files available on B. The drive letter stays the same.

Tecos has three **virtual drives**, `A:`, `B:` and `C:`. Assigning a volume to a drive is called **mounting** the volume. A command takes the place of changing a floppy disk. The SD card stays in the machine.

The starter card contains twelve volumes. Three are mounted at startup.

| Drive | Volume | Size | Contents |
| --- | --- | ---: | --- |
| `A:` | WORK | 2 MB | Space for new files |
| `B:` | STORE | 2 MB | Space for copies or a second project |
| `C:` | SYSTEM | 8 MB | The shell, editors and other programs |

Drive C always holds SYSTEM so the system programs remain available. Drives A and B can each hold any of the other eleven volumes. A volume can be mounted on only one drive at a time.

## The prompt

The **prompt** `A:WORK>` identifies both the drive and the volume. A is the **current drive**, the one the shell uses when a command omits the drive letter. WORK is the volume mounted on A. The `>` means the shell is ready for a command.

<a id="an-empty-work-area"></a>

On a fresh starter card, `dir` gives the following result. The bottom row of the display is a reminder of the keys. Press `Esc` to return to the prompt.

<!-- Tecos starter 203, ROM c7b7aa88. node tools/capture.mjs --board vdp --screen 'con vdp 40' '@start dir' -->
```text
0 files, 0 bytes
2080768 free on A:WORK
```

Both figures refer to WORK. Its directory is empty and it has 2,080,768 bytes free for files.

## Changing the current drive

The command `b:` makes B the current drive. The prompt changes to `B:STORE>` and `dir` now lists the files on STORE. Like WORK, STORE is empty on a fresh card.

The command `c:` changes the prompt to `C:SYSTEM>`. Here `dir` lists the files supplied with Tecos. The command `a:` returns to `A:WORK>`. All three volumes stay on their original drives.

## The other volumes

The command `cd` on its own lists all the volumes on the card.

<!-- Tecos starter 203, ROM c7b7aa88. node tools/capture.mjs --board vdp --screen 'con vdp 40' '@start cd' -->
```text
>WORK        A: 2 MB
 STORE       B: 2 MB
 SYSTEM      C: 8 MB
 ASM            2 MB
 BASIC          2 MB
 CMDR-SRC       2 MB
 TED-SRC        2 MB
 TAS-SRC        2 MB
 BASIC-SRC      2 MB
 UTIL-SRC       2 MB
 LIVE-SRC       2 MB
 TECOS-SRC      2 MB
```

`Up` and `Down` select a volume and `Enter` mounts it on the current drive. Press `Esc` to leave the drives as they are.

The drive letters beside WORK, STORE and SYSTEM show where those volumes are mounted. The remaining nine volumes have no drive letters. To use the files on one of them, mount it on A or B.

The names ending in `-SRC` identify volumes that hold the source files used to build Tecos and its programs.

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

The command `cd b:` shows the volume currently on B. The next command replaces STORE with ASM.

```text
A:WORK>cd b:
B:STORE 2 MB
A:WORK>cd b:asm
B:ASM
A:WORK>
```

The letters `CD` stand for *change directory*. In Tecos the command changes the directory available on a drive by mounting another volume. In `cd b:asm`, `b:` names the drive and `asm` names the volume. The prompt remains `A:WORK>` because A is still the current drive.

The prefix `b:` now refers to files on ASM. The following command lists the filenames on B that end in `.ASM`. The star stands for any name before the dot.

```text
dir b:*.asm
```

Press `Esc` to close the list. The command `type b:sample.asm` displays the text of the program. Its first line begins `; A first program for Tecos.`

The command `b:` makes B the current drive, so the drive letter can be left out of subsequent commands. At `B:ASM>`, `type sample.asm` displays the same file.

The command `a:` returns to WORK. Then `cd b:store` puts STORE back on B. The file `SAMPLE.ASM` remains on ASM, but the name `B:SAMPLE.ASM` now refers to a file on STORE.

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

Tecos programs such as the text editor have filenames ending in `.COM`. The command `dir c:*.com` lists these programs on SYSTEM while A remains the current drive.

<!-- Tecos starter 203, ROM c7b7aa88. node tools/capture.mjs --board vdp --screen 'con vdp 40' '@start dir c:*.com' -->
```text
>CMDR.COM      12416
 HELP.COM        768
 HEX.COM        1024
 LIVEX.COM     12928
 SHELL.COM      7424
 TAS.COM       12032
 TED.COM       14464
 UNZIP.COM      3968
 VOL.COM        2688
 XFER.COM       1408
 ZIP.COM        2176
 BASC.COM      25984
 BASIC.COM     27904
 13 files, 125184 bytes
 8085504 free on C:SYSTEM
```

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

The full directory listing, `dir c:`, includes files used by the programs. For example, `CMDR.EXT` lists the programs that `dir` and Commander use to open different file types. Its menu commands are in `CMDR.MNU`.

<a id="commander"></a>

The initial drive assignments are WORK on A and STORE on B. Check the assignments with `cd a:` and `cd b:`. If the prompt says `B:STORE>`, type `a:`.
