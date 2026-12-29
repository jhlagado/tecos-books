---
title: C. Memory map
parent: Tecos
nav_order: 103
nav_group: "Reference"
---

# Appendix C. Memory map

_Tecos 0.1, starter 135, ABI 6.14._

Read the word at `0006h` to find the first byte above the transient
program area (TPA). Subtract `0100h` to get its size. On the starter
card with the character LCD, the word is `B8D6h`. The last usable byte is `B8D5h`, giving 47,062 bytes. The `.COM`
loader stops at the previous page boundary, `B800h`, so only 46,848
bytes can come from the file. You can use the remaining 214 bytes
once the program starts.

## The CPU's address space

At reset the first 2 KiB of ROM also appear at `0000h–07FFh`. After
the boot overlay comes off, the CPU sees the following regions.

| Addresses | Contents |
| --- | --- |
| `0000h–00FFh` | Page zero in fixed RAM |
| `0100h–7FFFh` | Lower part of the TPA in fixed RAM |
| `8000h–BFFFh` | EXPAND 0 for the upper TPA and resident workspace, EXPAND 1 for the cache when latch bit 2 is set |
| `C000h–FFFFh` | ROM |

The starter mounts WORK on A and STORE on B, both 2 MiB. SYSTEM on C
is fixed at 8 MiB. The command shell, `SHELL.COM`, uses no resident
pages. The startup file tries `VDP.SVC` and `GLCD.SVC` before
`WELCOME`. A resident driver lowers the program limit to a page boundary.

| Card | Resident display driver | Word at `0006h` | TPA bytes |
| --- | --- | --- | ---: |
| Starter 135 | None | B8D6h | 47,062 |
| Starter 135 | VDP | B500h | 46,080 |
| Starter 135 | GLCD | B400h | 45,824 |
| With an 8 MiB working volume | None | B756h | 46,678 |
| With an 8 MiB working volume | VDP | B400h | 45,824 |
| With an 8 MiB working volume | GLCD | B300h | 45,568 |

On a card with a non-zero drive count, cold boot reserves space for the
largest working volume on the card, even if it is unmounted. An 8 MiB
working volume increases both working drive slots from 64 to 256 bytes.
The extra 384 bytes come out of the bare TPA. Remounting leaves the
limit alone. With a zero or absent drive count, cold boot sizes the
vectors for the mounted drives. The two-volume reference card has
47,318 bytes free at `B9D6h` before drivers load.

## The ROM

| Addresses | Bytes | Contents |
| --- | ---: | --- |
| C000h–C002h | 3 | Reset jump |
| C003h–C00Ah | 8 | [ROM table](appendix-b-rom-services.md) |
| C00Bh–C425h | 1,051 | Data including the packed font at C143h–C2C2h |
| C426h–FA9Eh | 13,945 | Code |
| FA9Fh–FFFFh | 1,377 | Unused |

The ROM uses 15,007 of 16,384 bytes. Its SHA-256 is
`abf6d656ab3a6e81b08d8066c502b973a0367feba46fa85c61f556bf2ef85582`.

## Page zero

| Address | Contents |
| --- | --- |
| `0000h` | `JP BF03h`, warm boot through the RAM BIOS table |
| `0003h` | IOBYTE. Tecos applies its console field in bits 0 and 1 |
| `0004h` | Current drive in bits 0–3. Bits 4–7, CP/M's user number, are zero |
| `0005h` | `JP` through the word at `0006h`, to the BDOS entry jump or lowest service page |
| `0008h–0037h` | Restart vectors 1–6. Warm boot and service-page release set each to seven zeros followed by `RET`, whatever it holds |
| `0038h` | Restart 7 and mode 1 interrupt entry. Defaults to `EI`, `RETI` unless a qualifying `JP` remains |
| `0040h` | `LATCHV`, the system latch shadow |
| `0041h–004Fh` | Unused by Tecos. A `MON3.SVC` session holds them while it runs and gives them back at `EXIT` or warm boot |
| `0050h` | Load-drive byte. 0 means current drive, 1 means A and so on |
| `005Ch` | First default file control block (FCB) |
| `006Ch` | Second FCB, overlapping the first FCB's last 20 bytes |
| `0080h–00FFh` | Command tail and default DMA buffer |

