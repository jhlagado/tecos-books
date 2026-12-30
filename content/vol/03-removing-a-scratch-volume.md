---
title: Removing a volume
parent: VOL
nav_order: 19
folio: 19
---

# 19. Removing a volume

Switch off and [back up the practice card](../tec-os/06-cards-on-the-pc.md#a-copy-before-a-change) from Chapter 18. Save the image as `backup.img` in a new folder. Keep this copy because it contains DRAFT and BIGWORK. The original practice image has neither.

Put the practice card back in the TEC-1G and switch on. Enter `cd draft` and `cd b:bigwork`. Check that `cd a:` shows DRAFT and `dir a:` lists `SAMPLE.ASM`. Enter the commands below one at a time. VOL should refuse all three deletion attempts. If a deletion prompt appears, press `Esc` to cancel.

```
vol /d system
vol /d draft
cd work
vol /d draft
```

VOL protects SYSTEM, refuses to delete DRAFT while it is mounted and refuses again once it is unmounted because it still holds a file. It also protects the volumes that start on `A:` and `B:` at power on.

## Cancellation and confirmation

Mount DRAFT again. Check the prompt before deleting its copy of SAMPLE.ASM.

```
cd draft
del sample.asm
```

Check for `A:DRAFT>` before typing `del sample.asm`. Confirm only `A:SAMPLE.ASM` with a fresh `Enter`. Use `dir` to check that DRAFT is empty. Enter `cd work` and then `vol /d draft`. This time VOL can remove the volume. Press `Esc` and use `vol draft` to check that it’s still on the card.

Type `vol /d draft` again. Hold down `Enter` to submit the command. Release the key and check that VOL still awaits confirmation. Check the name, then press `Enter` again. After Tecos restarts, use `vol draft` to check that DRAFT has gone and `cd b:` to check that BIGWORK is still on `B:`.

The gap where DRAFT sat can hold another 2 MiB volume. Enter `vol /n scratch` and confirm it. Power cycle, then check `vol scratch` and `vol bigwork`. After a power cycle, STORE is back on `B:`, so BIGWORK shows `8M none`. To check the original example, mount ASM on `A:`, type `type sample.asm`, press `Esc` to stop the listing and enter `cd work`.

## An interrupted change

VOL reads back the updated volume table after writing it. The starter card has a single copy of that table. A power cut during the write can damage it. If VOL reports possible damage and the files are still readable, copy them off before restarting. Keep the earlier backup separate.

Switch off and [save and compare a whole-card image](../tec-os/06-cards-on-the-pc.md#a-copy-before-a-change) as `check.img` in a new folder. Put the suspect card aside. If no earlier good backup is available, keep the card and its image intact and stop. [Restore the earlier good backup to a spare card](../tec-os/06-cards-on-the-pc.md#writing-the-physical-card) of the same size. Run both the write and comparison commands from the folder holding the good `backup.img`. Use that file for both commands, never `check.img`. If the spare matches, put it in the board and reset. Check the volumes with `vol` and the files with `dir`.

Type `cd draft` and `cd b:bigwork` after restoring the backup. Check that `dir a:` lists `SAMPLE.ASM` and that `cd b:` shows BIGWORK.

<!-- Restore and mounts rechecked on emulated starter 164, 29 December 2026. Earlier lesson checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
