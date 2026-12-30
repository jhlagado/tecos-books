---
title: Drives and file names
parent: Shell
nav_order: 10
folio: 10
---

# 10. Drives and file names

<!-- Original captures: Tecos 42b5396d, starter 134, emulated 20 × 4 LCD and matrix keyboard. -->

In `ted sample.asm`, `ted` names the program and `sample.asm` names the file to edit. You’ll put the file on `A:` and run the editor from `C:` without typing either drive letter.

## Files on a drive

Keep the card with your note and HI.COM. Switch off and insert a fresh starter card with empty WORK and STORE volumes. Use this card for the next four chapters. The examples show the four-line LCD. If you have a larger display connected, you can switch to the LCD with `con lcd`.

The prompt `A:WORK>` gives the current drive and the volume on it. `dir` lists that drive, or the one you name:

```text
dir
dir c:
```

`WORK` is empty. `C:` holds the `SYSTEM` volume with the tools, and its listing fills several screens. Press `Space` at each pause to see the next screen. Each row is a file name and a size in bytes. The end of a full listing gives the number of files, their total size and the free space.

`dir /w c:` packs the names together and leaves out the sizes and the summary, filling several screens on the four-line LCD. Try it now.

<!-- Tecos 9657e636, starter 164, intro-164/replay.mjs, dir /w c: page 1 -->

```text
BASC.COM BASC.RTL
BASIC.COM CMDR.COM
CMDR.EXT CMDR.MNU
CMDRHELP.HLP
```

Press `Esc` at the pause to return to the prompt. Use `dir /w` when you only need to check whether a file is present. To check one particular file, name it directly:

```text
dir c:ted.com
```

## Volumes on the card

A drive shows one volume at a time and the card holds many. `cd` lists them all, with the size of each and its drive if it has one:

```text
WORK        A: 2 MiB
STORE       B: 2 MiB
SYSTEM      C: 8 MiB
ASM         2 MiB
```

Press `Space` for the rest. To ask about a single drive, give its letter. `cd b:` answers `B:STORE 2 MiB`.

A volume is either 2 MiB or 8 MiB, and `A:` and `B:` accept both sizes. `C:` is reserved for `SYSTEM`. Try to change it:

```text
cd c:asm
```

```text
C: SYSTEM is fixed
```

The starter card keeps a copy of the system tools on `C:`. You can still run them after changing the volumes on `A:` and `B:`.

## A change of volume and a change of drive

`cd asm` and `b:` both change the prompt, but they do different work. `cd asm` puts another volume on the current drive. `b:` moves you to another drive and leaves both volumes where they are.

Type these three commands, reading the prompt after each:

```text
cd asm
b:
a:
```

The prompts are `A:ASM>`, `B:STORE>` and `A:ASM>`. Switching to `B:` left `ASM` on `A:`.

Now ask for `ASM` on `B:` too:

```text
cd b:asm
```

![A visit to B leaves ASM on A, and Tecos refuses to put ASM on both drives.](/images/sessions/shell-mounts.svg)

Tecos keeps a volume on one drive at a time and tells you where it is. Return `WORK` to `A:` first, then try again:

```text
cd work
cd b:asm
```

This time the reply is `B:ASM`.

## A working copy

You’ll need `SAMPLE.ASM`, a small assembly program, and `DIGTONE.INC`, a file it includes. Copy both to `A:` and put `STORE` back:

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

You can now edit `A:SAMPLE.ASM` freely. The original remains on `ASM`.

## The search for a command

Open your copy in the TED editor:

```text
ted sample.asm
```

`SAMPLE.ASM` is on `A:` and `TED.COM` is on `C:`, yet neither name had a drive letter. Tecos treats the two differently.

The first word is the command. The shell checks its own commands first, such as `dir` and `copy`. If the word isn't one of those, Tecos looks for a program file on the current drive and then on `C:`.

The rest of the line belongs to the program. TED reads `sample.asm` as a file on the current drive. It doesn't try `C:` when the file is missing from `A:`.

Quit TED with `Ctrl+Q`. TED has added `TED.SES` to `WORK`, a small file that records your place in the source.

A drive letter on a command turns off the second search. `c:tas` runs the assembler from `C:`, which prints a reminder of how to use it because you gave no file. If you run it now, you’ll also find a small diagnostic file called `TED.ERR` on `A:WORK`. A successful assembly on that drive clears it.

`b:tas` fails on a fresh card because STORE has no `TAS.COM`.

When the shell reports a missing name, check which name it gives you. Compare these commands.

```text
nosuch
type b:sample.asm
```

The first names `NOSUCH` as the command it could not find. The second prints `B:SAMPLE.ASM` on one line and `Not found` on the next. Here `TYPE` ran and could not open the file on drive B.

## Exercise

Read the first line of `TIMES.BAS` on the `BASIC` volume without leaving `A:WORK>`. Then put the drives back as they were.

To check your method, use `cd b:basic` followed by `type b:times.bas`. The first line is `10 REM TIMES.BAS, a first BASIC program`. Press `Esc` at the pause and enter `cd b:store`. Type `cd` and check the first three rows for `WORK` on `A:`, `STORE` on `B:` and `SYSTEM` on `C:`.