Cold boot clears page zero. `PZINIT` writes the entry jumps and stub at cold
boot's end and on each warm boot. It leaves `0003h` and `0004h` unchanged.
At `0038h` the restart sweep keeps a `JP` only if its target is
strictly above `PZTOP`. It keeps the three instruction bytes and
clears the other five bytes in the slot. The default `EI`, `RETI` sequence at `0038h` is written only
when no qualifying jump remains there.

A service may claim only restart 7. Service-page release clears the first
byte of `0038h` when the service claimed it, before the sweep. Successful unload and failure cleanup that releases the
pages both use this rule. A failed `INIT` can retain its pages when a BIOS
hook still targets them so failure alone does not imply slot release.

The CCP records the drive byte for its command prompt. Before program
launch it writes both FCBs, then the command tail and default DMA address, then
the load-drive byte. The second FCB reaches `008Fh`. Writing the tail first would let
the second FCB overwrite its length and the start of its text.

CP/M reserves `0040h–004Fh` for BIOS scratch. Tecos uses only `0040h`
there. It is the resident state byte read while EXPAND 1 hides the upper
workspace. Cold boot leaves the other 15 bytes zero. A `MON3.SVC` session
holds them while it runs: the latch stub its restarts pass through, GO's
return and a `RETN`. It gives them back at `EXIT` or warm boot. Console
state is above the RAM BIOS table.

## The resident workspace

These addresses describe EXPAND 0. Use the symbol map for the ROM you
are debugging. The internal workspace can move between builds.

| Starter addresses | Bytes | Contents |
| --- | ---: | --- |
| B8D6h–B8D8h | 3 | BDOS entry jump |
| B8D9h–B9D8h | 256 | SYSTEM allocation vector on C |
| B9D9h–BA18h | 64 | STORE allocation vector on B |
| BA19h–BA58h | 64 | WORK allocation vector on A |
| BA59h–BC4Ah | 498 | BIOS state, buffers and stack |
| BC4Bh–BDBDh | 371 | Command processor state and stack |
| BDBEh–BE4Bh | 142 | BDOS state and stack |
| BE4Ch–BEFFh | 180 | Shell handoff and command line |
| BF00h–BF32h | 51 | RAM BIOS table |
| BF33h–BFFFh | 205 | SD, services, housekeeping and console state |

Cold boot clears `BA59h–BFFFh`. Warm boot clears `BCF3h–BE4Bh`,
saving and restoring `PENDING` and `PENDCHR`. It also clears `BUFOK`
at `BA6Bh`. The history buffer and the shell handoff lie outside the
warm clearing range.

### The BIOS's block

| Addresses | Bytes | First symbol | Contents |
| --- | ---: | --- | --- |
| `BA59h–BA5Dh` | 5 | `KBSTR` | Modified arrow key sequence |
| `BA5Eh` | 1 | `CIFF` | Saved interrupt state |
| `BA5Fh` | 1 | `CANY` | Deferred write on the logged drive |
| `BA60h` | 1 | `CPEND` | Pending cache line plus one, zero for none |
| `BA61h` | 1 | `DSKCUR` | Selected drive |
| `BA62h–BA67h` | 6 | `DSKTRK` | Track, sector and DMA address |
| `BA68h–BA6Ah` | 3 | `BLKOFF` | Volume block and record slot |
| `BA6Bh–BA6Eh` | 4 | `BUFOK` | Buffer validity, drive and block |
| `BA6Fh–BA86h` | 24 | `DRVTAB` | Three eight-byte drive entries |
| `BA87h–BA89h` | 3 | `DRVIDX` | Mounted index plus one for each drive |
| `BA8Ah–BA8Ch` | 3 | `DRVSLOT` | Allocation vector slot size codes |
| `BA8Dh–BABCh` | 48 | `DPHTAB` | Three 16-byte disk parameter headers |
| `BABDh–BABEh` | 2 | `LOGINV` | Logged drives |
| `BABFh–BB3Eh` | 128 | `DIRBUF` | Directory buffer |
| `BB3Fh–BB40h` | 2 | `CSVDUM` | Check vector placeholder |
| `BB41h–BB90h` | 80 | `LCTEXT` | Character LCD cells |
| `BB91h–BB92h` | 2 | `LCAT` | LCD position and loan flag |
| `BB93h–BBB3h` | 33 | `MNTCNT` | Descriptor count and 32-byte mount buffer |
| `BBB4h–BC03h` | 80 | `LINEBUF` | Display row |
| `BC04h–BC11h` | 14 | `VPUTV` | Seven display routine addresses |
| `BC12h–BC15h` | 4 | `VSTOP` | Scroll limits, VDP claim and console mode |
| `BC16h–BC18h` | 3 | `LCDEN` | LCD entry mode, display control and shift |
| `BC19h–BC1Ah` | 2 | `SVCRC` | Loader status and INIT result |
| `BC1Bh–BC4Ah` | 48 | `BSTKB` | BIOS stack |

