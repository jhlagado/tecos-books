---
title: Commands and files
parent: Using Tecos
nav_order: 7
folio: 7
---

# 7. Commands and files

A text file is a convenient place to keep a list of programs. The TED editor can add entries or change their order. The shell can display the list without starting the editor.

Start at `A:WORK>` with STORE on B. Type `dir` to check the directory, then press `Esc` to close it. The examples use the names `NOTES.TXT`, `COPY.TXT` and `OLD.TXT`. If any of these names are in use, switch to a fresh practice card.

## A new file in TED

A Tecos filename has room for eight characters, a dot and a type of up to three characters. The usual type for a text file is `.TXT`. The following command starts TED with a new file called `NOTES.TXT`.

```text
ted notes.txt
```

TED opens an empty page. The bottom row shows the position of the cursor in the file. Enter the following note, pressing `Enter` between lines.

```text
Programs to try
Bounce
Seam
```

The arrow keys move the cursor. `Backspace` removes the character to its left. Press `Fn+1` to see the editing keys and `Esc` to return to the text.

The note exists only in memory until TED saves it. Hold `Ctrl` and press `S` (written `Ctrl+S`) to save it on WORK. Wait for TED to finish saving, then press `Ctrl+Q` to return to the shell. If TED asks `Save?`, press `Esc` to return to the note and check for unsaved changes.

## Reading the note

```text
dir *.txt
view notes.txt
```

The first command lists the text files on WORK. Press `Esc` to close the list. The second command displays all three lines of the note. Press `Esc` to return to the prompt.

The older command `type notes.txt` does the same thing as `view notes.txt`. Both forms work in command scripts.

The directory shows 128 bytes for this short note. Tecos measures file lengths in units of 128 bytes, called records. Even part of a record counts as a whole one.

The command `dir` without a pattern may also list `TED.SES`. TED records the last editing position in this file.

At the prompt, `Up` recalls the previous command, `view notes.txt`. Press `Enter` to display the note again, then `Esc` to close it. The `Up` and `Down` keys move through earlier commands. Use `Left`, `Right` and `Backspace` to edit a command before pressing `Enter`.

## A copy and a new name

In a copy command, put the existing file first and the destination second.

```text
copy notes.txt copy.txt
dir *.txt
```

Both names should appear. Press `Esc` to close the list. Rename the copy with `move`.

```text
move copy.txt old.txt
dir *.txt
```

The directory now lists `NOTES.TXT` and `OLD.TXT`. Press `Esc` to close the directory. Both files contain the same note. The `copy` command left the original in place and `move` renamed the copy.


## Deleting the spare copy

Compare the copies with `view old.txt` and `view notes.txt`. Press `Esc` after reading each file. Now type the following command.

```text
del old.txt
```

The shell shows the drive and file name before it deletes anything. Press `Esc` this time. Run `dir *.txt` to check that both files are still there. Close the list with `Esc`.

Repeat `del old.txt`. Check that the name is `A:OLD.TXT`. On the matrix keyboard, release `Enter` and press it again to confirm. On a serial terminal, press `Y` and then `Enter` when prompted. Now `dir *.txt` should list only `NOTES.TXT`.

A command such as `del *.txt` can delete several files at once. Always check the drive and list the matching files with `dir *.txt` first. To delete only the spare copy, use its full name.

## Other shell commands

`cls` clears the display. `welcome` repeats the startup message. The `con` command identifies the current console. On a machine with a video display processor, `con vdp 40` selects a 40-column screen. Use `con lcd` to return to the four-line LCD.

Type `help` to browse the command list. The [shell reference](../shell/shell-reference.md) gives the full command forms, including the keys to use when a destination file already exists.

## A backup on STORE

Open `ted notes.txt` again. Add `Life` on a line below `Seam`. Press `Ctrl+S` to save and `Ctrl+Q` to quit. Check that `cd b:` shows STORE and that `dir b:notes.txt` finds no existing note. Press `Esc` to return to the prompt. Then make a backup and read it back.

```text
copy notes.txt b:
view b:notes.txt
```

The backup should list Bounce, Seam and Life in that order. Press `Esc` to close the file. Leave both copies on the card.
