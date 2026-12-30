---
title: Managing volumes
parent: VOL
nav_exclude: true
folio: 17
---

# 17. Managing volumes

A volume holds files. The `cd` command mounts an existing volume on a drive, making its files available through that drive. The `vol` command lists the volumes on the card and can create, rename or remove a volume.

At `A:WORK>`, type `vol` and press `Enter`. On the starter card the list shows WORK on `A:`, STORE on `B:` and SYSTEM on `C:`. A blank drive column means that the volume is unmounted. Use `Up` and `Down` to look through the list and `Esc` to return to the prompt. The list is for viewing only. Use `cd` to select and mount a volume.

The command `vol asm` reports the file count and available space on ASM even when the volume is unmounted. At `A:WORK>`, `dir` lists the files on WORK and `Esc` closes the list. The command `vol work` gives the totals for that volume. A fresh WORK has 2,032 KB free for files, with the rest of its 2 MB reserved for the directory.

## Space for a new volume

Even an empty `WORK` takes up 2 MB on the card. That space is reserved for the directory and files on WORK. A new volume needs a single stretch of unused space outside all the volumes. The `vol` listing gives the size of each volume but omits its starting position.

The starter image is 31 MB. Its 12 volumes fill the image from the 1 MB mark to the end, and the first MB is reserved for the card layout. On an image of exactly that size, `vol /n notes` reports `Card is too small` before asking for confirmation. NOTES remains absent from the `vol` listing.

The next chapter shows how to [prepare a spare card](two-project-volumes.md) with room for two more volumes. Keep the usual card separate from the practice card.

## Commands and limits

| Command | Result |
| --- | --- |
| `vol ?` | Shows the command forms |
| `vol` | Lists sizes and drives. Scroll with `Up` and `Down`. Press `Esc` to close the list |
| `vol notes` | Shows the drive, size, file count and used and free space for NOTES |
| `vol /n notes` | Creates an empty 2 MB volume |
| `vol /n bigwork 8` | Creates an empty 8 MB volume |
| `vol /r notes draft` | Renames NOTES to DRAFT, even while it’s on a drive |
| `vol /d draft` | Deletes DRAFT if it’s empty and off the drives |

A volume name contains 1 to 11 printable ASCII characters, excluding spaces, `:` and `?`. A name can’t start with `/`. VOL converts lower case to upper case.

For a change, check the name, release the keys and press `Enter` again to confirm or `Esc` to cancel. After a change Tecos restarts with the same volumes on the drives. Update any scripts that use an old name.

## Refusals

| Message or part of it | What to check |
| --- | --- |
| `Not a volume name` | Check the length and characters above |
| `is not on the card` or `already exists` | Use `vol` to check names |
| `Card is too small` | A new volume needs one continuous gap outside the existing volumes. Deleting files inside a volume won’t help. [Make a larger practice image](two-project-volumes.md) |
| `Volume table is full` | VOL can create up to 15 volumes, or eight on format 1.0 cards |
| `Over 15 volumes` | The card format allows up to 127. On a card with more than 15, VOL can list and inspect all of them and rename the first 15 |
| `is protected` | SYSTEM and any fixed system volume on C: are protected |
| `is on drive` | Use `cd` to put another volume on that drive before deleting this one |
| `starts on drive` | VOL protects the startup volumes, WORK and STORE on the starter card |
| `still holds files` | Mount the volume and check its directory. Save any files worth keeping before emptying it |

After a failed write, the next line gives the state of the volume table. `Old table kept` means the change didn’t take effect. `New table is on card` means it did. If VOL reports damage, follow [An interrupted change](removing-a-volume.md#an-interrupted-change).