### The CCP's block

| Addresses | Bytes | First symbol | Contents |
| --- | ---: | --- | --- |
| `BC4Bh–BC6Eh` | 36 | `CMDFCB` | Command file control block |
| `BC6Fh–BC70h` | 2 | `APIRTPC` | Outer service or BIOS return address |
| `BC71h–BC91h` | 33 | `RLBL` | Three 11-byte drive labels |
| `BC92h–BCF2h` | 97 | `HISTBUF` | Command history |
| `BCF3h` | 1 | `BOOTDRV` | Drive for entry to the command processor |
| `BCF4h–BCFAh` | 7 | `CMDSTRT` | Parser pointers and service load drive |
| `BCFBh–BD7Ah` | 128 | `LOADBUF` | Scratch record |
| `BD7Bh–BD85h` | 11 | `STKGUARD` | Stack guard |
| `BD86h–BDBDh` | 56 | `CSTKBAS` | Command processor stack |

### The BDOS's block

| Addresses | Bytes | First symbol | Contents |
| --- | ---: | --- | --- |
| `BDBEh–BDC2h` | 5 | `OLDSP` | Saved stack pointer, error mode and parameter |
| `BDC3h` | 1 | `COLUMN` | Console column |
| `BDC4h–BDC5h` | 2 | `PENDING` | Pending input flag and character |
| `BDC6h` | 1 | `LINPOS` | Line editor position |
| `BDC7h–BDCCh` | 6 | `CURDRV` | Current and default drive state |
| `BDCDh` | 1 | `USERNO` | User number |
| `BDCEh` | 1 | `WRFLAG` | Disk reset flag |
| `BDCFh–BDD0h` | 2 | `WARMV` | Drives needing allocation vector rebuilds |
| `BDD1h–BDD2h` | 2 | `ROVEC` | Read-only drives |
| `BDD3h–BDD4h` | 2 | `CURDMA` | DMA address |
| `BDD5h–BDDEh` | 10 | `DPHPTR` | Bound disk and buffer pointers |
| `BDDFh–BE0Bh` | 45 | `CURTRK` | Directory search, allocation and record transfer state |
| `BE0Ch–BE4Bh` | 64 | `STKBASE` | BDOS stack |

### Shell handoff

| Addresses | Bytes | First symbol | Contents |
| --- | ---: | --- | --- |
| `BE4Ch` | 1 | `STPOS` | Shell and prompt state |
| `BE4Dh` | 1 | `CHPOS` | Reason for shell entry |
| `BE4Eh` | 1 | `STFLAG` | Startup or typed command |
| `BE4Fh` | 1 | `HFLAG` | Prompt input flag |
| `BE50h–BE51h` | 2 | `SHCNT` | Load count and SYSTEM drive |
| `BE52h–BE55h` | 4 | `SHNEXT` | Remaining line and current command pointers |
| `BE56h–BE57h` | 2 | `STUBAD` | BDOS entry jump address |
| `BE58h–BE7Bh` | 36 | `SFCB` | Script file control block |
| `BE7Ch–BE7Dh` | 2 | `SOFF` | Script offset and open flag |
| `BE7Eh–BE7Fh` | 2 | `CMDBUF` | Input capacity and length |
| `BE80h–BEFFh` | 128 | `CMDTXT` | Command text |

