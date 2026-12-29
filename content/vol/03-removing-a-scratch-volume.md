---
title: Removing a scratch volume
parent: VOL
nav_order: 3
nav_group: On the machine
---

# 3. Removing a scratch volume

Use the disposable card from Chapter 2. Check that `cd a:` shows DRAFT and `dir a:` lists `SAMPLE.ASM`. Enter the commands below one at a time. Expect all three deletion attempts to fail. If you see a deletion prompt, press `Esc` to cancel.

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

Type `vol /d draft` again. Hold the `Enter` you use to submit it. When you release the key, check that the deletion still awaits confirmation. Read the name, then press `Enter` afresh. After Tecos restarts, use `vol draft` to check that DRAFT has gone and `cd b:` to check that BIGWORK is still on `B:`.

The gap where DRAFT sat can hold another 2 MiB volume. Try `vol /n scratch` and confirm it. Power cycle, then check `vol scratch` and `vol bigwork`. After a power cycle, STORE is back on `B:`, so BIGWORK shows `8M none`. To check the original example, mount ASM on `A:`, type `type sample.asm`, press `Esc` to stop the listing and enter `cd work`.

## An interrupted change

VOL reads back the updated volume table after writing it. The starter card has a single copy of that table. A power cut during the write can damage it. If VOL reports possible damage and the files are still readable, copy them off before restarting. Keep your earlier backup separate.

[Export the suspect image](../workbench/02-what-travels-in-an-image.md#an-export-and-an-import) and name it `check.img`. The [Tecos source](https://github.com/jhlagado/tecos) includes a card utility called `tecvol`. With Node.js installed, put the image in the top folder of the downloaded source. Open a terminal there and run `node tools/tecvol.mjs verify check.img`. It checks the volume table and file allocation and lists the volumes. If it reports damage, keep the image and recover from your backup. Even a successful check can’t tell you whether the contents of a file are correct.

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
