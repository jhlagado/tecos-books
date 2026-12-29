---
title: Removing a scratch volume
parent: VOL
nav_order: 3
nav_group: On the machine
---

# 3. Removing a scratch volume

Before you remove anything, open the disposable card from Chapter 2 in **Cards** and choose **Export image**. Save the download as `before-delete.img`. Keep it separate from the original `vol-practice.img`, which has no DRAFT or BIGWORK yet.

Return to **Emulator**. Check that `cd a:` shows DRAFT and `dir a:` lists `SAMPLE.ASM`. Enter the commands below one at a time. Expect all three deletion attempts to fail. If you see a deletion prompt, press `Esc` to cancel.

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

In Workbench, choose **Export image** on the suspect card and save it as `check.img`. Leave that card alone. In **Cards**, choose **Import image…** and select `before-delete.img`. Open the new entry and check that DRAFT holds `SAMPLE.ASM` and that BIGWORK is present. Choose **Run in emulator** on that entry. At the prompt, type `cd draft` and `cd b:bigwork` to restore the mounts for this exercise.

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
