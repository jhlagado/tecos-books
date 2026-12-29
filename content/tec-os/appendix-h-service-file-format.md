---
title: H. The service file format
parent: Tecos
nav_order: 108
nav_group: "Reference"
---

# Appendix H. The service file format

<!-- Checked against Tecos 414d3e41 and starter 135. The od commands below use the files from npm run media. -->

Use the tables below when inspecting a `.SVC` file on the card.
The loader replaces some header fields as it installs the service.
For a dump of memory after installation, use the resident header in
Chapter 25.
[Write a resident service](14-write-a-resident-service.md) explains authoring.
[Loading and removing services](25-loading-and-removing-services.md) follows
installation and describes the resident header. The GLCD.SVC dump below
connects the file fields to their relocation encoding.

## The file

A `.SVC` file has four parts, in this order:

| Part | Size | Contents |
| --- | --- | --- |
| Header | 25 bytes | The fields below |
| Image | The size at offset 6, less 25 | The service's code and data |
| Dependencies | 9 bytes for each, the count at offset 2 | The records the service needs |
| Relocation data | The size at offset 10 | The gap list |

Relocatable image addresses count from the header's first byte.
The header and image are assembled together for page 0. At installation the loader places them at
a page boundary and adds that page number at each relocation position.
The card stores whole 128-byte records, but trailing record padding lies
outside the relocation data. It is not decoded as another gap.

## The header

Offsets count from zero. Read each two-byte field in little-endian order, low byte first. The loader rejects a file if any check fails.

| Offset | Bytes | Contents | The loader's check |
| ---: | ---: | --- | --- |
| 0 | 1 | The letter `D`, `44h` | Offsets 0 and 1 together are the word `0444h` |
| 1 | 1 | The format, 4 | See offset 0 |
| 2 | 1 | The number of dependencies | The entries, 9 bytes each after the image, end within the records read |
| 3 | 1 | Flags: bit 0 removable. Bit 7 claims `RST 7`. Bits 1 to 6 must be 0 | A claim of `RST 1` to `RST 6` is refused, and an `RST 7` claim is refused while `0038h` holds a `JP` already |
| 4 | 2 | `REMOVE`, from the header's start | From 25 to below the size at offset 6 |
| 6 | 2 | The size of the header and image | The header and image end within the records read |
| 8 | 2 | Extra memory after the image, not cleared | Adding the image size and extra RAM must fit in 16 bits. The loader rounds up to whole pages below the current ceiling. The base must be at least `7A00h` and at or above the memory limit set by the caller |
| 10 | 2 | The size of the relocation data | The data ends within the records read |
| 12 | 3 | Stack bytes added: BDOS, BIOS, CCP | For each stack, subtract the installed services’ declarations from `SVCLIM`. The new declaration must fit in the remaining space |
| 15 | 2 | `INIT`, from the header's start | As `REMOVE` |
| 17 | 8 | The name, padded with spaces | None |

The loader compares the first two bytes, as a word, with `DMAGIC`, which is
`SVCFMT * 256 + 'D'`. `SVCFMT` is 4, from `abi.inc`,
and a file of any other format fails the load.

The source supplies the service's name, flags, extra-memory request and
stack declarations. `TAS` on the card or `makeSvc` on the PC fills the
measured fields and routine offsets:

| Field | Written by |
| --- | --- |
| The letter `D` | The source, as `DB 'D',SVCFMT,0,1` with `abi.inc` included |
| The format | The source. `makeSvc` overwrites it with 4. TAS preserves it |
| The number of dependencies | `makeSvc` writes the count. TAS writes it when `DEPS` exists |
| The flags | The source |
| `REMOVE` and `INIT` | The tool |
| The two sizes | The tool |
| The extra memory | The source |
| The stack bytes | The source |
| The name | The source |

Leave the measured sizes, dependency count and routine-offset fields zero in the
source. Supply `SVCFMT` in the format byte. `makeSvc` overwrites that byte with
its own format value.
The TAS on starter 135 preserves the supplied format byte. It writes the dependency count only when the source defines `DEPS`. Leave the count at zero for a service without dependencies.

## The dependencies

Each 9-byte dependency contains a minimum version followed by an 8-byte
name padded with spaces. Dependencies follow the
image and are not relocated. For each entry the loader searches the
registry for that name at the requested version or later. An absent record
or one below the minimum version rejects the load.
`makeSvc` takes them from its `deps` option and rejects a name of more than 8 bytes.
`TAS` takes them from what follows a label named
`DEPS` in the source, as whole 9-byte entries in `DB`.

## The execution record

`LIVE.SVC` carries an application that Tecos can enter. Its image begins with a 16-byte *execution record* at file offset 25, immediately after the header. The offsets in this table count from the start of that record.

| Offset | Bytes | Contents |
| --- | --- | --- |
| 0 | 2 | `"EX"`, `45h 58h` |
| 2 | 1 | The record's version, 1 |
| 3 | 1 | Bit 0: ready, set by INIT last and cleared by REMOVE first. Bit 1: enter on install, set in the file. Bit 2: remove at the next warm boot, 0 in the file and set by the service at run time. Bits 3 to 7: 0 |
| 4 | 2 | The entry, an offset from the header's start, as INIT and REMOVE are |
| 6 | 8 | The name the service was installed by, written by INIT |
| 14 | 2 | The service's own version, for its own use |

The loader recognises the three signature bytes and checks that the
two entry bytes fit in the image and point inside it. The service
must supply the full 16-byte record. The entry is an offset from the
start of the header. Tecos adds the base address when it enters the
service. A service without a record must avoid the signature at the
start of its image.

