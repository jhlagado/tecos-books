---
title: E. The container format
parent: Tecos
nav_order: 105
nav_group: "Reference"
---

# Appendix E. The container format

<!-- Checked against Tecos 414d3e41 and starter 135. Starter image SHA-256 f1fc0027df9dbfc39ce959ede5015ebebe3959f4b3e6b407d53602461056a534. -->

Start at block 0 to locate a volume in a card image. Read the volume
count from the header, then find the volume’s descriptor. It gives
the starting block, length and geometry. For a rejected card, look up
the mount error under [The checks and their codes](#the-checks-and-their-codes).
[Cards on the PC](06-cards-on-the-pc.md) explains image operations and
[Card blocks and volumes](18-card-blocks-and-volumes.md) follows mounting.

`format/format.json` defines the fields and geometries. The build generates
`src/gen/format.asm` and `src/gen/geom.asm` from it. These are build outputs,
not tracked source files. The host container module and `tecvol` read the
same definition through `tools/lib/format.mjs`. All multibyte numbers are
little-endian. Each block is 512 bytes and its number counts from the
container's start. `tecvol install` puts that start at the card's block 0.

## The header

The first 128 bytes of starter 135 contain the header fields and the
descriptors for the three drives mounted at cold boot.

```sh
od -A x -t x1 -N 128 dist/starter.img
```

```text
000000 54 45 43 4f 53 56 4f 4c 01 01 00 02 20 00 0c 00
000010 00 f8 00 00 8b 31 03 00 00 00 00 00 00 00 00 00
000020 01 00 00 00 00 08 00 00 00 10 00 00 03 00 00 00
000030 57 4f 52 4b 20 20 20 20 20 20 20 00 00 00 00 00
000040 02 00 00 00 00 18 00 00 00 10 00 00 03 00 01 00
000050 53 54 4f 52 45 20 20 20 20 20 20 00 00 00 00 00
000060 03 00 00 00 00 28 00 00 00 40 00 00 04 00 02 00
000070 53 59 53 54 45 4d 20 20 20 20 20 00 00 00 00 00
000080
```

The dump shows hexadecimal offsets down the left. The next table uses
decimal offsets. For example, offset 16 is the start of row `000010`.
Read `00 f8 00 00` with the low byte first to get `0000F800h`, or
63,488 blocks. The field names come from `header` in `format/format.json`.

| Offset | Bytes | Field | Starter card |
| ---: | ---: | --- | --- |
| 0 | 8 | Magic, `TECOSVOL` | `TECOSVOL` |
| 8 | 1 | Major version, 1 | 1 |
| 9 | 1 | Minor version, 0 or 1 | 1 |
| 10 | 2 | Header bytes, 512 | `0200h` |
| 12 | 2 | Descriptor bytes, 32 | `0020h` |
| 14 | 2 | Number of volumes | 12 |
| 16 | 4 | Container length in blocks | `0000F800h`, 63,488 |
| 20 | 2 | Checksum | `318Bh` |
| 22 | 1 | Drive count in 1.1, 0 to 3. Reserved in 1.0 | 3 |
| 23 | 2 | Table sum in 1.1. Reserved in 1.0 | 0 |
| 25 | 7 | Reserved, 0 | 0 |
| 32 | 32 each | The first 15 volume descriptors | 12 |

The header checksum covers all 512 bytes of block 0 except its own two bytes. It
is a 16-bit sum, including the descriptors as well as the header fields.
A change anywhere in block 0 therefore needs
a new checksum. The ROM reads 32 bytes at a time from a line in the block cache,
sums the whole block and subtracts the two checksum bytes.

A card's minor version sets three things. A 1.0 card has no drives field and
no table sum and `tecvol` gives it at most 8 volumes. A 1.1 card may have up
to 127, may give a number of drives and has the table sum.
`tecvol create` makes a 1.1 card when it is given more than 8 volumes or
`--drives` and a 1.0 card otherwise. The ROM rejects a 1.0 card of more than
8 volumes with code `24h`. It treats any minor
version other than 0 as 1.1.

## The volume descriptor

Each descriptor is 32 bytes (`format/format.json`, `descriptor`):

| Offset | Bytes | Field |
| ---: | ---: | --- |
| 0 | 4 | Volume id: not 0 and different from every other volume's |
| 4 | 4 | Start block: not 0, a multiple of 8 |
| 8 | 4 | Length in blocks: the geometry's payload exactly |
| 12 | 1 | Geometry id: 3 for G2M, 4 for G8M |
| 13 | 1 | Flags: bit 0 read-only. Other bits 0 |
| 14 | 1 | Drive: 0 to 2 for A to C, `FFh` for none |
| 15 | 1 | Reserved: written zero, never read |
| 16 | 11 | Label, ASCII, padded with spaces |
| 27 | 5 | Reserved, 0 |

The first three descriptors on the starter card have clear read-only
flags. The remaining nine volumes start unmounted.

| Offset | Volume id | Label | Drive | Start block | Length in blocks | Geometry |
| ---: | ---: | --- | --- | ---: | ---: | --- |
| `20h` | 1 | `WORK` | A: | `0800h` (2,048) | 4,096 | G2M |
| `40h` | 2 | `STORE` | B: | `1800h` (6,144) | 4,096 | G2M |
| `60h` | 3 | `SYSTEM` | C: | `2800h` (10,240) | 16,384 | G8M |

The drive byte sets the initial assignment at cold boot. The volume id
stays with a volume when its drive assignment changes. A: and B: can
each mount G2M or G8M, and unmounted descriptors can use either geometry.
A G8M assignment to C: requires a drive count of 3 and makes that volume
the fixed system volume. The ROM keeps it mounted when A: and B: change.
The label is independent of the system role. On a card without a fixed
C:, the system search uses A:. A G2M volume on C: leaves that search on A:.

Writers set reserved byte 15 to zero. The ROM and host validator ignore
it. [Chapter 19](19-cache-and-persistence.md) describes the write policy.

`tecvol create` starts the first volume at block 2,048, 1 MiB into the
card. Each later volume starts at the first multiple of 2,048 at or after
the previous volume's exclusive end. Use `--align` to specify a different
positive multiple of 8 blocks. An empty geometry field such as `:WORK:A`
selects G2M. Each payload starts filled with `E5h`, giving it an empty
CP/M directory.

## The table beyond block 0

Block 0 holds the header and descriptors 0 to 14, at offsets 32 to 511. A 1.1
card with more than 15 volumes goes on in blocks 1 to 7, 16 descriptors to a
block. With block 0's 15 that gives the limit of 127.
Count descriptors from zero. Descriptor 15 starts block 1 and
descriptor 31 starts block 2. For `i` of 15 or more, descriptor `i` is in block `1 + floor((i − 15) / 16)`, at
`32 × ((i − 15) mod 16)` within it. No volume can start below block 8 so
blocks 1 to 7 remain outside every volume, whether or not the table uses
them.

The table sum at header offset 23 is the 16-bit sum of every byte in the
descriptor blocks after block 0, including their unused bytes.
The ROM reads `floor(count / 16)` such
blocks. With 15 descriptors in block 0, that is the number needed for the
remaining descriptors. When those blocks exist, a
sum difference gives `25h`.

With 15 or fewer descriptors the ROM skips this comparison entirely.
The host validator still compares the stored table sum with the computed
sum of zero so a 1.1 image must store zero in that field when its table
fits in block 0.

## The checks and their codes

The ROM's `MOUNT` checks the header before walking the descriptors in
table order. It mounts each assigned volume as its descriptor passes.
The first failure stops the walk and unmounts every drive mounted so far.
Cold boot prints the error code at the diagnostic
prompt described in [Chapter 28](28-diagnose-the-machine.md). The table
below follows the check order so the same code appears more than once.

| Code | Check |
| --- | --- |
| `20h` | Block 0 can't be read |
| `21h` | The first 8 bytes are not `TECOSVOL` |
| `22h` | The major version is not 1 |
| `23h` | The header bytes are not 512 or the descriptor bytes not 32 |
| `24h` | The number of volumes is 0, more than 8 on a 1.0 card or more than 127 |
| `25h` | The checksum differs |
| `23h` | 1.1: the drives field is more than 3 |
| `20h` | A table block can't be read during the table sum check |
| `25h` | 1.1 with descriptors beyond block 0: the table sum differs |
| `20h` | A descriptor block can't be read during the descriptor walk |
| `26h` | A volume's id is 0, a flag other than read-only is set, the geometry is unknown, the length differs from the geometry's, the start is zero or unaligned, or G8M is assigned to C: without a drive count of 3 |
| `28h` | A volume starts before the end of the one before it in the table |
| `27h` | The exclusive end exceeds `FFFFFFFFh` or the container length or a standard-capacity card's last volume block exceeds `7FFFFFh` |
| `29h` | A drive byte is neither `FFh` nor 0 to 2, the drive is past the number the drives field gives or two volumes name one drive |
| `2Ah` | No volume is on drive A |

A volume must begin at or after the previous volume's exclusive end.
Both format versions require this ascending, nonoverlapping order.
An out-of-order or overlapping descriptor produces `28h`. `tecvol` applies
the same check to every card.

A nonzero drive count N permits assignments from A: through the Nth
drive. A count of zero permits all three drive letters, as in 1.0.
The fixed system role has the additional requirement of a drive count of
3. This example creates a card with an 8 MiB working volume and a fixed
system volume.

```sh
node tools/tecvol.mjs create work.img --drives 3 --volume G8M:WORK:A --volume G2M:STORE:B --volume G8M:SYSTEM:C
node tools/tecvol.mjs verify work.img
```

The host validator also requires the following.

| Requirement | Applies to |
| --- | --- |
| A zero table sum when all descriptors fit in block 0 | 1.1 |
| Distinct volume ids | All images |
| Unique labels | 1.1 |
| An image at least as long as the declared container length | All images |

The ROM allows duplicate ids and labels. Both validators ignore reserved
bytes. The ROM checks the last payload block against the addressing limit
for byte-addressed cards. An image validator has no card addressing mode
to check. A payload beyond the physical card can fail when accessed.

## The geometries

Both geometries use 128-byte records and 64 records per track. Record
`r` starts at byte `128 × r` in the payload, so four records share a
512-byte card block. Both have zero reserved tracks and no sector skew
or directory check vector.

| Id | Name | Payload | Card blocks | Allocation block | Directory entries | Allocation vector |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 3 | G2M | 2 MiB | 4,096 | 4 KiB | 512 | 64 bytes |
| 4 | G8M | 8 MiB | 16,384 | 4 KiB | 512 | 256 bytes |

Geometry ids 1 and 2 are retired. The ROM and host tools accept ids 3 and
4.

The build emits the following disk parameter blocks as `DPB` and
`DPB8M` in `src/gen/geom.asm`. The ROM selects the block and checks the
payload length by geometry id.

| Field | G2M | G8M | Meaning |
| --- | ---: | ---: | --- |
| SPT | 64 | 64 | Records per track |
| BSH | 5 | 5 | Allocation block shift, giving 128 × 2^BSH bytes |
| BLM | 31 | 31 | Allocation block mask, 2^BSH − 1 |
| EXM | 1 | 1 | Extent mask |
| DSM | 511 | 2,047 | Highest allocation block number |
| DRM | 511 | 511 | Highest directory entry number |
| AL0 | `F0h` | `F0h` | Directory allocation mask for the first four blocks |
| AL1 | 0 | 0 | Remaining directory allocation mask bits |
| CKS | 0 | 0 | No check vector |
| OFF | 0 | 0 | No reserved tracks |

Each directory contains 512 entries of 32 bytes and occupies the first four
allocation blocks, a total of 16 KiB.

The allocation vector uses one bit per allocation block. Its size is
`floor(DSM / 8) + 1` bytes. With a declared drive count, cold boot sizes the
working slots for the largest working volume in the table, including
unmounted volumes. The fixed C: slot uses 256 bytes. The starter reserves
384 bytes for its three allocation vectors. A G8M working volume on a card
with fixed C: brings this to 768 bytes. With a drive count of zero, cold
boot allocates vectors for mounted drives only.
