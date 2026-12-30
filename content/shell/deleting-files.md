---
title: Deleting files
parent: Shell
nav_order: 14
folio: 14
---

# 14. Deleting files

<!-- Tecos 42b5396d, starter 134, emulated 20 × 4 LCD and matrix keyboard. The serial question comes from the same card after CON TTY. -->

One confirmation can delete several files. Before confirming, check the names with `dir` and compare its count with the one from `del`. Files with the system attribute stay hidden in `dir` but can still match a pattern. If the counts differ, press `Esc`.

Start at `A:WORK>` with the files from Chapter 13, including `GREET.ASM` on `B:`.

On a serial terminal the question takes two keys, `Y` and then `Enter`. [The serial question](#the-serial-question) shows the difference. The other steps are the same.

## One file

`SAMP1.TXT` was created to test a pattern and is no longer needed. Enter the command to delete it:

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

Type `dir samp1.txt` to check that the file is still there.

<a id="a-fresh-key-press"></a>

## Confirmation on the matrix keyboard

On the matrix keyboard the key press that sends the command can't also confirm it. Type `del samp1.txt` again. Release `Enter`, check the name and press `Enter` again. The answer is `1 deleted`.

## The serial question

This section applies to a connected serial terminal. The command `con tty` sends the display output to the terminal and takes keyboard input from it too. To switch back, type `con lcd` on the terminal.

A terminal repeats a held key and sends nothing when the key is released, so `Enter` alone can't confirm there. `del samp1.txt` asks for `Y` first:

```text
A:SAMP1.TXT
Y then Enter delete
Esc cancel
>
```

Wait for the `>` and press `Y`. The file is still there, and a second `>` appears:

```text
>Y
Enter confirms
>
```

Wait for that `>`, then press `Enter` to delete the file. `Esc` cancels at either `>`. Keys sent before a `>` appears are discarded, so pause briefly before each answer. `Enter` at the first `>` does nothing, and a different key at the second returns to the first.

To test the serial confirmation after the earlier deletion, first recreate the scratch file with `copy sample.asm samp1.txt` on `A:WORK`. Type `con tty` to switch to the terminal. There, type `del samp1.txt` and keep `Enter` held down. The question stays on the screen and the file stays on the card. Release the key and press `Esc`. Repeat the command and confirm with `Y` and then `Enter` at the two prompts. Enter `con lcd` to return to the LCD.

## A pattern that matches nothing

The following pattern has no matching files:

```text
del *.zzz
```

The reply is `No matches` and there is no question, because there is nothing to delete.

## A pattern that matches several files

With more than one match, `del` gives a count:

```text
del samp*.asm
```

![The question for two files on A, cancelled with Esc.](/images/sessions/shell-delete.svg)

The question shows the count and the drive but does not list the individual names. Press `Esc` to cancel without deleting anything.

`dir` with the same pattern lists the names first. The next example removes everything on `B:` whose name begins with `SAMP`:

```text
dir b:samp*.*
```

Check the four names. On the LCD, use `Down` to reach the totals and `Esc` to close the list.

```text
SAMPLE.TBG      2048
SAMP2.ASM       4480
SAMPLE.COM       384
SAMPLE.ASM      4480
4 files, 11392 B
2031616 free
```

The `.COM` file is the program `TAS` built and the `.TBG` file holds its symbols for a debugger. All four files are to be deleted. Keep the drive and pattern exactly as they were. Change only `dir` to `del`.

```text
del b:samp*.*
```

`4 files on B:` agrees with the listing. The number and the drive both match, so press `Enter`. Tecos reports `4 deleted`.

One question covers the whole pattern, and `Esc` cancels all of it. The command stops at any file that can't be deleted, for instance one marked read-only. When the second of three files is read-only, the messages are `Delete failed`, `1 deleted` and `2 remain`. The first file is gone. The protected file and the third file are still there.

<a id="exercise"></a>

## Keeping the include file

The include file `DIGTONE.INC` is still needed. Use `dir b:` to check the remaining files on the practice card. Check each deletion pattern with `dir` first. Cancel if the listing includes `DIGTONE.INC` or any unrelated file.

After removal of the four remaining example files, `dir b:` lists only the include file.

```text
DIGTONE.INC     1024
1 file, 1024 B
2076672 free
```