### Above the RAM BIOS table

| Addresses | Bytes | Name | Contents | Cleared by |
| --- | ---: | --- | --- | --- |
| `BF33h–BF3Dh` | 11 | `SDBYTE` to `SDXB` | SD addressing flag, big-endian argument, little-endian block address, last error and cache-transfer bank selector | Cold boot |
| `BF3Eh–BF3Fh` | 2 | `CNEXT`, `CWTYPE` | Replacement index and BIOS write type | Cold boot |
| `BF40h–BF42h` | 3 | `SVCJUMP` | `TEC_SVC`, the `JP` to the numbered services | Cold boot. Cold and warm boot write it |
| `BF43h–BF49h` | 7 | `KBMASK` to `KBTP` | Matrix scan state and the pending arrow or function-key tail: its length and its address in ROM or KBSTR | Cold boot |
| `BF4Ah–BF4Dh` | 4 | `VDVEC`, `GLVEC` | CRT and UC1 table pointers, zero when absent | Cold boot |
| `BF4Eh–BF51h` | 4 | `XMDST` to `MVREST` | MVCOPY source/destination banks and remaining byte count | Cold boot |
| `BF52h–BF53h` | 2 | `PZTOP` | Committed top restored to `0006h` by warm boot | Cold boot |
| `BF54h–BF55h` | 2 | `PRGCODE` | Function 108 program return code | Cold boot |
| `BF56h–BF5Ah` | 5 | `LOADTOP` to `SLDL` | Exclusive loaded-record end, last service-loader record and relocation delta | Cold boot |
| `BF5Bh–BF5Fh` | 5 | `SVCBSY` to `SVCGEN` | Loader busy flag, registry head, lowest service page and removal generation | Cold boot |
| `BF60h–BF61h` | 2 | | Reserved | Cold boot |
| `BF62h–BF63h` | 2 | `CVSLOT` | The armed COM launch, published as `COMVEC` | Cold boot |
| `BF64h–BF66h` | 3 | `PGLINE`, `PGCOL`, `HISTPOS` | Pager row, column and history position | Cold boot |
| `BF67h–BF84h` | 30 | `HKQ` | Cache lines in the order they first changed | Cold boot |
| `BF85h–BFA2h` | 30 | `HKROUND` | Copy of the queue for the current write pass | Cold boot |
| `BFA3h` | 1 | `HKCNT` | Dirty queue count | Cold boot |
| `BFA4h` | 1 | `HKRPOS` | Next round position | Cold boot; abandoned round reset at warm boot |
| `BFA5h` | 1 | `HKRLEN` | Frozen round length | Cold boot; abandoned round reset at warm boot |
| `BFA6h` | 1 | `HKDEP` | Logical outer/nested depth | Cold boot; abandoned context reset at warm boot |
| `BFA7h` | 1 | `HKBUSY` | Worker/report guard | Cold boot; abandoned context reset at warm boot |
| `BFA8h` | 1 | `HKERR` | Deferred/reported write episode | Cold boot |
| `BFA9h–BFAAh` | 2 | `HKSP` | Saved caller SP and brief wrapper scratch | Cold boot |
| `BFABh–BFACh` | 2 | `HKGRD` | Worker stack guard | Cold boot |
| `BFADh–BFE4h` | 56 | `HKSTKB` | Worker stack, exclusive top BFE5h | Cold boot |
| `BFE5h` | 1 | `RXFULL` | Nonzero while a console byte is pending in `RXCHAR` | Cold boot |
| `BFE6h` | 1 | `RXCHAR` | Pending console byte | Cold boot |
| `BFE7h` | 1 | `CONDEV` | Device and console selection flags | Cold boot |
| `BFE8h` | 1 | `VROW` | Terminal cursor row | Cold boot |
| `BFE9h` | 1 | `VCOL` | Terminal cursor column | Cold boot |
| `BFEAh` | 1 | `VWID` | Video-console columns, 0 for serial | Cold boot |
| `BFEBh` | 1 | `VHGT` | Video-console rows | Cold boot |
| `BFECh` | 1 | `ESCST` | Escape-parser state | Cold boot |
| `BFEDh` | 1 | `ESCP1` | First numeric escape parameter | Cold boot |
| `BFEEh` | 1 | `ESCP2` | Second numeric escape parameter | Cold boot |
| `BFEFh` | 1 | `KBLAST` | Last held matrix key, `FFh` for none. `abi.inc` publishes it for a service that scans the matrix, and the workspace label is `KBSLOT` | Cold boot |
| `BFF0h` | 1 | `VATTR` | `80h` for reverse video | Cold boot |
| `BFF1h` | 1 | `VCURV` | 1 while the cursor cell is drawn reversed | Cold boot |
| `BFF2h–BFFFh` | 14 | `MNTBLK` to `MNTLN` | Remaining mount/volume-service scratch | Cold boot |

