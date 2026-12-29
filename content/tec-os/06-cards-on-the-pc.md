---
title: Cards on the PC
parent: Tecos
nav_order: 6
nav_group: "Using the machine"
---

# 6. Cards on the PC

<!-- Checked against Tecos 414d3e41 and starter 135. Captures and host-tool output are rerun with scripts/recapture.py. -->

A card image is a file on the PC holding the card's 512-byte blocks in
order. Workbench imports and exports images and also copies single files
to and from a volume. [Workbench and the SD card](../workbench/index.md)
is the quickest way to do either.

This chapter uses `tecvol`, the command-line tool in the Tecos source. It
suits scripts, custom cards and recovery. [Appendix F](appendix-f-tecvol.md)
gives its full syntax.

## The host tools

`tecvol` needs a clone of the Tecos repository and Node.js 20 or later.
Run the commands from the repository root. The examples also use
`dist/starter.img`. A fresh clone has no `dist` folder until you build the
card as [Chapter 27](27-build-the-rom-and-media.md) describes. An image
exported from Workbench works in its place, though its file sizes and
hashes will differ if you've changed the card.

## A copy before a change

Save your work, leave the program and wait for the prompt before you take
a card out. If you see `Write pending`, follow [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).

**Never change a card on the PC while Tecos is using it.** Tecos keeps
copies of the card's blocks and free-space maps in memory. Reset the
board after you put a changed card back.

A card reader appears on the PC as a device, `/dev/rdiskN` on a Mac or a
name such as `/dev/sdX` on Linux. These are placeholders. Find the
removable card and its capacity with the PC's disk tools and unmount its
filesystems before you read or write it. A raw write goes to the device
you name, even if that is the PC’s own disk.

You may need administrator rights both to read the device with `dd`
and to write it with `tecvol install`. If you see `Permission denied`,
check the device name again and ask the administrator for access to
that card reader before retrying.

The starter card image occupies 63,488 blocks (31 MiB). Choose a new
file name for your backup. The commands below assume that `backup.img`
does not already exist. The first copies the image from the card and
the second checks it.

```sh
dd if=/dev/rdiskN of=backup.img bs=512 count=63488
node tools/tecvol.mjs verify backup.img
```

A custom card may be larger. `info` prints its size in blocks. Keep the
first copy untouched and work on another.

## Files in and out

Keep `backup.img` somewhere safe. For this exercise use a separate file
called `card.img`. If you already have a file by that name, move it
before you begin. The first command will overwrite it.

You’ll put a text file on STORE in a copy of the starter card, list
the volume and read the file back.

```sh
cp dist/starter.img card.img
printf 'A note from the PC.\nSecond line.\n' > note.txt
node tools/tecvol.mjs put card.img B note.txt --text
node tools/tecvol.mjs dir card.img B
node tools/tecvol.mjs get card.img B NOTE.TXT back.txt --text
cmp note.txt back.txt
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
 0 NOTE.TXT          128
```

`cmp` prints nothing when the files match. The size is 128 bytes because
CP/M counts whole records. With `--text`, `put` converts line endings to
CR LF, adds `^Z` and pads the record with `^Z`. `get --text` stops at the
first `^Z` and converts the endings back. Leave the option out for
programs and other binary files.

The volume argument is a drive letter, a label or an id. `ASM` reaches a
volume that has no drive. `put`, `get` and `era` use area 0 unless you add `--user N`.
`dir` lists all areas unless you select one.

Start Tecos with the edited image and type `type b:note.txt`. Check
that both lines appear.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card card.img 'TYPE B:NOTE.TXT'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>TYPE B:NOTE.TXT
A note from the PC.
Second line.

