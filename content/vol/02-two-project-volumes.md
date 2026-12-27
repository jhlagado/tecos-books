---
title: Two project volumes
parent: VOL
nav_order: 2
nav_group: On the machine
---

# 2. Two project volumes

NOTES needs 2 MiB and BIGWORK needs 8 MiB. We’ll make a separate 41 MiB practice image from the 31 MiB starter. Workbench reads the length from the card header when it imports a file. We need to change that length and its checksum as well as add the space.

## A practice card for Workbench

In [Workbench](https://workbench.tec-os.org/), choose **Cards** and **New starter card**. Export the fresh card before making any changes. Put the exported file in a new folder and name it `starter.img`.

Save the following program as `practice.mjs` in that folder. It checks that the file matches starter 131, 132 or 133 and writes a new image. It leaves the original alone and refuses to overwrite an existing practice card.

```js
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const starter = readFileSync('starter.img')
const expected = [
  '54d346dc3369a5be337241bab164d553d7c49c277baabaa0be2f334235b52ce9',
  'c620607400b96ef7e122e3aa31d98656aea5e15cf69d5d6c0dcdb4e87a9385b5',
  'f2508ccff1f3db5bd81d96f59b332dafba4ac6e16213359b9af87642c7481eef'
]
if (!expected.includes(createHash('sha256').update(starter).digest('hex')))
  throw Error('Use a fresh copy of starter 131, 132 or 133')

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

Read the name and size in each question. Release the key you used to submit the command, then press `Enter` again to confirm. `Esc` cancels. VOL restarts Tecos after each change. The first command creates a 2 MiB volume and the second an 8 MiB one. Check both with `vol notes` and `vol bigwork`. Both start empty and without drive letters. The card now has 14 volumes. On this format, VOL can create up to 15.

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

_Checked against starter 131 on the emulated TEC-1G, 27 December 2026._
