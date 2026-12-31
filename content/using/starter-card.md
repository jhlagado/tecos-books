---
title: The starter card
parent: Using Tecos
nav_order: 3
folio: 3
---

# 3. The starter card

The starter SD card holds the Tecos programs, examples and source files. It also provides an empty work area called WORK for new files.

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

The command `dir` lists the files on the current drive. On a fresh starter card the four-line LCD shows the empty directory of WORK.

<!-- Starter 211, Tecos 80e6b09b. node tools/capture.mjs --board lcd --screen '@start dir' -->
```text
>Volume: A:WORK
 0 files, 0 B
 2080768 free
Enter: change volume
```

The heading identifies the drive and volume. The totals give the file count, the space used by the files and the space left on WORK in bytes. `Esc` returns to the prompt.

## Browsing a directory

The command `dir c:` lists the files on SYSTEM. The drive letter applies only to this command. WORK remains the current volume.

<!-- Starter 211, Tecos 80e6b09b. node tools/capture.mjs --board lcd --screen '@start dir c:' -->
```text
 Volume: C:SYSTEM
>BASC.RTL      14848
 CMDR.COM      12416
Fn+1 Help   Esc Exit
```

Each file row gives a filename and its size in bytes. `Up` and `Down` move the pointer. On drives A and B, `Enter` on the heading opens the list of volumes. `Fn+7` opens the same list from any row. Drive C always holds SYSTEM.

On a file, `Enter` shows the command to open it. A second `Enter` runs the command. `Ctrl+Enter` runs it straight from the list. During editing, `Esc` discards the command and returns to the same row. When a program such as TED closes, the directory opens again with the same file selected. In the directory, `Esc` returns to `A:WORK>`.

## Changing the current drive

The command `b:` makes B the current drive. The prompt changes to `B:STORE>`. Now `dir` lists the files on STORE. Press `Esc` to close the list.

The command `c:` changes the prompt to `C:SYSTEM>`. Here `dir` gives the same listing as `dir c:` did on A. Press `Esc`, then enter `a:` to return to WORK. All three volumes stay on their original drives.

## The other volumes

The command `cd` on its own opens a list of volumes. The `>` marks the selected volume. On the LCD, the first three entries occupy the rows above the key reminder. The complete list is shown below.

<!-- Tecos starter 204, ROM c7b7aa88. node tools/capture.mjs --board vdp --screen 'con vdp 40' '@start cd' -->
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

`Up` and `Down` select a volume and `Enter` mounts it on the current drive. Press `Esc` to close the list without changing any drive assignments.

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

Press `Esc` to close the directory. Enter `view b:sample.asm` to read the program without running it. The first line begins `; A first program`. Use `Left` and `Right` to read across long lines and `Up` and `Down` to scroll through the file. Press `Esc` to close it.

Enter `b:` to make B the current drive. At `B:ASM>`, the shorter command `view sample.asm` opens the same file. Press `Esc`, then enter `a:` to return to WORK.

The command `cd b:store` puts STORE back on B. The file `SAMPLE.ASM` remains on ASM.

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

The command `vol` on its own lists volumes and drive letters. Unlike `cd`, it only displays information. Press `Esc` to close the list. [Managing volumes](../vol/index.md) covers creating, renaming and removing volumes.

## The tools on SYSTEM

Tecos programs such as the text editor have filenames ending in `.COM`. The command `dir c:*.com` lists these programs on SYSTEM while A remains the current drive.

<!-- Starter 211, Tecos 80e6b09b. node tools/capture.mjs --board vdp --screen 'con vdp 40' '@start dir c:*.com' -->
```text
 Volume: C:SYSTEM
>CMDR.COM      12416
 HELP.COM        768
 HEX.COM        1024
 LIVEX.COM     12928
 MENU.COM       1152
 SHELL.COM      8704
 TAS.COM       12032
 TED.COM       14464
 UNZIP.COM      3968
 VOL.COM        2688
 XFER.COM       1408
 ZIP.COM        2176
 BASC.COM      25984
 BASIC.COM     27904
 14 files, 127616 bytes
 8073216 free on C:SYSTEM






Fn+1 Help   Esc Exit
```

The list includes `CMDR.COM` and `TED.COM`. The pattern excludes files such as `TECOS.EXT` and `TECOS.MNU`. `Esc` returns to the prompt.

The shell carries out commands such as `dir` and `view` itself. To start the TED editor it must find the program file `TED.COM`. At `A:WORK>`, the command `ted` starts a search on WORK. If the file is absent, the shell looks on SYSTEM.

Keeping SYSTEM on C leaves A and B free for a project and its backup. Neither volume needs a copy of TED. The command `c:ted` always runs the copy on SYSTEM.

The shell itself is `SHELL.COM`. The following programs are also on SYSTEM.

| Command | Use |
| --- | --- |
| `help` | Look up a command or a key |
| `menu` | Choose a command from the volume’s menu or the default menu on SYSTEM |
| `vol` | Inspect the volumes and manage space on the card |
| `cmdr` | Browse files and copy them between two panels |
| `ted` | Write and edit text |
| `hex` | Inspect the bytes in a file |
| `basic` | Edit and run a BASIC program |
| `basc` | Compile a BASIC program into a `.COM` file |
| `tas` | Assemble Z80 source into machine code |
| `livex` | Recover an assembly listing from a saved LIVE project |

The full directory listing, `dir c:`, includes files used by the programs. For example, `TECOS.EXT` lists the programs that `dir` and Commander use to open different file types. Commander and MENU look for `TECOS.MNU` on the selected volume first, then on SYSTEM.

<a id="commander"></a>

The initial drive assignments are WORK on A and STORE on B. Check the assignments with `cd a:` and `cd b:`. If the prompt says `B:STORE>`, type `a:`.