A:WORK>
```

`put` replaces a file of the same name. `put --ro` marks a file read-only
and `put --sys` hides it from `DIR`. `era` erases a file. Both commands
refuse a read-only file unless you add `--force`. Each change is prepared
in a new file that then replaces the image, so a failed command leaves
the old image alone.

## The container and its volumes

`info` shows how the card is divided.

```sh
node tools/tecvol.mjs info dist/starter.img
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
<!-- Earlier output
```text
container: format 1.1, 63488 blocks (32505856 bytes), 12 volume(s), 3 drive(s) wanted
  A: WORK        id 1 G2M start 2048 rw 0 file(s), 2080768 bytes free
  B: STORE       id 2 G2M start 6144 rw 0 file(s), 2080768 bytes free
  C: SYSTEM      id 3 G8M start 10240 rw 32 file(s), 8081408 bytes free
  -: ASM         id 4 G2M start 26624 rw 19 file(s), 1908736 bytes free
  -: BASIC       id 5 G2M start 30720 rw 9 file(s), 1990656 bytes free
  -: CMDR-SRC    id 6 G2M start 34816 rw 46 file(s), 1773568 bytes free
  -: TED-SRC     id 7 G2M start 38912 rw 44 file(s), 1683456 bytes free
  -: TAS-SRC     id 8 G2M start 43008 rw 37 file(s), 1708032 bytes free
  -: BASIC-SRC   id 9 G2M start 47104 rw 217 file(s), 520192 bytes free
  -: UTIL-SRC    id 10 G2M start 51200 rw 52 file(s), 1679360 bytes free
  -: LIVE-SRC    id 11 G2M start 55296 rw 108 file(s), 1163264 bytes free
  -: TECOS-SRC   id 12 G2M start 59392 rw 53 file(s), 1622016 bytes free
```
-->
<!-- Tecos 9657e636, starter 164: host-tool output of the command above. -->
```text
container: format 1.1, 63488 blocks (32505856 bytes), 12 volume(s), 3 drive(s) wanted
  A: WORK        id 1 G2M start 2048 rw 0 file(s), 2080768 bytes free
  B: STORE       id 2 G2M start 6144 rw 0 file(s), 2080768 bytes free
  C: SYSTEM      id 3 G8M start 10240 rw 32 file(s), 8081408 bytes free
  -: ASM         id 4 G2M start 26624 rw 19 file(s), 1908736 bytes free
  -: BASIC       id 5 G2M start 30720 rw 9 file(s), 1990656 bytes free
  -: CMDR-SRC    id 6 G2M start 34816 rw 46 file(s), 1773568 bytes free
  -: TED-SRC     id 7 G2M start 38912 rw 44 file(s), 1683456 bytes free
  -: TAS-SRC     id 8 G2M start 43008 rw 37 file(s), 1708032 bytes free
  -: BASIC-SRC   id 9 G2M start 47104 rw 217 file(s), 516096 bytes free
  -: UTIL-SRC    id 10 G2M start 51200 rw 52 file(s), 1679360 bytes free
  -: LIVE-SRC    id 11 G2M start 55296 rw 108 file(s), 1163264 bytes free
  -: TECOS-SRC   id 12 G2M start 59392 rw 53 file(s), 1622016 bytes free
```

Read the ASM row from the left. The dash means there’s no drive
letter. ASM is volume 4, with layout `G2M`, starting at block 26624.
`rw` means you can read and write it. The last two figures count
files and free bytes. The header specifies three drives. A and B can hold any volume of either size. C holds SYSTEM.

A volume has one of two geometries.

| Geometry | Size | Allocation block | Directory entries | Free when empty |
| --- | --- | ---: | ---: | ---: |
| G2M | 2 MiB | 4 KiB | 512 | 2,080,768 bytes |
| G8M | 8 MiB | 4 KiB | 512 | 8,372,224 bytes |

CP/M transfers 128-byte records. The card transfers 512-byte blocks of
four records. Space is reserved in 4 KiB allocation blocks, so even a
one-line file takes 4 KiB. The directory uses the first 16 KiB of the
volume.

A container can hold up to 127 volumes. [Appendix E](appendix-e-container-format.md)
gives every field in the header and descriptors. The volume itself is an
ordinary CP/M 2.2 directory and data area.

## Preparing a card of your own

`create` makes an image of empty volumes. This card has the drives of a
starter card, with an 8 MiB work volume on A and one spare volume.

