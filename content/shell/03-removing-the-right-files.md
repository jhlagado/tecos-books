---
title: Removing the right files
parent: Shell
nav_order: 3
nav_group: Files and volumes
---

# 3. Removing the right files

<!-- Tecos 3e39f5a0, starter 133, emulated 20 × 4 LCD and matrix keyboard. -->

A deleted file can't be brought back, so the time to catch a mistake is before the key press that confirms it. In this chapter you delete one file, check a pattern before using it and clear the leftovers from `STORE`.

Start at `A:WORK>` with the files from Chapter 2, including `GREET.ASM` on `B:`.

**On a serial terminal, tap and release `Enter` as soon as you send a deletion command.** Holding it down can delete the file before you’ve read the question. Wait for both choices before answering.

## One file

`SAMP1.TXT` was only there to test a pattern. Ask to delete it:

```text
del samp1.txt
```

```text
A:SAMP1.TXT
Enter delete
Esc cancel
```

`del` asks before every deletion, even for a single file. The first row names the file and its drive. Press `Esc` and Tecos reports:

```text
0 deleted
Cancelled
```

`dir samp1.txt` confirms that the file is still there. Repeat the command and press `Enter`. The answer is `1 deleted`.

## A fresh key press

On the matrix keyboard, the press that sends the command can’t also confirm it. Release `Enter`, check the name and press `Enter` again to delete or `Esc` to cancel.

A serial terminal sends characters without telling Tecos when you release a key. You may see the filename alone while the shell waits for about half a second of silence. If the terminal starts repeating `Enter` after that pause, the shell can accept the repeat as confirmation while it’s still printing the choices.

## A pattern that matches nothing

Try a pattern with no matching files:

```text
del *.zzz
```

The reply is `No matches` and there is no question, because there is nothing to delete.

## A pattern that matches several files

With more than one match, `del` gives you a count:

```text
del samp*.asm
```

![The question for two files on A, cancelled with Esc.](/images/sessions/shell-delete.svg)

The count and the drive are your last check, but they don't show the names. Press `Esc`. Nothing has been deleted.

Use `dir` with the same pattern to see the names first. Suppose you want to clear `B:` of everything to do with `SAMPLE` and `SAMP2`:

```text
dir b:samp*.*
```

Check the four names on the first screen. Press `Space` to see the totals.

```text
SAMPLE.TBG      2048
SAMP2.ASM       4480
SAMPLE.COM       384
SAMPLE.ASM      4480
4 files, 11392 B
2031616 free
```

The `.COM` file is the program `TAS` built and the `.TBG` file holds its symbols for a debugger. These four are the files you mean to delete. Bring the line back with `Up`, or type the new one:

```text
del b:samp*.*
```

`4 files on B:` agrees with the listing. The number and the drive both match, so press `Enter`. Tecos reports `4 deleted`.

One question covers the whole pattern, and `Esc` cancels all of it. If a file can't be deleted, for instance because it is marked read-only, the command stops. Suppose the second of three files is read-only. You’ll see `Delete failed`, `1 deleted` and `2 remain`. The first file is gone. The protected file and the third file are still there.

## Exercise

Clear `B:` until only `DIGTONE.INC` is left. Use `dir b:` to see what is there, then delete the rest with two commands and no pattern that matches `DIGTONE.INC`.

One command should report `3 deleted` and the other `1 deleted`. The final listing should be:

```text
DIGTONE.INC     1024
1 file, 1024 B
2076672 free
```
