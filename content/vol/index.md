---
title: VOL
has_children: true
nav_exclude: true
---

# Managing volumes with VOL

A volume holds files. On Tecos, `cd` puts an existing volume on a drive so you can work with those files. Use `vol` to see what the card holds and to create, rename or remove a volume.

Start with a fresh copy of the starter card at `A:WORK>`. Keep a clean copy offline and use only disposable cards or images for the exercises. The first lesson uses the starter image at its original length. The next two need at least 10 MiB beyond the existing volumes. Chapter 2 includes a short Node.js program to make a larger copy on your computer.

1. [Room on the card](01-room-on-the-card.md)
2. [Two project volumes](02-two-project-volumes.md)
3. [Removing a scratch volume](03-removing-a-scratch-volume.md)

## Commands and limits

| Command | Result |
| --- | --- |
| `vol ?` | Show the command forms |
| `vol` | List sizes and drives. Press `Space` for more or `Esc` to stop |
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