```sh
node tools/tecvol.mjs create my.img --volume G8M:WORK:A --volume G2M:STORE:B --volume G8M:SYSTEM:C --volume G2M:SPARE --drives 3
printf 'WELCOME\n' > startup.cmd
node tools/tecvol.mjs put my.img C dist/files/SHELL.COM
node tools/tecvol.mjs put my.img C dist/files/TAS.COM
node tools/tecvol.mjs put my.img C startup.cmd --text
node tools/tecvol.mjs info my.img
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
container: format 1.1, 43008 blocks (22020096 bytes), 4 volume(s), 3 drive(s) wanted
  A: WORK        id 1 G8M start 2048 rw 0 file(s), 8372224 bytes free
  B: STORE       id 2 G2M start 18432 rw 0 file(s), 2080768 bytes free
  C: SYSTEM      id 3 G8M start 22528 rw 3 file(s), 8347648 bytes free
  -: SPARE       id 4 G2M start 38912 rw 0 file(s), 2080768 bytes free
```

Include `SHELL.COM` for the usual command prompt. The other programs are up to
you. Add `:ro` after the drive to protect a whole volume. An 8 MiB work
volume costs 384 bytes of program space, even while it has no drive.
Compare the serial greetings. With the larger WORK volume you have
46,678 bytes free instead of 47,062.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card my.img CD 'DIR C:'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46678 bytes free
A:WORK>CD

WORK        A: 8 MiB
STORE       B: 2 MiB
SYSTEM      C: 8 MiB
SPARE       2 MiB
A:WORK>DIR C:
SHELL.COM       6656
TAS.COM        12032
STARTUP.CMD      128
3 files, 18816 bytes
8347648 free on C:SYSTEM
A:WORK>
```

On the machine, [VOL](../vol/index.md) creates, renames and removes volumes
without a PC.

A recipe is the repeatable form of the same job. It lists the volumes and
the files with their sizes and SHA-256 hashes. `npm run media` writes the
starter card's recipe to `dist/starter.recipe.json`, and the same inputs
always make the same image.

```sh
node tools/tecvol.mjs recipe dist/starter.recipe.json mystarter.img
cmp mystarter.img dist/starter.img
```

## Writing the physical card

`install` copies an image to a device from block 0. It overwrites whatever
is there. Check the device name and your write access before running
`install`. The `--yes` option gives no extra device permissions.

```sh
node tools/tecvol.mjs install my.img /dev/rdiskN --yes
```

Check the device name again before you press Enter. `--yes` confirms the
overwrite but can't tell the right card from the wrong one. An
interrupted write leaves a partial card, so keep the image. Reset the
board after you fit the card.

The card needs room for the whole container. Tecos does not check its
capacity. On a card that is too small, reads and writes past the end fail
with a disk error, perhaps long after the card first mounts. A
standard-capacity card is addressed in bytes and the ROM reaches its first
4 GiB. A volume beyond that limit is refused with code `27h`.

## Recovery after a power cut

Neither CP/M nor Tecos keeps a journal, a log of changes you could
replay after a power cut. A file's data is written
before the directory entry that names it. Once a program has closed a file
without an error, its data has been accepted and the entry follows it.
Work still in memory at the moment of the cut is lost.

A cut during a write can leave a block with old, new or mixed contents. A
directory block holds sixteen entries and any of them can be damaged.

Start with a copy of the card, as above. `verify` looks for these faults
in each volume's directory:

- an allocation block claimed twice
- an allocation block number beyond the volume
- two entries for the same part of a file
- an entry with more than 128 records
- an entry naming blocks beyond the records it describes

It prints each problem and exits with status 1. A directory that passes
can still name a file whose last changes never arrived, so open the files
that matter.

Copy off what you can read with `get`. Then make a fresh card, put the
files on it and keep the first copy until you've checked them. To repair a
card that no longer starts because `SHELL.COM` is missing, see
[Appendix D](appendix-d-error-messages.md#shell-recovery).