Housekeeping uses 126 bytes, including the two queues, eight bytes of
context, a two-byte guard and the 56-byte worker stack. Warm entry
resets abandoned API context and round positions. The dirty queue
survives so that failed writes can be retried.

## EXPAND 1

| Addresses | Bytes | Contents |
| --- | ---: | --- |
| `8000h–BBFFh` | 15,360 | 30 cache lines of 512 bytes |
| `BC00h–BC77h` | 120 | `CTAB`, four-byte card-block key per line, `FFFFFFFFh` when empty |
| `BC78h–BC7Fh` | 8 | Unused |
| `BC80h–BC9Dh` | 30 | `CDIRTY`, one dirty byte per line |
| `BC9Eh–BCFFh` | 98 | Unused |
| `BD00h–BFFFh` | 768 | Unused. The host model watches it so that a stray write fails |

Cold boot clears the whole bank and then marks every cache key empty.
No BDOS or BIOS interface allocates a
program range there. Direct latch access can expose the bank but the
resident EXPAND 0 stacks disappear while it is selected. Cache
routines exclude maskable interrupts and restore the latch before any stack
operation.

A jump to `0000h` with EXPAND 1 still selected reaches `BF03h` in that bank.
With its normally cleared unused bytes, execution continues through zeros
into the ROM at `C000h`. `RSTENT` distinguishes that entry from reset and
warm boot selects EXPAND 0 before setting its stack. Modified bank contents
can break that route. A program using the inherited stack also loses access
to its return word while EXPAND 1 is visible.
[Chapter 16](16-reset-and-boot.md) explains the exit paths and their limits.

## The stacks

Cold boot starts with a stack below `8000h` and uses the BDOS stack
after clearing the workspace. The command processor leaves a two-byte
warm boot return address on its stack when it starts a program. That
leaves 54 bytes for the program and its calls.

| Stack | Range | Reserved bytes |
| --- | --- | ---: |
| BIOS | BC1Bh–BC4Ah | 48 |
| CCP | BD86h–BDBDh | 56 |
| BDOS | BE0Ch–BE4Bh | 64 |
| Housekeeping | BFADh–BFE4h | 56 |

In the emulator, the display, write-behind and remount tests reached
36 bytes on the BDOS stack, 18 on the BIOS stack, 16 on the CCP stack
and 22 on the worker stack. These measurements cover those paths only.

All resident services together can add up to eight bytes on the BDOS
stack, 12 on the BIOS stack and 12 on the CCP stack. The housekeeping
worker switches stacks temporarily. BDOS still cannot be re-entered.

## Reproducing the figures

`npm run media` writes the summary into `docs/memory-map.md` from
`build/tecos/census.json` and the build's symbol file.
Chapter 27 describes ROM/media construction.
The lookup below reads `build/tecos/tecos.d8.json` after `npm run build`.

```sh
node -e '
const s = JSON.parse(require("fs").readFileSync("build/tecos/tecos.d8.json", "utf8")).symbols;
for (const n of process.argv.slice(1)) {
  const x = s.find((y) => y.name === n);
  console.log(n, (x.address ?? x.value).toString(16).toUpperCase() + "h");
}' CMDTXT PRGCODE CHPOS
```

The starter 135 map gives these addresses.

```text
CMDTXT BE80h
PRGCODE BF54h
CHPOS BE4Dh
```
