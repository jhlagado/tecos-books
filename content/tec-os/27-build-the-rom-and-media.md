---
title: Build the ROM and media
parent: Tecos
nav_order: 27
nav_group: "Inside Tecos"
---

# 27. Build the ROM and media

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

You can build the Tecos ROM in two places. The starter card carries the ROM's
sources and TAS builds them on the TEC-1G itself. The Tecos repository on a PC
builds the same ROM and also makes the starter card. Unchanged sources give the
same 16,384 bytes either way.

To get the finished ROM, open [Workbench](https://workbench.tec-os.org/)
and choose **Card → Download Tecos ROM**. The file `tecos.bin` contains
the same 16,384 bytes as `TECOS.ROM` built from the unchanged sources on
the matching starter card. **Export image** saves the SD card separately.

The first section below needs only the machine. The rest of the chapter
describes the PC build and the checks it makes.

## Build the ROM on the TEC-1G

TECOS-SRC holds the ROM source files. Start on drive A: and put
TECOS-SRC on that drive so you can read the build instructions.

```text
CD A:TECOS-SRC
TYPE README.TXT
```

`ROM.ASM` lists the parts in order and says what each does. `BOOT.ASM` follows
Tecos as it starts and `SERVICES.ASM` holds the ROM calls. The guide's first
change is a small one. Only the serial terminal prints `[more]` when a listing
pauses. Open `TEXT.ASM` with `TED TEXT.ASM` and change `[more]` to `[MORE]` on
line 20. Leave the rest of the line alone. Save with `Ctrl+S`, quit with `F10`
and type:

```text
BUILD
```

The build takes about three minutes and leaves `TECOS.ROM` on the volume. It
ends with `Not the ROM in use`, because this ROM is now your own. You can try it in Workbench
as soon as the prompt returns.

### Try the change in Workbench

Choose **Load ROM…** and **Boot TECOS.ROM from card**. Workbench saves the
card and starts a copy. The button now reads **ROM: TECOS.ROM**. You can
also choose a 16 KiB Tecos `.bin` or `.rom` file from your computer.

Type `CON TTY`. Click the serial terminal and type `TYPE C:HELP.TXT`.
The first pause should say `[MORE]`. Press the space bar for another
page or `Q` to return to the prompt.

Reset and Power cycle keep your ROM. Choose **ROM: TECOS.ROM** and
**Restart this card with the supplied ROM** to try the same command with
the original ROM. Select `con tty` again if necessary, then type
`type c:help.txt` in the serial terminal. Look for `[more]` and press
`Q` to finish. While your ROM runs, use
Tecos to edit files on the copy. The Files page allows changes again
after you restore the supplied ROM or power off.

Choose the original card to go back to your source. Changing cards or
reloading Workbench restores the supplied ROM. The copy stays in Cards.
On the original card, put TECOS-SRC on A: again. Open `ted text.asm`,
restore `[more]` on line 20, save with `Ctrl+S` and quit with `F10`.
Run `build` again. The build then ends with `Same as this ROM`.

### The ROM chip

**BUILD makes `TECOS.ROM` but does not install it.** The file is the 16 KiB
image for a ROM chip mapped at `C000h`. Nothing on the card writes it to the
board and the ROM in use does not change. To run it, copy the file to a PC and
program a chip or load the image into an emulator. Keep a working ROM chip
before you try a new one.

`CLEAN` deletes what BUILD made. If your changes take the ROM past 16 KiB, the
build stops and leaves no `TECOS.ROM`. The PC build checks more placement rules
than the card does, so build a larger change there too before you program a
chip for everyday use.

Tecos is free software under the GNU General Public License, version 3 or
later. You can change it and give it away. Give your sources with it.

### Assembling the raw ROM directly

On TECOS-SRC, type this command to assemble the ROM on the machine.

```text
TAS TECOS.ASM TECOS.BIN
```

For Intel HEX output, give `TECOS.HEX` as the second name instead. The binary
`.BIN` image runs from `C000h` to the last byte of code and is stored on the
card in whole 128-byte CP/M records, whereas `.HEX` writes ASCII Intel HEX
records representing the same bytes.

`WSBASE.ASM` sets the starting address of the resident workspace in RAM,
`RAM.ASM` reserves workspace addresses with `BSS` without emitting bytes and
`ORG $C000` in `RESET.ASM` starts the ROM image. If you add workspace bytes
before `ShBlk`, lower `WSBASE` by the same amount first. TAS stops with
`BSS overlap` if the layout crosses a fixed address.

When you want the full 16 KiB Workbench image padded with `FFh`, run `BUILD`.
`BUILD.CMD` invokes `MAKEROM` and `PACK` to produce `TECOS.ROM` and compare it
against the ROM in use:

```text
C:TAS MAKEROM MAKEROM.COM &MAKEROM /D &C:TAS PACK PACK.BIN &MAKEROM /P
```

`BUILD` ends with `Same as this ROM` when the sources are unchanged, or
`Not the ROM in use` when your edit changed the output.

## Prepared tools and selected assembler

Node.js 20 or later runs the PC tools and `npm ci` installs the locked
dependencies. [Chapter 6](06-cards-on-the-pc.md) supplies the setup for card
tools. Building the ROM also needs one pinned program from outside the
repository, the TAS that assembles it. `npm run inputs` checks that file and
fetches it when it is missing. The repository README gives the steps that
prepare the assembler's host in `.inputs/tas-host`.

That TAS is pinned by repository, commit, path, 11,173-byte size and SHA-256 in
`test/inputs.json`. Its host is pinned to TAS commit
`e153f0ba9a7034210cb7e1efa2f85d5ac2e830de`. Every use checks the file before
running it. A file that does not match its pin stops the build. `npm run pin`
moves the pin.

Everything else comes from the Tecos repository. The pinned TAS assembles the
ROM, the diagnostics, `VDP.SVC`, `GLCD.SVC`, `SHELL.COM`, `DEMO.COM`,
`MON3.SVC` and `CMDR.COM`. The TAS on the card is a newer one from `apps/tas`.
It builds itself and assembles LIVE. TED comes from `apps/ted` and BASIC from
`apps/basec`.

Selection uses the variable named in `test/inputs.json` first, `TAS_COM`,
then `.inputs/TAS.COM` and then a sibling checkout. An empty override or a
file with the wrong hash stops the operation. Assembly uses prepared local
files and downloads nothing.

| Command | Result |
| --- | --- |
| `npm run build` | The ROM, its symbol map and its memory census |
| `npm run diag` | `DIAG.HEX` and `DIAG.BIN` for MON-3, used in [Chapter 28](28-diagnose-the-machine.md) |
| `npm run media` | The programs, the recipe and the starter card in `dist/` |
| `npm run web` | The browser page in `web/dist/` |
| `npm test` | The host and emulator tests |

## Generated configuration, geometry and font

Generated files keep host definitions and ROM declarations consistent.
Before writing them, the build validates the font, retained originals and
complete notices. It writes five files under `src/gen/`:

| File | Contents |
| --- | --- |
| `wsbase.asm` | `WSBASE`, the start of the resident workspace |
| `config.asm` | The version and the serial delay counts |
| `format.asm` | The card format's field offsets and limits |
| `geom.asm` | The geometry table and disk parameter blocks |
| `font.asm` | The packed font |

The version is 0.1, printed at power-on.
The serial calculation uses 4,000,000 Hz and 4,800 baud with the instruction
costs of the transmit, receive and polling loops. It produces `TXDLY`,
`TXSTOP`, `RXDLY`, `RXHALF` and `RXPOLL`. Their values are 49, 105,
50, 70 and 77. A count outside 1–255 raises an error.
[Chapter 17](17-console-paths.md) explains their bit-level timing scope.

`format/format.json` defines `TECOSVOL`, the header and descriptor sizes,
field offsets, volume and drive limits and both disk parameter blocks. The
build turns these into equates and tables. The host tools read the same JSON
through `tools/lib/format.mjs`, so the ROM and `tecvol` cannot disagree about
an offset. They still make separate checks, as
[Chapter 18](18-card-blocks-and-volumes.md) explains.

`FONT` comes from the selected TEC Compact data in `format/font5x7.txt`.
Its 96 characters from `20h` through `7Fh` have eight rows each. The build
packs them into 384 bytes, four a glyph and two rows a byte. An eight-byte
`FONTW` table follows for the four glyphs that use the fifth column. The
packed font occupies `C143h–C2C2h`. The font package checks SHA-256 identities
for the selected font, both retained original inputs and
`format/FONT-NOTICES.txt`, which records the sources and edits.

## Source order and reserved RAM

`src/rom.asm` is a commented list of includes and nothing else. Assembly order
separates declarations from emitted bytes:

| Part | Files, in order |
| --- | --- |
| Names, no bytes | `abi.inc`, `gen/wsbase.asm`, `gen/config.asm`, `gen/format.asm`, `layout.asm`, `ram.asm` |
| Reset and data | `reset.asm`, `abi.asm`, `tables.asm`, `gen/geom.asm`, `gen/font.asm`, `text.asm` |
| Boot and console | `boot.asm`, `bios.asm`, `console.asm`, `keyboard.asm`, `term.asm`, `termrows.asm`, `video.asm`, `tms.asm`, `vdpoff.asm`, `lcd.asm` |
| Card and volumes | `sd.asm`, `vol.asm`, `volsvc.asm`, `volutil.asm` |
| Prompt | `cpm/ccp.asm`, `cpm/ccpload.asm`, `cpm/ccpdir.asm`, `cpm/ccpcmd.asm`, `cpm/ccpterm.asm` |
| BDOS | `cpm/bdos.asm`, `cpm/bdosfile.asm`, `cpm/bdosrec.asm`, `cpm/bdosblk.asm`, `cpm/bdosfn.asm`, `cpm/bdoslog.asm`, `cpm/bdosalv.asm`, `cpm/bdoscon.asm` |
| Services | `services.asm`, `cache.asm`, `hk.asm`, `loader.asm`, `registry.asm`, `svcfile.asm`, `end.asm` |

The first files establish names before use. `abi.inc` defines the published
interface addresses and numbers. `layout.asm` names ports, latch values,
page-zero fields and fixed RAM locations. `ram.asm` selects `WSBASE` and
reserves variables and stacks with unfilled `DS`. These addresses are not
initial data to copy from ROM.

`reset.asm` then selects `ORG $C000`. The data files and routine files follow.
[Chapter 15](15-state-and-memory.md) explains the declared workspace's
lifetimes.

## Two passes to place the workspace

The workspace must end just below the BIOS jump table at `BF00h`.
Its size depends on the variables and stacks in `ram.asm`. The PC
build assembles the ROM twice so you don’t have to count those bytes.

On the first pass the workspace starts at `8000h`. The label `SHEND`
marks the first byte after it. Subtracting `8000h` from that address
gives the size, `04A7h` bytes.

The build subtracts `04A7h` from `BF00h` and writes the result, `BA59h`,
to `wsbase.asm`. On the second pass TAS uses that starting address.
The build checks that `SHEND` now falls exactly at `BF00h`.

The build then checks the TAS symbol file against the sources before it takes
the ROM bytes. The resulting map in Debug80's D8 format records source files,
labels and segments.

## Image regions and their addresses

The ROM has a fixed 16 KiB extent at `C000h–FFFFh`:

| Addresses | Bytes | Region |
| --- | ---: | --- |
| `C000h–C002h` | 3 | Reset jump |
| `C003h–C00Ah` | 8 | ROM interface |
| `C00Bh–C425h` | 1,051 | Read-only data |
| `C426h–FB25h` | 14,080 | Code |
| `FB26h–FFFFh` | 1,242 | Free, filled with `FFh` |

The first four regions use 15,142 of 16,384 bytes. The complete hash is
`b5edbc11b35ac204b114ad7ed8747526efb0e50a82a91395aa13ed90a3bf23be`.

`JP RSTENT` at `C000h` transfers control into the code. The interface at
`C003h` contains `TNA`, major 6 and minor 14. `C008h` keeps three bytes that
return `TN_EBAD` with carry, for programs that still call the old entry. The
current entry is `TEC_SVC`, a jump at `BF40h` in RAM that boot sets. The boot
overlay and entry path are explained in [Chapter 16](16-reset-and-boot.md).

Read-only data holds the BIOS jumps, keyboard tables, command words, BDOS
dispatch, numbered services, geometry, font and messages. Cold boot copies the
BIOS jumps to `BF00h` for execution through RAM. Every command but the few the
prompt handles itself is in `SHELL.COM` on the card and takes no ROM.

## Placement and interface checks

The build checks the assembled image before it writes any output. A failure
starts with `placement check failed:`. The main rules are:

- The ROM fits in 16 KiB with `RESET` at `C000h`, the interface at `C003h` and
  the data directly after it.
- The interface contains `TNA`, version 6.14 and the eight-byte extent.
  `SVCFMT` equals the PC writer's constant. Every `SVTAB` target is in the code
  and the interface's device bits equal the ROM's own.
- The addresses in `src/shell.inc`, which `SHELL.COM` uses, match the
  workspace.
- Service sources in `services/` and the `svc*.asm` test programs reach the ROM
  only through names in `abi.inc`. This check looks for particular hexadecimal
  spellings and is not proof about every expression.
- `RAMBIOS` is `BF00h`, the workspace ends there and the upper state ends by
  `C000h`. Words that the ROM reads together stay together.
- The starter's transient program area (TPA) has at least 45,830 bytes.

The TPA check calculates the layout without booting. It packs allocation
vectors downward from `WSBASE`, using `floor(DSM / 8) + 1` bytes each, then
reserves the three-byte BDOS stub. The starter's two G2M drives need 64 bytes
each and its G8M SYSTEM drive 256. The entry is `B8D6h` and the TPA 47,062
bytes before any service loads.

## Matching the ROM and media

The build publishes three matching files in `build/tecos/`:
`tecos.rom`, `tecos.d8.json` and `census.json`. The census records the hash,
ROM regions, serial counts, RAM regions, card layout and stack extents.
Tools such as `tools/capture.mjs` find labels through the D8 file beside the
ROM. A map from another build can place plausible labels over different
instructions, so keep the three together.

`npm run media` checks the ROM's length and hash against the census before it
uses them. It then builds the card's programs and writes `dist/`:

| Output | Contents |
| --- | --- |
| `tecos.rom`, `tecos.d8.json`, `tecos.census.json` | The ROM and its map and census |
| `starter.img` | The starter card |
| `starter.recipe.json` | Its volumes and files, with sizes and SHA-256 |
| `files/` | The files that go on the card |
| `DEMO.COM`, `MON3.SVC` | Copies beside the ROM |
| `abi.inc` | The interface names for your own programs |
| `FONT-NOTICES.txt`, `manifest.json` | The font's notices and the build's figures |

The card has twelve volumes. WORK on A: and STORE on B: are empty G2M
volumes. SYSTEM on C: is a G8M volume with 32 files,
including the shell, both display drivers, `STARTUP.CMD`, TED, TAS, BASIC,
Commander and LIVE. Nine more G2M volumes have no drive. ASM and BASIC hold
examples and the seven whose names end in `-SRC` hold sources.
[Chapter 5](05-drives-and-user-areas.md) shows how to put one on a drive.

STARTUP.CMD names `VDP.SVC`, `GLCD.SVC` and `WELCOME`. One card therefore
serves every display. [Chapter 26](26-startup-inside-the-ccp.md) explains how
a driver for an absent display is passed over.

The final build line reports the reference TPA as well as ROM use. The
reference card has two G2M drives and no G8M SYSTEM, so its figure is larger
than the starter's:

<!-- Tecos 414d3e41, starter 135: the last line printed by npm run -s build. -->
<!-- Previous build
```text
tecos: ROM 15007/16384 bytes, TPA $0100-$B9D5 (47318 bytes), sha256 abf6d656ab3a6e81
```
-->
<!-- Tecos 9657e636, starter 164: npm run -s build, final line. -->
```text
tecos: ROM 15142/16384 bytes, TPA $0100-$B9D5 (47318 bytes), sha256 b5edbc11b35ac204
```

The difference between 47,318 and 47,062 bytes is the 256-byte
allocation vector for SYSTEM on the starter card. The displayed hash
is the first sixteen digits of the full SHA-256.

## HELLO through TED and TAS

HELLO provides a small program for comparing the card and PC assembly
routes. The complete source is:

```asm
; HELLO: print a line and return.

BDOS      EQU   $0005

  ORG $0100
  ld de,MESSAGE  ; the string, ended by $
  ld c,9         ; print a string
  call BDOS
  ret            ; back to Tecos

MESSAGE:
  DB "Hello from the TEC-1G",13,10,"$"
```

The origin matches CCP loading at `0100h`. Function 9 reads the
string from `DE` until `$`, omitting the terminator. Bytes 13 and 10
produce the line ending. RET uses the return word placed by the CCP.
TAS produces 33 bytes.

You can type the listing into TED on the machine with `TED HELLO.ASM`, save it
with `Ctrl+S` and quit with `F10`. To follow the recorded run, save the listing
as `hello.asm` in the repository root and put it on a copy of the starter card:

```sh
cp dist/starter.img work.img
node tools/tecvol.mjs put work.img A hello.asm --text
```

TAS on the card builds and names the program:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card work.img 'TAS HELLO' HELLO DIR. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>TAS HELLO
HELLO.COM written

A:WORK>HELLO
Hello from the TEC-1G

A:WORK>DIR
HELLO.ASM        256
HELLO.TBG        640
HELLO.COM        128
3 files, 1024 bytes
2068480 free on A:WORK
A:WORK>
```

`DIR` shows 128 bytes for `HELLO.COM` because the 33 program bytes
fit in one CP/M record. `HELLO.TBG` is the separate symbol file.
TED can also build and run the program with `F9` and `F5` and return to the
line of an error, as [the TED book](../ted/03-a-diagnostic-with-an-address.md)
shows.

## HELLO assembled on the PC

PC assembly uses the pinned TAS through the prepared host.
`tools/lib/assemble.mjs` exposes `assembleProgram`, returning an image
for origin `0100h`. With `hello.asm` in
the repository root, the following writes `hello.com`:

```sh
node --input-type=module -e '
import { writeFileSync } from "node:fs";
import { assembleProgram } from "./tools/lib/assemble.mjs";
const [src, out] = process.argv.slice(1);
writeFileSync(out, (await assembleProgram(src)).bytes);
' hello.asm hello.com
```

The resulting 33 bytes match card-side `TAS HELLO`. A line beginning
`tecos ROM` appears on standard error. COM contains the raw binary for
origin `0100h`. Other Z80 assemblers can emit that form but number,
equate and string syntax can differ. `tecvol put` then copies `hello.com` to a
card as it copied the source. [Chapter 6](06-cards-on-the-pc.md) covers
writing an image to a card.
