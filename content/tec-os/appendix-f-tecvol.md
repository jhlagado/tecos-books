---
title: "F. `tecvol`"
parent: Tecos
nav_order: 106
nav_group: "Reference"
---

# Appendix F. `tecvol`

<!-- Interface checked against Tecos 414d3e41 and starter 135 on 28 December 2026. -->

A card image is a file you can prepare, inspect and copy on a PC before
writing it to a physical card. `tecvol` creates its volumes, checks files
and directories and transfers files in either direction. Its `install`
command performs the separate physical-device write.

The repository command is `node tools/tecvol.mjs`. The package also names it
`tecvol`. Chapter 6 gives working procedures and
recovery precautions. Appendix E defines the container format.

## Common rules

The nine commands have these arguments:

```text
tecvol create IMAGE --volume G2M:SYSTEM:A [--volume G8M:WORK:B:ro] [--align N] [--drives N]
tecvol info IMAGE
tecvol verify IMAGE
tecvol dir IMAGE [DRIVE] [--user N]
tecvol put IMAGE DRIVE FILE [CPMNAME] [--user N] [--text] [--ro] [--sys] [--force]
tecvol get IMAGE DRIVE CPMNAME [OUTFILE] [--user N] [--text]
tecvol era IMAGE DRIVE CPMNAME [--user N] [--force]
tecvol recipe RECIPE.json IMAGE
tecvol install IMAGE DEVICE --yes
```

Options can appear anywhere after the command. An unknown `--` option is a
usage error. Argument parsing checks `--user`, `--align` and `--drives`
before opening or changing an image. Except for
`create` and `recipe`, commands open an existing image and validate its
container first. That validation is separate from the directory checks made
by `info` and `verify`.

`DRIVE` selects a volume by drive letter, with or without a colon, then by
label and finally by id. The first matching form wins. A label or id reaches
a volume that has no assigned drive.
There is no CCP program-search fallback in a host file operation.

`--user N` takes one or two decimal digits with a value from 0 to 15.
Without it `put`, `get` and `era` use area 0 while `dir` lists all areas.
A malformed user value stops before the image is opened.

Successful commands exit with status 0. A usage error prints its reason and
the usage line and exits with status 2. An absent file in `era` is a usage
error too. Other failures print `tecvol: ` and the reason and exit with
status 1. `verify` also returns 1 for reported directory problems.

Changes to an image are prepared in memory and validated before replacing
the file. The tool writes a temporary file beside the image and renames it
over the original. A failure before that rename leaves the original image
unchanged. The temporary file is neither reread nor explicitly synchronised
to durable storage. `install` has a different failure boundary because it
writes directly to the device.

Never change a card on the PC while Tecos is using it. Save and close
your files before leaving the program. For `Write pending`, see [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).

After changing a card on the PC, put it back and reset Tecos to clear
cached blocks and allocation maps from the old contents.
Chapter 6 gives the copy-first procedure.

Use a fresh `build/my.img` for this three-volume example. Keep the
four-volume image from Chapter 6 under a separate name. Start with
the prepared `dist/` files and an existing `build/` directory. Run the
commands in order so each step has the files it needs.

## create

`create IMAGE --volume SPEC...` makes an empty image and rejects an output
path that already exists. Each `--volume` adds
one descriptor in the given order:

| Part of `GEOMETRY:LABEL:DRIVE[:ro]` | Meaning |
| --- | --- |
| `GEOMETRY` | `G2M` or `G8M`. An empty field selects `G2M` |
| `LABEL` | Converted to capitals and truncated to 11 characters. Use distinct labels after conversion |
| `DRIVE` | A–C or empty for an unassigned volume |
| `:ro` | Read-only volume |

