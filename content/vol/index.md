---
title: Managing volumes
parent: VOL
nav_exclude: true
folio: 16
---

# 16. Managing volumes

A volume holds files. On Tecos, `cd` puts an existing volume on a drive so you can work with those files. Use `vol` to see what the card holds and to create, rename or remove a volume.

At `A:WORK>`, type `vol` and press `Enter`. Find WORK on `A:`, STORE on `B:` and SYSTEM on `C:`. A line with `none` names a volume that is on the card and currently has no drive. Press `Space` to continue when the list pauses or `Esc` to return to the prompt.

Try `vol asm`. You can see how many files ASM holds and how much room it has without mounting it. Then compare `dir` and `vol work`. Both concern the files inside WORK. A fresh WORK has 2,032 KiB free for files, with the rest of its 2 MiB reserved for the directory.

## Space for a new volume

Even an empty `WORK` takes up 2 MiB on the card. You can put files in that space. For a new volume you need a single stretch of unused space outside all the volumes. Run `vol` to see the size of each volume. The list doesn’t show where each volume starts on the card.

The starter image is 31 MiB. Its 12 volumes fill the image from the 1 MiB mark to the end, and the first MiB is reserved for the card layout. On an image at that exact length, try `vol /n notes`. You’ll see `Card is too small` before any confirmation question. Run `vol` again and check that NOTES is absent.

The next chapter shows how to [prepare a spare card](02-two-project-volumes.md) with room for two more volumes. Keep your usual card separate.

## Commands and limits

| Command | Result |
| --- | --- |
| `vol ?` | Show the command forms |
| `vol` | List sizes and drives. Press any key to continue or `Esc` to stop |
| `vol notes` | Show the drive, size, file count and used and free space for NOTES |
| `vol /n notes` | Create an empty 2 MiB volume |
| `vol /n bigwork 8` | Create an empty 8 MiB volume |
| `vol /r notes draft` | Rename NOTES to DRAFT, even while it’s on a drive |
| `vol /d draft` | Delete DRAFT if it’s empty and off the drives |

Use 1 to 11 printable ASCII characters. Leave out spaces, `:` and `?`. A name can’t start with `/`. VOL converts lower case to upper case.

For a change, check the name, release the keys and press `Enter` again to confirm or `Esc` to cancel. After a change Tecos restarts with the same volumes on the drives. Update any scripts that use an old name.

## Refusals

| Message or part of it | What to check |
| --- | --- |
| `Not a volume name` | Check the length and characters above |
| `is not on the card` or `already exists` | Use `vol` to check names |
| `Card is too small` | A new volume needs one continuous gap outside the existing volumes. Deleting files inside a volume won’t help. [Make a larger practice image](02-two-project-volumes.md) |
| `Volume table is full` | VOL can create up to 15 volumes, or eight on format 1.0 cards |
| `Over 15 volumes` | The card format allows up to 127. On a card with more than 15, VOL can list and inspect all of them and rename the first 15 |
| `is protected` | Leave SYSTEM and any fixed system volume on C: alone |
| `is on drive` | Use `cd` to put another volume on that drive before deleting this one |
| `starts on drive` | Keep the startup volumes, WORK and STORE on the starter card |
| `still holds files` | Mount the volume and check its directory. Save any files you need before emptying it |

For a failed write, read the next line. `Old table kept` means the change didn’t take effect. `New table is on card` means it did. If VOL reports damage, follow [An interrupted change](03-removing-a-scratch-volume.md#an-interrupted-change).
