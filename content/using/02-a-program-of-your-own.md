---
title: A command script
parent: Using Tecos
nav_order: 9
folio: 9
---

# 9. A command script

Each time you start work you might like to read your notes and see the files on WORK. You already know the two commands. Save them in a text file with the type `.CMD` and you can run them together by typing the name of the file. A file of commands like this is called a **script**.

## A trial at the prompt

At `A:WORK>`, enter `type notes.txt`. Check that the note lists Bounce, Seam and Life. Then type `dir /w` for a short directory listing.

If you run these commands one after another, the directory soon fills the four-line LCD. Try `pause Ready?` at the prompt. The shell prints `Ready?` and waits for you to press a key. Press `Space`. Put the pause between the two commands to stop the directory scrolling past the end of your note.

## A script in TED

Check that `dir start.cmd` finds no file of that name. Then type `ted start.cmd`. Enter these three lines in TED.

```text
type notes.txt
pause Ready?
dir /w
```

Press `Ctrl+S` to save the script and `Ctrl+Q` to leave TED. Read the file back with `type start.cmd`. Check the spelling of `notes.txt` against the name in the directory.

## Running the script

At the prompt type just the name.

```text
start
```

The shell opens `START.CMD` and runs the commands in order. It displays each command before running it. On the LCD only the last two lines of the note are still visible at the pause.

```text
Seam
Life
A:WORK>pause Ready?
Ready?
```

Press `Space` at `Ready?`. The directory should now include `START.CMD` itself.

If you see `NOTES.TXT not found`, the script stops before the pause. Type `dir *.txt` and check which drive you’re on. You can correct the script with `ted start.cmd` and try `start` again.

A script uses the current drive for names without a drive letter. To read the spare copy on STORE instead, change the first line to `type b:notes.txt`. For the recovery exercise, leave the first line as `type notes.txt`.

Keep the script on WORK and the spare note on STORE. You’ll use them to [recover the note](03-tomorrows-session.md).