`tecvol` rejects other flags, including `:wb`. Tecos delays writes
according to the drive selected at the prompt. Descriptor byte 15
is reserved and set to zero ([Appendix E](appendix-e-container-format.md#the-header)).

`--align N` places volumes at multiples of N card blocks. The decimal value must
be from 1 to 16,777,215 and must also be a multiple of 8. The default is 2,048
blocks or 1 MiB. A value outside the decimal range gives a usage error. A value
inside it that is not a multiple of 8 fails container creation with
`alignment must be a multiple of 8 blocks` and status 1.

`--drives N` reserves one to three drive slots at cold boot. Supplying
it or requesting more than eight volumes selects format 1.1. Otherwise
creation uses 1.0. Assign one volume to A. Every assigned drive must fit
within the requested count. A G8M volume on C requires `--drives 3`.
Each payload starts filled with `E5h`, giving an empty CP/M directory
and data area.

This fixture has SYSTEM on A, WORK on B and a read-only ARCHIVE on no drive:

```sh
node tools/tecvol.mjs create build/my.img --volume G2M:SYSTEM:A --volume G8M:WORK:B --volume G2M:ARCHIVE::ro
```

Successful creation prints nothing.

## info and verify

`info IMAGE` prints the container and then every volume:

```sh
node tools/tecvol.mjs info build/my.img
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
container: format 1.0, 26624 blocks (13631488 bytes), 3 volume(s)
  A: SYSTEM      id 1 G2M start 2048 rw 0 file(s), 2080768 bytes free
  B: WORK        id 2 G8M start 6144 rw 0 file(s), 8372224 bytes free
  -: ARCHIVE     id 3 G2M start 22528 ro 0 file(s), 2080768 bytes free
```

The container line gives format, block/byte length and volume count. A
format-1.1 card gives its requested drive count when that field is nonzero. Each volume line gives
drive or `-`, label, id, geometry, start block, protection, file count and
free space. ARCHIVE starts at block 22,528, immediately after WORK.
Each G2M volume has 512 allocation blocks of 4 KiB. Four hold the
directory, leaving 508 for files.

Look for `problem:` at the start of a line reporting a directory fault.
If duplicate allocations or a block beyond DSM prevent a free-space count,
the volume line says `free unknown` and later volumes are still listed.

`verify IMAGE` uses the same report as `info` but returns status 1 when it
finds a directory problem. `info` does not fail solely for those reported
problems. Both commands reject a malformed container before reporting its
volumes. In this header-check example the command returns status 1:

```sh
cp dist/starter.img build/badsum.img
printf 'X' | dd of=build/badsum.img bs=1 seek=25 conv=notrunc status=none
node tools/tecvol.mjs verify build/badsum.img
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
tecvol: header checksum mismatch
```

## dir

`dir IMAGE [DRIVE]` lists A by default. Each line gives user area, filename and
record-rounded byte length. `R/O` and `SYS` mark file attributes.
CP/M records are 128 bytes long, so the listing includes any padding.
On a fresh card A:WORK and B:STORE are empty. List SYSTEM on C:.

```sh
node tools/tecvol.mjs dir dist/starter.img C
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
<!-- Earlier output
```text
 0 BASC.COM        24704
 0 BASC.RTL        15744
 0 BASIC.COM       25216
 0 CMDR.COM        12544
 0 CMDR.EXT          128
 0 CMDR.MNU          256
 0 CMDRHELP.HLP      768
 0 GLCD.SVC         1024
 0 HELP.COM          768
 0 HELP.TXT         3840
 0 HEX.COM          1152
 0 LIVE_DBG.SVC    13696
 0 LIVE_DSK.SVC    10496
 0 LIVE_ED.SVC      8448
 0 LIVE_OV1.SVC     3200
 0 LIVE_OV2.SVC     3328
 0 LIVE_OV3.SVC     2432
 0 LIVE_OV4.SVC     3584
 0 LIVE_SAV.SVC    12800
 0 LIVE.HLP         6272
 0 LIVE.SVC          768
 0 LIVEX.COM       12928
 0 MON3.SVC         3200
 0 SHELL.COM        6656
 0 STARTUP.CMD       128
 0 TAS.COM         12032
 0 TED.COM         14464
 0 UNZIP.COM        5120
 0 VDP.SVC           896
 0 VOL.COM          2560
 0 XFER.COM         1408
 0 ZIP.COM          2176
```
-->
<!-- Tecos 9657e636, starter 164: host-tool output of the command above. -->
```text
 0 BASC.COM        24704
 0 BASC.RTL        15744
 0 BASIC.COM       25344
 0 CMDR.COM        12544
 0 CMDR.EXT          128
 0 CMDR.MNU          256
 0 CMDRHELP.HLP      768
 0 GLCD.SVC         1024
 0 HELP.COM          768
 0 HELP.TXT         3840
 0 HEX.COM          1152
 0 LIVE_DBG.SVC    13696
 0 LIVE_DSK.SVC    10496
 0 LIVE_ED.SVC      8448
 0 LIVE_OV1.SVC     3200
 0 LIVE_OV2.SVC     3328
 0 LIVE_OV3.SVC     2432
 0 LIVE_OV4.SVC     3584
 0 LIVE_SAV.SVC    12800
 0 LIVE.HLP         6272
 0 LIVE.SVC          768
 0 LIVEX.COM       12928
 0 MON3.SVC         3200
 0 SHELL.COM        6656
 0 STARTUP.CMD       128
 0 TAS.COM         12032
 0 TED.COM         14464
 0 UNZIP.COM        5120
 0 VDP.SVC           896
 0 VOL.COM          2560
 0 XFER.COM         1408
 0 ZIP.COM          2176
```

Divide the size of `SHELL.COM` by 128 to get its length in records.
Here 6,656 bytes occupy 52 records. `STARTUP.CMD` contains
`VDP.SVC`, `GLCD.SVC` and `WELCOME`, one per line.

## put

`put IMAGE DRIVE FILE [CPMNAME]` copies a PC file to the selected volume.
The card name is `CPMNAME` or the capitalised PC basename. The host validates
that name as an 8.3 spelling.

A file of the same name in the same area is replaced unless its read-only
attribute blocks the operation. `--force` overrides that file attribute but
never a read-only volume. Insufficient data blocks or directory entries stop
the copy before the image is replaced.

Binary files are padded with zero bytes to complete their final record. `--text`
converts LF and CR LF endings to CR LF, appends `^Z` and pads with `^Z`. `--ro`
and `--sys` set the two file attributes and `--user N` selects the destination
area. These
commands make a text file and copy the prepared binaries:

```sh
printf 'hello\nworld\n' > build/hello.txt
node tools/tecvol.mjs put build/my.img A build/hello.txt --text
node tools/tecvol.mjs put build/my.img A dist/files/SHELL.COM
node tools/tecvol.mjs put build/my.img B dist/files/TAS.COM --user 3
```

Copying to the read-only volume fails without changing the image:

```sh
node tools/tecvol.mjs put build/my.img ARCHIVE build/hello.txt
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
tecvol: volume is read-only
```

The invalid user value is rejected with status 2 before opening the image:

```sh
node tools/tecvol.mjs put build/my.img A build/hello.txt --user 1.5
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
tecvol: --user "1.5": a user number 0 to 15
usage: tecvol create|info|verify|dir|put|get|era|recipe|install ... (see tools/tecvol.mjs)
```

## get

`get IMAGE DRIVE CPMNAME [OUTFILE]` extracts a file into OUTFILE or writes
its bytes to standard output when no output path is supplied. Without `--text`
it returns whole records, including padding. With it extraction stops at
the first `^Z` and converts CR LF to LF.

Each directory entry supplies records only through its recorded extent/count.
Records not held by an entry remain zero, including holes from sparse random
writes. A block number above DSM is damaged metadata. Extraction then fails
with status 1 before writing an output file, with the filename, extent, entry
and block in the error.

```sh
node tools/tecvol.mjs get build/my.img A HELLO.TXT --text
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
hello
world
```

## era

`era IMAGE DRIVE CPMNAME` erases the file in area 0 or the area given by
`--user`. An absent name gives usage status 2. A read-only file fails with
status 1 unless `--force` is supplied. The volume itself must be writable.

```sh
node tools/tecvol.mjs era build/my.img B TAS.COM
node tools/tecvol.mjs era build/my.img B TAS.COM --user 3
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
tecvol: TAS.COM not found
usage: tecvol create|info|verify|dir|put|get|era|recipe|install ... (see tools/tecvol.mjs)
```

The first command searches area 0, where TAS is absent. The second erases
its area-3 copy and prints nothing. The next sequence separately exercises
the file's read-only attribute:

```sh
node tools/tecvol.mjs put build/my.img B build/hello.txt NOTE.TXT --ro
node tools/tecvol.mjs put build/my.img B build/hello.txt NOTE.TXT
node tools/tecvol.mjs era build/my.img B NOTE.TXT
node tools/tecvol.mjs era build/my.img B NOTE.TXT --force
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
tecvol: 0/NOTE.TXT is read-only
tecvol: 0/NOTE.TXT is read-only
```

The middle two operations fail without changing the image. The last erases
NOTE.TXT with `--force`.

## recipe

`recipe RECIPE.json IMAGE` constructs an image from the
`tecos-file-recipe-v1` JSON schema. A recipe lists volumes and components
separately. The top-level `drives` field requests the drive count. Each
volume specifies its geometry, label, `mount` and optional `readOnly`.
Tecos buffers writes on the logged drive, so a `writeBehind` field is
refused. Each component lists files with `name`, `url`, `bytes` and
`sha256`. The default `drive` is A and the default `user` is 0.
Unlike `create`, this command can replace an existing output image.

An `http://` or `https://` URL is fetched from that address. A relative
file path is resolved from the recipe's directory. Each fetched component
must match its size and SHA-256 before placement. Read-only volume flags
are applied after the files are written. The web page uses the same recipe function
for New starter card.

`npm run media` prepares `dist/starter.recipe.json` and its image.
[Chapter 27](27-build-the-rom-and-media.md) explains how to build them.
To check a reconstructed image, compare its SHA-256 with the original.

```sh
node tools/tecvol.mjs recipe dist/starter.recipe.json build/book-fresh.img
sha256sum build/book-fresh.img dist/starter.img
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
<!-- Earlier output
```text
a92cbc37b5f7123e1219b8b7871d62df62c113bab2a4fd19f3131fe3012b3b0e  build/book-fresh.img
a92cbc37b5f7123e1219b8b7871d62df62c113bab2a4fd19f3131fe3012b3b0e  dist/starter.img
```
-->

The two hashes should match. The recipe fixes the order and placement
of the files and the fill bytes. If the hashes differ, check that the
recipe and all its input files came from the same build.

## install

**Check the device name and back up the card before running this command.**
`/dev/rdiskN` below stands for the removable card. Choosing the PC’s
own disk would overwrite it.

`install IMAGE DEVICE --yes` validates the image as a container, opens the
device and writes from offset 0. Without `--yes` it gives a usage error.

```sh
node tools/tecvol.mjs install dist/starter.img /dev/rdiskN --yes
```

`/dev/rdiskN` is a placeholder for the identified removable card's raw Mac
device. A Linux device may have a name such as `/dev/sdX`. Check its identity
and capacity and unmount its filesystems before writing. Opening it usually
requires administrator rights. `--yes` authorises the overwrite, not device
identification or a backup. The tool does not check whether the named device
is the intended card. Naming the PC's disk overwrites that disk instead.

The original device contents are overwritten during installation. An
interruption can therefore leave a partial card. The temporary-file
replacement used for image edits cannot protect this direct write.
Chapter 6 gives the backup and physical transfer procedure.

## The worked card

After the last `era` command, check that A holds just `HELLO.TXT` and `SHELL.COM`.

```sh
node tools/tecvol.mjs dir build/my.img A
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: host-tool output of the command above. -->
```text
 0 HELLO.TXT         128
 0 SHELL.COM        6656
```

The same card's Tecos capture reads the text and lists all volumes:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card build/my.img DIR 'TYPE HELLO.TXT' CD. Complete captured console transcript. -->
```text
Tecos 0.1 for TEC-1G
A: SYSTEM
B: WORK

A:SYSTEM>DIR
HELLO.TXT        128
SHELL.COM       6656
2 files, 6784 bytes
2068480 free on A:SYSTEM
A:SYSTEM>TYPE HELLO.TXT
hello
world

A:SYSTEM>CD

SYSTEM      A: 2 MiB
WORK        B: 8 MiB
ARCHIVE     2 MiB
A:SYSTEM>
```

On cold boot Tecos loads `SHELL.COM` from SYSTEM. Without arguments,
`CD` lists all three volumes. ARCHIVE has no drive letter.
