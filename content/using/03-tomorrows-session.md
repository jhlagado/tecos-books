---
title: Saving and recovering files
parent: Using Tecos
nav_order: 5
nav_group: First session
---

# 5. Saving and recovering files

You now have `NOTES.TXT` on WORK and a spare copy on STORE. Both volumes are on the same card. The spare copy can save you a lot of typing if you make a mistake. To protect your work if you lose the card, you’ll also need a copy somewhere else.

## A cold start

Save any open files and quit to the shell. In Workbench, wait for **Saved** and choose **Power cycle** in **Emulator**. This clears the machine’s memory and starts it again with the same card. On a physical TEC-1G, leave the card in place and switch the power off and on again.

Look for `A:WORK>`. Type `start`. If you see the note and the pause, you’ve just read two files from the card. The shell read the commands from `START.CMD` and the first command displayed `NOTES.TXT`. Press `Space` for the directory.

## A backup on STORE

Before you change anything, check the drive assignments and read both copies.

```text
cd b:
type notes.txt
type b:notes.txt
```

Check that B holds STORE and that both notes list Bounce, Seam and Life. If the spare is missing, use `copy notes.txt b:` and read it back. If the contents differ, stop and decide which copy you want to keep.

## Recovering a file

For this exercise, move the working note to a new name. You can recover it even if you make a mistake with the backup.

```text
move notes.txt old.txt
start
```

The first command in the script is still `type notes.txt`. The shell can’t find that file because you just renamed it.

```text
NOTES.TXT not found
Line 1 failed
```

Line 1 is the first line of `START.CMD`. Use `dir *.txt` to check that `OLD.TXT` is there.

Restore the note from B. Put the name of the backup first and the destination drive second.

```text
copy b:notes.txt a:
start
```

Look for `Seam` and `Life` above the pause and press `Space`. The directory should contain both `NOTES.TXT` and `OLD.TXT`. After comparing them with `type`, you can remove the extra copy with `del old.txt`. Confirm only if the shell shows `A:OLD.TXT`.

## Keeping a copy of the card {#your-next-book}

In Workbench, wait for **Saved**. Open **Cards**, select the card you’ve been using and choose **Export image**. The downloaded file contains every volume, including WORK and STORE. Keep it somewhere you can find again.

The [card exercises](../workbench/02-what-travels-in-an-image.md#an-export-and-an-import) show how to bring that image back as another card and check its contents. On a physical machine, switch off before removing the SD card. Use a disk imaging program on your computer to read the whole card into an image file.
