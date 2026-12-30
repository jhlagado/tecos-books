---
title: Two project volumes
parent: VOL
nav_order: 18
folio: 18
---

# 18. Two project volumes

The twelve volumes on the starter card occupy all the space available to them in the 31 MiB disk image. Writing the image to a larger SD card leaves the disk layout unchanged. The example uses a 41 MiB image prepared on a computer and written to a spare card. The extra 10 MiB allows room for two new volumes.

## A spare SD card

Put a fresh copy of `starter.img` from the [installation guide](../using/install.md) in a new folder. The first 512 bytes of the image contain a header that records the size of the disk. The following program changes that size and recalculates the checksum Tecos uses to check the header.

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

Open a terminal in that folder. With [Node.js](https://nodejs.org/) installed, run `node practice.mjs`. Check that `vol-practice.img` is exactly 42,991,616 bytes. [Write the image to a spare SD card](../using/install.md#writing-the-starter-card), choosing `vol-practice.img` in place of `starter.img`. This erases the contents of the spare. With the TEC-1G switched off, insert the spare card and switch on.

## Creating the volumes

From `A:WORK>`, enter these commands one at a time.

```
vol /n notes
vol /n bigwork 8
```

For `vol /n notes`, check that the prompt shows NOTES and the default size of 2 MiB. Release `Enter` and press it again to confirm, or press `Esc` to cancel. VOL restarts Tecos after each change. The prompt returns on the startup display. To work on the LCD again, enter `con lcd` there.

Wait for the prompt before entering `vol /n bigwork 8`. Check for BIGWORK and 8 MiB before confirming. Use `vol notes` and `vol bigwork` to check that both volumes are empty and have no drive letters. The card now holds 14 volumes. VOL can create up to 15 on one card.

## A file to reopen

Put NOTES on `A:` and copy an example from ASM. Return `B:` to STORE after the copy.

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

End the listing with `Esc`. Mount BIGWORK on `A:` with `cd bigwork` and check its free space with `dir`. Power cycle with the same card, then put DRAFT on `A:` and BIGWORK on `B:`.

```
cd draft
cd b:bigwork
dir b:
type sample.asm
```

The 8 MiB volume is accessible from either working drive. The copy on DRAFT retains its original filename and should still open after the power cycle. Press `Esc` to finish the listing. Leave these mounts in place for [removing a volume](03-removing-a-scratch-volume.md).

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
