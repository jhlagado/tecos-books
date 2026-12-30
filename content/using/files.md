---
title: Commands and files
parent: Using Tecos
nav_order: 7
folio: 7
---

# 7. Commands and files

Suppose you want to keep a note of the programs you’d like to try. You can make a text file for the note, add to it each time you sit down at the machine and read it straight from the prompt.

Start at `A:WORK>` with STORE on B. Type `dir`. The examples use the names `NOTES.TXT`, `COPY.TXT` and `OLD.TXT`. If you already have files with those names, use a fresh practice card.

## A new file in TED

A Tecos file name has room for eight characters, a dot and a type of up to three characters. The type helps you recognise the contents. Use `.TXT` for ordinary text.

```text
ted notes.txt
```

TED opens an empty page because `NOTES.TXT` doesn’t exist yet. The bottom row shows your position in the file. Type the following note. Press `Enter` between the lines.

```text
Programs to try
Bounce
Seam
```

Use the arrows to move around the note. `Backspace` removes the character to the left of the cursor. Press `Fn+1` to see the editing keys and `Esc` to return to your text.

So far the note is in memory. Hold `Ctrl` and press `S` (written `Ctrl+S`) to save it on WORK. Wait for TED to finish saving, then press `Ctrl+Q` to return to the shell. If TED asks `Save?`, press `Esc` to go back and check your work.

## Reading the note

```text
dir *.txt
type notes.txt
```

The first command lists the text files on WORK. The second displays the contents of the note. You can check all three lines without starting TED again.

The directory shows 128 bytes for this short note. Tecos measures file lengths in units of 128 bytes, called records. Even part of a record counts as a whole one.

If you try `dir` without the pattern you may also see `TED.SES`. TED uses this file to remember where you were editing.

Press `Up` at the prompt. The command `type notes.txt` appears again. Press `Enter` to repeat it. You can use `Up` and `Down` to find an earlier command, then `Left`, `Right` and `Backspace` to edit it before pressing `Enter`.

## A copy and a new name

In a copy command, put the existing file first and the destination second.

```text
copy notes.txt copy.txt
dir *.txt
```

Both names should appear. Rename the copy with `move`.

```text
move copy.txt old.txt
dir *.txt
```

You should see `NOTES.TXT` and `OLD.TXT`. Both contain the same note. `copy` left the original in place. `move` gave the second file a new name.


## Deleting the spare copy

Enter `type old.txt` and then `type notes.txt`. Check that the two copies agree. Now type the following command.

```text
del old.txt
```

The shell shows the drive and file name before it deletes anything. Press `Esc` this time. Run `dir *.txt` to check that both files are still there.

Repeat `del old.txt`. Check that the name is `A:OLD.TXT`. On the matrix keyboard, release `Enter` and press it again to confirm. On a serial terminal, press `Y` and then `Enter` when prompted. Now `dir *.txt` should list only `NOTES.TXT`.

You can use a pattern such as `*.txt` with `del` too. It can match several files at once. Use `dir` with the same pattern first and check the drive. For this exercise always give the single name `old.txt`.

## Other shell commands

`cls` clears the display. `welcome` repeats the startup message. Type `con` to check which display you’re using. On a machine with a video display processor, `con vdp 40` gives you a 40-column screen. Use `con lcd` to return to the four-line display.

Type `help` to browse the command list. The [shell reference](../shell/05-reference.md) gives the full command forms, including the keys to use when a destination file already exists.

## A backup on STORE

Open `ted notes.txt` again. Add `Life` on a line below `Seam`. Press `Ctrl+S` to save and `Ctrl+Q` to quit. Check that `cd b:` shows STORE and that `dir b:notes.txt` finds no existing note. Then make a backup and read it back.

```text
copy notes.txt b:
type b:notes.txt
```

You should see Bounce, Seam and Life in that order. Leave both copies on the card.
