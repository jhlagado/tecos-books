---
title: Two project volumes
parent: VOL
nav_order: 2
nav_group: On the machine
---

# 2. Two project volumes

The starter image is full. Make a larger copy so you can add 2 MiB for NOTES and 8 MiB for BIGWORK. Adding those 10 MiB to the 31 MiB starter gives a 41 MiB practice image. Workbench reads the length from the header at the start of the image. The program below updates that length and recalculates the checksum, the number used to check the header.

## A practice card for Workbench

In [Workbench](https://workbench.tec-os.org/), choose **Cards** and **New starter card**. Export the fresh card before making any changes. Put the exported file in a new folder and name it `starter.img`.

Save the following program as `practice.mjs` in that folder. It checks for a 31 MiB image with 12 volumes, the layout of the starter card, and writes a new image. It leaves the original alone and refuses to overwrite an existing practice card.

```js
import { readFileSync, writeFileSync } from 'node:fs'

const starter = readFileSync('starter.img')
if (starter.length !== 31 * 1024 * 1024 ||
    starter.toString('latin1', 0, 8) !== 'TECOSVOL' ||
    starter.readUInt32LE(16) !== starter.length / 512 ||
    starter.readUInt16LE(14) !== 12)
  throw Error('Use a fresh copy of the starter card')

const card = Buffer.alloc(41 * 1024 * 1024)
starter.copy(card)
card.writeUInt32LE(card.length / 512, 16)
card.writeUInt16LE(0, 20)
const sum = card.subarray(0, 512).reduce((a, b) => a + b, 0)
card.writeUInt16LE(sum & 65535, 20)
writeFileSync('vol-practice.img', card, { flag: 'wx' })
```

Open a terminal in that folder. With [Node.js](https://nodejs.org/) installed, run `node practice.mjs`. Look for `vol-practice.img`, exactly 42,991,616 bytes. In Workbench choose **Cards**, import that file and run the imported card. Keep using this copy for the rest of the lessons.

## Creating the volumes

From `A:WORK>`, enter these commands one at a time.

```
vol /n notes
vol /n bigwork 8
```

For `vol /n notes`, look for NOTES and the default size of 2 MiB. Release `Enter` and press it again to confirm, or press `Esc` to cancel. VOL restarts Tecos after each change. Look for the prompt on the startup display. To work on the LCD again, enter `con lcd` there.

Wait for the prompt before you enter `vol /n bigwork 8`. Check for BIGWORK and 8 MiB before confirming. Use `vol notes` and `vol bigwork` to check that both volumes are empty and have no drive letters. You now have 14 of the 15 volumes VOL can create on one card.

## A file to reopen

Put NOTES on `A:` and copy an example from ASM. Return `B:` to STORE when you finish copying.

```
cd notes
cd b:asm
copy b:sample.asm a:
cd b:store
type sample.asm
```

Press `Esc` to end the listing. Rename NOTES while it is still mounted. Confirm with a fresh `Enter`, then check the new name in the prompt and read the file again.

```
vol /r notes draft
type sample.asm
```

End the listing with `Esc`. Now try BIGWORK on `A:` with `cd bigwork` and check its free space with `dir`. Power cycle with the same card, then put DRAFT on `A:` and BIGWORK on `B:`.

```
cd draft
cd b:bigwork
dir b:
type sample.asm
```

You can check the 8 MiB volume from either working drive. The file you copied to DRAFT should still open under its original filename. Press `Esc` to finish the listing. Leave these mounts in place for [the removal exercise](03-removing-a-scratch-volume.md).

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
