---
title: Removing a scratch volume
parent: VOL
nav_order: 3
nav_group: On the machine
---

# 3. Removing a scratch volume

DRAFT is on `A:` and holds the copy of SAMPLE.ASM. Before you empty it, try the following commands on the disposable card.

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

Confirm the file deletion with a fresh `Enter`. Check with `dir` that DRAFT is empty, then enter `cd work` and `vol /d draft`. Press `Esc` at the question and check with `vol draft` that DRAFT is still on the card.

Type `vol /d draft` again. Hold the `Enter` you use to submit it. When you release the key, check that the deletion still awaits confirmation. Read the name, then press `Enter` afresh. After Tecos restarts, use `vol draft` to check that DRAFT has gone and `cd b:` to check that BIGWORK is still on `B:`.

The gap where DRAFT sat can hold another 2 MiB volume. Try `vol /n scratch` and confirm it. Power cycle, then check `vol scratch` and `vol bigwork`. After a power cycle, STORE is back on `B:`, so BIGWORK shows `8M none`. To check the original example, mount ASM on `A:`, type `type sample.asm`, press `Esc` to stop the listing and enter `cd work`.

## An interrupted change

VOL reads back the updated volume table after writing it. Starters 131, 132 and 133 have a single copy of that table. A power cut during the write can damage it. If VOL reports possible damage and the files are still readable, copy them off before restarting. Check the image on a PC with `tecvol verify` and keep the offline copy available for recovery.

_Checked against starter 131 on the emulated TEC-1G, 27 December 2026._
