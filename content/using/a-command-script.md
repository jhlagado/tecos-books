---
title: A command script
parent: Using Tecos
nav_order: 9
folio: 9
---

# 9. A command script

A **script** is a text file of shell commands with the file type `.CMD`. A single command, `start`, can run a script called `START.CMD` to display a note and then list the files on WORK.

## A trial at the prompt

At `A:WORK>`, enter `type notes.txt`. Check that the note lists Bounce, Seam and Life. Press `Esc` to close the note. Then type `dir` for the directory and press `Esc` again.

Commands in a script print their results without stopping. On the four-line LCD the directory would push the note off the screen at once. The command `pause Ready?` between the two commands keeps the note in view until a key is pressed. The shell displays `Ready?` while it waits.

## A script in TED

Check that `dir start.cmd` finds no file of that name. Press `Esc` to close the directory, then type `ted start.cmd`. Enter these three lines in TED.

```text
type notes.txt
pause Ready?
dir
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

Press `Space` at `Ready?`. The directory prints and the prompt returns. On the LCD the first entries scroll off the top. Enter `dir` at the prompt to look through the list with `Up` and `Down`. It should now include `START.CMD` itself. Press `Esc` to close the list.

The message `NOTES.TXT not found` stops the script before the pause. Check the current drive and the spelling of the filename with `dir *.txt`. Press `Esc` to close the list. Correct the script with `ted start.cmd` if necessary, then enter `start` again.

A script uses the current drive for names without a drive letter. The command `type b:notes.txt` would read the spare copy on STORE instead. Leave the first line as `type notes.txt`.

[Recovering the note](saving-and-recovering-files.md) requires the script on WORK and a spare copy of the note on STORE.