When you type `NAME.SVC`, Tecos looks for a ready execution record
with that name and bit 1 set. One match runs directly. Two or more
matches cause an error. With no match, Tecos loads the file. If there
is no execution record or bit 1 is clear, installation ends there.

If the new record requests execution, Tecos looks again for exactly
one ready match. If that fails, it tries to unload the service and
rejects the command. The service can refuse removal.

Text after the filename becomes the command tail. Tecos prepares
page zero as for a `.COM` program. On entry HL holds the entry address
and A holds `FFh` for a startup command or zero otherwise. At warm
boot Tecos checks bit 2 on the lowest resident only. It clears the
bit before attempting removal. A refusal leaves the service installed
with the bit clear.

On starter 135, `od -A x -t x1 -j 25 -N 16 dist/files/LIVE.SVC` gives
`45 58 01 02 29 00 20 20 20 20 20 20 20 20 00 01`. The state byte
`02h` requests execution and the entry offset is `0029h`, or 41.
Count from the start of the file. The 25-byte header and 16-byte
execution record occupy the first 41 bytes, so execution starts
immediately after the record.
The ROM loads `SHELL.COM` as a transient program. It takes no resident
pages.

## The relocation data

Relocation positions are encoded as one-byte gaps. At each fixup the loader adds
the service's base page to an address's high byte. The first gap starts at
header byte 24, immediately before the image. Each later gap starts at the
previous fixup. A gap of 255 moves on 255 bytes with
nothing fixed and the next byte carries on from there. A distance of 255 or more
is therefore written as bytes of 255 and then the rest:

| Fixups, as image bytes | Gap list |
| --- | --- |
| 2 and 9 | `3, 7` |
| 600 | `255, 255, 91` |
| 509 | `255, 255, 0` |

Image byte 0 follows header byte 24, so reaching image byte 600
takes 601 steps. Two skips of 255 leave 91. The byte `91` advances
those last 91 positions and applies the fixup. For image byte 509,
the two skips cover all 510 steps. A final zero applies the fixup
without moving again.

Every position reached by a gap must remain inside the header and image,
below the size at offset 6. This includes the positions reached by a 255
gap. An out-of-bounds position rejects the load.

A first gap of 0 is different: it reaches header byte 24, the final name
byte, so it passes the bounds check. The loader does not reject it.
`makeSvc` produces no such gap because all its fixups lie in the image.
For example, suppose the last name byte is a space (`20h`) and
the base page is `B0h`. A first gap of zero changes the space to
`D0h`. The shell masks bit 7 when displaying the name, so the final
character appears as `P` (`50h`).

## GLCD.SVC

This dump is of the starter card's graphics LCD driver. The first command prints its header and initial image bytes. The second
starts at its relocation data, offset 918.

```sh
od -A x -t x1 -N 48 dist/files/GLCD.SVC
od -A x -t x1 -j 918 dist/files/GLCD.SVC
```

<!-- Tecos 414d3e41, starter 135. Run both od commands above and collapse repeated spaces. -->
```text
0000000 44 04 00 01 67 00 96 03 00 00 55 00 02 00 06 38
0000010 00 47 4c 43 44 20 20 20 20 31 01 56 01 5b 01 fd
0000020 00 a8 00 b7 00 00 00 15 08 00 00 47 4c 43 44 20
0000030
0000396 02 02 02 02 02 02 11 18 0b 09 03 16 08 04 0a 03
00003a6 03 07 03 03 09 04 0c 04 0b 19 03 18 04 06 09 0f
00003b6 13 07 1d 09 0f 05 0b 03 03 09 06 16 04 04 04 03
00003c6 05 07 0a 04 04 04 04 0c 06 06 03 05 09 03 13 03
00003d6 03 05 04 03 05 03 09 05 04 03 09 04 03 06 03 07
00003e6 03 07 06 03 04
00003eb
```

The header's fields are:

| Offset | Bytes | Field |
| ---: | --- | --- |
| 0 | `44 04` | `D` and format 4 |
| 2 | `00` | No dependencies |
| 3 | `01` | Removable, no restart vector claimed |
| 4 | `67 00` | `REMOVE` at offset `0067h` |
| 6 | `96 03` | Header and image, `0396h` or 918 bytes |
| 8 | `00 00` | No extra memory |
| 10 | `55 00` | Relocation data, `0055h` or 85 bytes |
| 12 | `02 00 06` | Two extra BDOS stack bytes, none for BIOS and six for CCP |
| 15 | `38 00` | `INIT` at offset `0038h` |
| 17 | `47 4c 43 44 20 20 20 20` | The name, `GLCD` |

With no dependencies, the 85 relocation bytes follow the 918 bytes
of header and image. The file occupies eight 128-byte records on the
card. The last 21 bytes are padding after the 1,003 bytes of service data.

The image begins at offset 25 with the table passed to `TN_DRVR`
(service 12). Its first three words are `0131h`, `0156h` and `015Bh`.
The first gap of 2 advances from offset 24 to 26, the high byte of
`0131h`. Each of the next five gaps advances to the high byte of the
next word. All 85 gaps mark fixups. The last reaches file offset 645.
A bitmap for the 893 image bytes would take 112 bytes.

The driver reads character rows from the ROM through `TN_GLYPH`
(service 17). Before installing the table, `INIT` checks for ABI
major version 6, a matrix keyboard and a responding panel.
