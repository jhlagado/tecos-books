---
title: Saving and recovering files
parent: Using Tecos
nav_order: 10
folio: 10
---

# 10. Saving and recovering files

A copy of `NOTES.TXT` on STORE protects against accidental changes to the original on WORK. Both volumes are on the same SD card. Protection against loss of the card requires a backup on another device.

## A cold start

Save all open files and return to the shell. Leave the SD card in place. Switch the TEC-1G off and on again.

At `A:WORK>`, enter `start`. The shell reads the commands from `START.CMD`. The first command displays `NOTES.TXT` and the second pauses at `Ready?`. Press `Space` for the directory.

## A backup on STORE

Check the drive assignments and read both copies before changing either file.

```text
cd b:
type notes.txt
type b:notes.txt
```

B should hold STORE and both notes should list Bounce, Seam and Life. If the spare is missing, use `copy notes.txt b:` and read it back. If the contents differ, establish which copy is current before proceeding.

## Recovering a file

Renaming the working copy to `OLD.TXT` keeps the original contents intact while leaving the name `NOTES.TXT` free for the restored copy. Check first that `OLD.TXT` does not exist.

```text
move notes.txt old.txt
start
```

The script still begins with `type notes.txt`. The file on WORK now has a different name, so the first command fails.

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

The last two entries above the pause should be `Seam` and `Life`. Press `Space`. When the prompt returns, use `dir *.txt` to check for both `NOTES.TXT` and `OLD.TXT`. Press `Esc` to close the list. Compare them with `type`. If they match, remove the extra copy with `del old.txt`. Confirm only if the shell shows `A:OLD.TXT`.

## Keeping a copy of the card {#your-next-book}

Save all open files and return to the prompt. Switch off before removing the SD card. A [backup of the whole card](../tec-os/cards-on-the-pc.md#a-copy-before-a-change) on another computer produces a file called a disk image. It contains all the volumes, including WORK and STORE.
