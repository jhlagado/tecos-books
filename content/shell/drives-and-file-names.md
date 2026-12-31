---
title: Drives and file names
parent: Shell
nav_order: 12
folio: 12
---

# 12. Drives and file names

<!-- Original captures: Tecos 42b5396d, starter 134, emulated 20 × 4 LCD and matrix keyboard. -->

In `ted sample.asm`, `ted` names the program and `sample.asm` names the file to edit. The program can be on `C:` and the file on `A:` without either drive letter appearing in the command.

## Files on a drive

The examples in Chapters 12 to 15 use a fresh starter card with empty WORK and STORE volumes. Switch off before changing cards. Keep the earlier card, which holds the note and `HI.COM` from previous chapters. The screens shown are from the four-line LCD. The command `con lcd` switches to it from a larger display.

The prompt `A:WORK>` gives the current drive and the volume on it. `dir` lists the current drive. A drive letter after `dir` selects another:

```text
dir
dir c:
```

`WORK` is empty. `C:` holds the `SYSTEM` volume with the tools. Each row is a file name and a size in bytes. The end of the listing gives the number of files, their total size and the free space.

On the LCD, graphics LCD or video display the listing opens in a window. The heading gives the drive and volume. On the four-line LCD, three rows of the list fit above the key reminder.

<!-- Starter 211, Tecos 80e6b09b. node tools/capture.mjs --board lcd --screen '@start dir c:' -->
```text
 Volume: C:SYSTEM
>BASC.RTL      14848
 CMDR.COM      12416
Fn+1 Help   Esc Exit
```

The pointer marks the selected row. `Up` and `Down` move it and scroll the list at the edge of the screen. `Ctrl+Down` moves a screen at a time.

| Key | Action |
| --- | --- |
| `Enter` on the heading | Open the volume list |
| `Enter` on a file | Show the command for editing |
| `Ctrl+Enter` | Run the command immediately |
| `Shift+Enter` | Put the drive and file name on the command line with the cursor in front, ready for a command |
| `Esc` | Return to the prompt |

For a program or script the command names the file itself. For other files, `dir` looks up the file type in `C:TECOS.EXT`. On the starter card, `.ASM`, `.INC` and `.TXT` files open in TED and `.BAS` files open in BASIC. A type without an entry opens as text.

On the command line, `Enter` runs the command. `Esc` discards the whole line, including any edits, and returns to the selected row. The drive, pattern and marks stay in place.

When a program launched from the list finishes, the shell reads the directory again. The pointer returns to the same file or, if the file has gone, to the same row. If the program left text on the screen, `[Press a key]` gives time to read it before the list reappears.

Built-in commands such as `del` and `view` finish at the shell prompt. The prompt also returns after a script, a failed command or `Ctrl+C`.

On a serial terminal, in a script or in a chain of commands, `dir` prints the whole listing as plain text without stopping.

A file name after `dir` checks for one particular file:

```text
dir c:ted.com
```

## Volumes on the card

The command `cd` lists all the volumes on the card, including their sizes and any drive letters assigned to them. The first four entries on a fresh starter card illustrate the difference between mounted and unmounted volumes.

| Volume | Drive | Size |
| --- | --- | ---: |
| WORK | A: | 2 MB |
| STORE | B: | 2 MB |
| SYSTEM | C: | 8 MB |
| ASM | Unmounted | 2 MB |

On the LCD, graphics LCD or video display, `Up` and `Down` select a volume. `Enter` mounts it on the current drive and `Esc` leaves the drives unchanged.

A drive letter after `cd` limits the reply to that drive. For example, `cd b:` gives the name and size of STORE.

A volume is either 2 MB or 8 MB, and `A:` and `B:` accept both sizes. `C:` is reserved for `SYSTEM`. Tecos refuses a command to change it:

```text
cd c:asm
```

```text
C: SYSTEM is fixed
```

The starter card keeps a copy of the system tools on `C:`. They remain available after the volumes on `A:` and `B:` change.

## A change of volume and a change of drive

`cd asm` and `b:` both change the prompt, but they do different work. `cd asm` puts another volume on the current drive. `b:` makes `B:` the current drive and leaves both volumes where they are.

Type these three commands and check the prompt after each:

```text
cd asm
b:
a:
```

The prompts are `A:ASM>`, `B:STORE>` and `A:ASM>`. Switching to `B:` left `ASM` on `A:`.

The next command asks for `ASM` on `B:` as well:

```text
cd b:asm
```

![A visit to B leaves ASM on A, and Tecos refuses to put ASM on both drives.](/images/sessions/shell-mounts.svg)

A volume can be on only one drive at a time. The reply names the drive that already has it. Return `WORK` to `A:` first, then repeat the command:

```text
cd work
cd b:asm
```

This time the reply is `B:ASM`.

## A working copy

The next examples use `SAMPLE.ASM`, a small assembly program, and `DIGTONE.INC`, a file it includes. Copy both to `A:` and put `STORE` back:

```text
copy b:sample.asm a:
copy b:digtone.inc a:
cd b:store
```

`copy` answers with the new name and its size:

```text
A:SAMPLE.ASM
4480 bytes
```

Changes to `A:SAMPLE.ASM` do not affect the original on `ASM`.

## The search for a command

Open the copy in the TED editor:

```text
ted sample.asm
```

`SAMPLE.ASM` is on `A:` and `TED.COM` is on `C:`, yet neither name had a drive letter. Tecos treats the two differently.

The first word is the command. The shell checks its own commands first, such as `dir` and `copy`. If the word isn't one of those, Tecos looks for a program file on the current drive and then on `C:`.

The rest of the line belongs to the program. TED reads `sample.asm` as a file on the current drive. It doesn't try `C:` when the file is missing from `A:`.

Quit TED with `Ctrl+Q`. TED has added `TED.SES` to `WORK`, a small file that records the last position in the source.

A drive letter on a command turns off the second search. `c:tas` runs the assembler from `C:`. Without a file name, TAS prints a usage reminder and leaves a small diagnostic file called `TED.ERR` on the current drive, here `A:WORK`. A successful assembly on that drive clears it.

`b:tas` fails on a fresh card because STORE has no `TAS.COM`.

An error message shows which name could not be found. These two commands fail for different reasons:

```text
nosuch
view b:sample.asm
```

The first names `NOSUCH` as the command the shell could not find. The second prints `B:SAMPLE.ASM` on one line and `Not found` on the next. Here `VIEW` ran and could not open the file on drive B.

<a id="exercise"></a>

## Reading a file on another volume

Mounting BASIC on B makes it possible to read `TIMES.BAS` while WORK remains the current volume.

Enter `cd b:basic` followed by `view b:times.bas`. The first line is `10 REM TIMES.BAS, a first BASIC program`. Press `Esc` to close the text and enter `cd b:store`. Type `cd` and check the first three rows for `WORK` on `A:`, `STORE` on `B:` and `SYSTEM` on `C:`.
