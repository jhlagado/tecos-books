---
title: Work with files
parent: Tecos
nav_order: 34
nav_group: "Machine setup and exercises"
---

# 4. Work with files

You can try a change to a program without touching the original.
In this exercise you’ll take an assembly source file from ASM, copy
it to STORE and give the copy a new name. At the end you’ll delete
just the copy and check that the original is still there.

Use a fresh starter card. At `A:WORK>` type `cd`. A: holds WORK,
B: holds STORE and C: holds SYSTEM. If you use an existing card, first check that B: holds STORE.
Use `dir b:trial.asm` and `dir b:test.asm` to check that neither
name is in use. If either name is in use, switch to a fresh practice card.

## Read a text file

Try `type c:startup.cmd`. Here and below the first line is the command
you type. The final line is the prompt for your next command. These
examples use the serial terminal.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | short -->
```text
type c:startup.cmd
WELCOME

A:WORK>
```

The drive prefix lets you read a file on SYSTEM while you’re still
on WORK. [Chapter 8](commands-at-startup.md) explains how to add commands to this file.

## Names in a listing

Type `cd asm`. The prompt changes to `A:ASM>`. Now look up the example
program with `dir a:sample.asm`.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | list -->
```text
dir a:sample.asm
SAMPLE.ASM      4480
1 file, 4480 bytes
1908736 free on A:ASM
A:ASM>
```

`SAMPLE` is the name and `ASM` is the file type. You can use up to
eight characters for the name and three for the type. With ASM on
the current drive, `dir sample.asm` gives the same result.

The size counts complete 128-byte records. This file occupies 35
records, including any padding at the end. Free space changes in
larger units when the card allocates or releases a block.

Try `dir *.asm` to see the other assembly sources. The star matches
the rest of a name or type. A question mark matches a single position.

## Read a longer file

Type `type a:sample.asm`. The first comments tell you how to assemble
and run the program. The serial terminal prints the whole file without
stopping. Scroll back in the terminal program to read the start.

On the video display or either LCD the text opens in a window. Use
`Up` and `Down` to scroll and `Esc` to return to the prompt. A file
longer than 16 KB ends with `[Enter for more]`. Press `Enter` there to
read the next part.

`TYPE` expects one filename. Use `DIR` first if you need to choose
from several matches. On a display you can select a file in the `DIR`
list and press `Shift+Enter` to type a command in front of its name.

## Copy, rename and selectively erase

Type `copy a:sample.asm b:trial.asm`. Check the drive and name on the
second line. The number underneath is the size of the copy in bytes.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | copy -->
```text
copy a:sample.asm b:trial.asm
B:TRIAL.ASM
4480 bytes
A:ASM>
```

Repeat the same command. This time the destination exists. Press Esc
when the question appears.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | cancelCopy -->
```text
copy a:sample.asm b:trial.asm
B:TRIAL.ASM
Y then Enter replace
N skip
Esc cancel
>
Cancelled
A:ASM>
```

To replace the file on a serial terminal, press Y at the first `>`.
Tecos prints `Enter confirms` and a second `>`. Press Enter there.
Wait for each `>` before you type, because anything sent earlier is
discarded. On the matrix keyboard the question is `Enter replace` and
a single Enter answers it.

When you copy several files with one command, `N` skips the current file and `A` accepts this replacement
and all later ones. Esc stops the batch. Any earlier copies remain.
To keep the original names, give just the destination drive, as in
`copy *.asm b:`. For this exercise leave the other files on ASM.

Now rename just the copy. Both names need `B:` because you’re still
on A. Type `move b:trial.asm b:test.asm`.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | rename -->
```text
move b:trial.asm b:test.asm
B:TEST.ASM
4480 bytes
A:ASM>
```

On one volume `MOVE` changes the name. Between drives it copies the
file and closes the destination before deleting the source. If that
last step fails, check both drives for a copy.

Type `del b:test.asm` and press Esc at the question.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | cancelDel -->
```text
del b:test.asm
B:TEST.ASM
Y then Enter delete
Esc cancel
>
0 deleted
Cancelled
A:ASM>
```

Check with `dir b:test.asm`. The file is still there. Repeat
`del b:test.asm`. Check that the question names `B:TEST.ASM`. Press Y
at the first `>` and Enter at the second. On the matrix keyboard press
Enter alone.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164, serial. Replayed files-startup-135/replay.mjs with starter 164 hashes | del -->
```text
del b:test.asm
B:TEST.ASM
Y then Enter delete
Esc cancel
>Y
Enter confirms
>
1 deleted
A:ASM>
```

Type `dir b:test.asm` and then `dir a:sample.asm`. You should find
zero matches for the copy and the original 4,480 bytes on ASM.

**Use an exact name for a disposable file.** A pattern can include
system files hidden from `DIR`. One confirmation applies to the whole
set. Cancel if you’re unsure which files it includes.

## Recognise a failed file command

| Message | What to check |
| --- | --- |
| `Same file` | Compare the two drives and names. An omitted drive means the current one. |
| `Read-only` | The command would change a protected file. Make a copy under a different name to work on it. |
| `Disk full` or `Directory full` | A replacement copy needs space for both versions and a free directory entry. |
| `Both files remain` | The destination was written but the source could not be deleted. Check the new file before removing either copy. |

Type `cd work` to put WORK back on A. See
[Appendix J](appendix-j-command-reference.md#copy) for the full
command forms and the precautions after a write failure.
