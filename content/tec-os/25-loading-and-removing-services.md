---
title: Loading and removing services
parent: Tecos
nav_order: 25
nav_group: "Inside Tecos"
---

# 25. Loading and removing services

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A program can load a service without overwriting its own code. The
loader reads the header, works out how many 256-byte pages the service
needs and loads the image directly into those pages above the program.
It lowers the limit for later programs, runs INIT and checks the new
registry records before making them available. On removal it restores
the previous list of services and registry records before returning
the pages to program memory.
[Chapter 14](14-write-a-resident-service.md) explains service authoring and
[Appendix H](appendix-h-service-file-format.md) gives the file format.

## The resident entry and its pages

The memory boundary must also support programs that place their stack
at the top of available RAM. Word `0006h` is both the jump target from
`0005h` and the program-memory ceiling. The sequence at `010Dh` in starter TAS is `2Ah`, `06h`, `00h`, `F9h`.
These instructions load `HL` from `0006h` and copy `HL` to `SP`. Every resident
byte must lie at or above the new ceiling so a downward-growing program
stack moves away from service storage.

Each resident header starts with `JP BENTRY`. The loader points `0006h`
at that page, so a BDOS call still takes the page-zero jump followed by
a direct jump into ROM. Added services do not
add dispatch hops. Tests count two jumps with zero, one and two services
and exercise a stack initialised from `0006h`.

Without installed services, the three-byte stub at `STUBAD` sits directly
below allocation vectors. Every warm boot, `PZINIT` rebuilds `JP BENTRY`
there and writes current `PZTOP` to `0006h`. Vector sizes determine the stub's low byte.
Programs must read the full word rather than assume a page boundary.

The first service is allocated below the stub's page. This also removes
the gap between that page boundary and the stub from the TPA. On
the starter card, vectors begin at `B8D9h` and the stub at `B8D6h`. A first
one-page service such as Chapter 14's COUNT costs 470 bytes: 256 for the page
and 214 for the alignment gap. Later services cost whole pages without another
alignment gap. With `GLCD.SVC` as the first service and a possible second
one, the layout is:

| Addresses | What is there |
| --- | --- |
| `B8D9h` up | The allocation vectors, then the resident workspace |
| `B8D6h–B8D8h` | The stub, `JP BENTRY`, the top with no service in |
| `B800h–B8D5h` | 214 bytes no service can use |
| `B400h–B7FFh` | `GLCD.SVC`, four pages. `B400h` holds `JP BENTRY` |
| `B300h–B3FFh` | A second service of one page. `B300h` would hold `JP BENTRY` |
| `0100h` up | The TPA, its top at the word in `0006h` |

Installation also changes the header's role. Its 25 bytes first
describe the file and later retain removal state. Completed metadata is
replaced with the previous list heads and direct BDOS entry:

| Offset | Bytes | In memory |
| ---: | ---: | --- |
| 0 | 3 | `JP BENTRY` |
| 3 | 1 | The flags or 0 if a hook kept the pages |
| 4 | 2 | `REMOVE`, from the header's start |
| 6 | 2 | The registry's head before this service |
| 8 | 1 | The owner before it: the next older service's page, 0 at the last |
| 9 | 3 | Unused |
| 12 | 3 | Each stack's room left below this service |
| 15 | 2 | Unused |
| 17 | 8 | The name |

Offset 8 identifies the next older owner by page. It is not an exact
saved ceiling. `SVCABV` derives the upper page using that owner or the
stub page for zero. `SLTOP` reconstructs `PZTOP` and `0006h` from
`SVCHEAD`, restoring the exact stub address after the final removal.

## Page relocation

Reserved addresses vary with the services already loaded. Page-aligned
relocation preserves each address low byte and adds a page delta to its
high byte. A fixup therefore marks only the high byte to adjust. Every
marked byte receives the same delta.

The PC helper `makeSvc` assembles with TAS at `0100h` and `0200h`, as a CP/M
PRL file is made. `assembleAt` rewrites an indented `ORG $0100` line that has
nothing after it for the second assembly. Missing INIT or REMOVE labels
produce `INIT and REMOVE required`. Different assembly lengths also fail. The
file holds the image for page zero with its 25-byte header: each fixup's byte
one less than at `0100h`.

`fixupsOf` ignores equal bytes and accepts a changed byte only when its second
value is the first plus one modulo 256. A different change produces
`byte N is not relocatable`. A changed header byte is rejected separately.
Expressions such as half or twice a relocatable address can violate that rule.
An absolute external address such as `0005h` remains equal and is not marked so
its BDOS call survives relocation.

The interface check rejects explicit ROM addresses written in the matched
hexadecimal forms, such as `$C000` or `0C000h`. It requires interface names
from `abi.inc`. Decimal or binary spellings bypass
this scan, so it cannot prove exclusive use of published interfaces.

Fixups are numbered from the image after the header. The writer appends
dependencies and then a gap list. Its first gap is measured from the byte
before the image. A byte of 255 advances without patching and longer gaps
use repeated 255 bytes. A gap exactly divisible by 255 needs a final zero
byte to apply the fixup at that position.
Appendix H describes
the bytes. TAS produces the same file format on the card, as Chapter 14 explains.
The two writers fill different header fields, as Appendix H specifies.

## Installation before commit

Typing `COUNT.SVC` reaches `SVCRUN`, which looks for an installed service to
enter. When there is none, `SVCGO` installs the file. `svcFind` opens it on the
named or current drive and then on the SYSTEM volume for a name without a drive. It
reads the first 128-byte record into `LOADBUF`, a record buffer in the
resident workspace. The header is always in that record.

The loader reads the rest of the file in order, one record at a time. Whole
image records go directly to the reserved pages. The last image bytes, the
dependencies and the relocation list pass through `LOADBUF`. No part of the
file is read twice. The pages below `PZTOP` are still program memory while this
goes on. A refused file can therefore change free memory but no installed
service. [Chapter 21](21-from-prompt-to-program.md#program-lookup-and-capacity)
explains the search order.

Failures carry two kinds of information. Carry marks failure, `SVCRC`
classifies the loader outcome and `SVCRA` stores INIT status when INIT
caused it. Normally the CCP prints `Cannot run` and the command. Quiet startup
requires both the absent-device INIT status and the matching loader
outcome. [Chapter 26](26-startup-inside-the-ccp.md)
explains that exception.

Follow two addresses during installation. While INIT runs, `0006h`
already holds the lower limit but `PZTOP` still holds the old one.
Until the loader updates `PZTOP`, a warm boot can restore the old
limit.

### 1. File and page validation

`SVCGO` first rejects a load from inside INIT or REMOVE, while `SVCBSY` is set.
`svcCore` checks the leading D and `SVCFMT`, currently 4. `SVCIN` requires both
INIT and REMOVE offsets to lie from byte 25 through the last image byte.

The loader adds the requested extra memory to the header/image size,
subtracts one and takes the high byte as the page count minus one. It
subtracts that count from the page below `PZTOP`. Overflow, borrow or a
base below `SVCFLOOR`, `7A00h`, rejects the load. So does a base below
`SlLimit`, the end of the memory a calling program has protected. The resulting
page is stored in `SLDL` as the relocation delta. With no other service, COUNT's
100 bytes below `B8D6h` select page `B7h`.

The image is then read into those pages. A file that ends too soon is
rejected. If the image starts with an execution record, its entry offset must
also lie inside the image.

### 2. Dependencies

Dependencies are checked before the new service can publish anything.
Header byte 2 counts nine-byte entries after the image. `svcByte` takes each
byte from `LOADBUF` and reads the next record when the buffer is used up. The
entry is gathered in `MNBUF`, since it can span two records. `REGFIND` receives
the eight-byte name and minimum version in C. Missing or insufficient versions
reject installation.

### 3. Stack allowances

The next check protects the remaining declared stack allowances. The
loader subtracts the three service figures from what is left. With no owner it starts from `SVCLIM`. Otherwise it
uses remaining allowances at newest header offset 12. Borrow rejects the
load. Successful subtraction replaces the new header's declared figures
with the remaining amounts.

The order is BDOS, BIOS and CCP. For COUNT loaded first, the limits 8, 12
and 12 less its declarations of 2 each leave `06h`, `0Ah` and `0Ah` at
`B70Ch`. The loader stores those remaining values in the resident
header instead of maintaining another total.

### 4. Fixups in the final pages

Relocation runs on the image where it will stay. BC counts list bytes and HL
begins at the last header byte, one before the image. Each gap advances HL. The
loader requires the resulting offset to remain below the header/image size,
including when the gap is 255. A 255 skips the patch while other bytes add
`SLDL` to the byte addressed by HL. A rejected list can leave the free pages
partly relocated, which does no harm.

In `GLCD.SVC` the driver table begins with `0131h`, `0156h` and `015Bh`.
Installation at `B400h` changes them to `B531h`, `B556h` and `B55Bh` at
`B419h`. Its 918 header/image bytes occupy four pages. With the 214-byte
alignment gap, the TPA falls from 47,062 to 45,824 bytes. `SERVICES` counts
whole reserved pages, including unused bytes in the final page.

The starter card's startup file names both display drivers. On a board with a
VDP and a GLCD, `VDP.SVC` installs first and takes the console. DRVR then rejects
the table from GLCD's INIT with `TN_ENODV`. The failed load returns `SVCRC` 1,
frees its pages and passes quietly. SERVICES lists only the VDP driver:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board both SERVICES. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>SERVICES
VDP 3
A:WORK>
```

A GLCD installation typed at the prompt while the VDP is active takes a
different path. It succeeds and the VDP stays the console. `CON GLCD` then
selects the GLCD.

### 5. Restart claims and the resident header

Bit 7 of the flags claims RST 7, the only restart a service may claim.
`SVCMOV` closes the file and then rejects a claim of RST 1 to 6, bits 1 to
6, and reads the first byte of `0038h` for an RST 7 claim. An existing JP
there rejects the load with carry and `SVCRC` zero.

The loader now makes the pages look like a resident service. `LDIR` copies
the old `REGHEAD` and `SVCHEAD` into header offsets 6–8, so that a later
removal can restore them. It writes `JP BENTRY` at zero and points `0006h` at
the page. `PZTOP` still marks the old committed boundary. `SVCBND` derives the
new base and exclusive upper page through the saved owner.

### 6. INIT and early exits

`SVCCALL` sets `SVCBSY` to `80h`, reads the callback's relative offset
and adds the resident page to its high byte. It jumps to INIT, which
returns to the instruction after `CALL SVCCALL` on the CCP stack. BC points at
the eight-byte name the file was read by, for a service with an execution
record.

Warm boot inside INIT restores the earlier ceiling and releases the
tentative pages. It rewrites `0006h` from unchanged
`PZTOP` and clears busy. Restart jumps into released pages fail the
following sweep. Arbitrary device and BIOS changes are not undone.
A previously installed BIOS hook can still point into released TPA, as
the dangling-hook test records. Hook
installation must therefore be last.

An accepted function 47 call from INIT reaches the same warm boot. Its
replacement line remains subject to the failed-flush cancellation explained
in [Chapter 13](13-results-and-command-chains.md).
The tests
also cover a later successful load after INIT's warm boot and function 47.
A reset can recognise a hung INIT's temporary ceiling because `RSLCAP`
checks the stub and valid page range without comparing `0006h` to `PZTOP`.

### 7. Records and reservation commit

After INIT returns, record validation precedes publication. HL is the
first proposed record or zero. `SVCBND` supplies base page D and exclusive
upper page E. Carry from INIT starts rollback. Otherwise the loader counts
existing records then walks the proposed chain.

For every proposed record, `SVCCK` checks the first byte and the last of
its thirteen bytes. The final byte is also the table pointer's high byte,
which must identify a page inside the service. Every nonzero next link
is checked on the next iteration. Page comparisons allow records anywhere
inside the reserved pages, including extra storage.
They do not validate
the contents or length of the entry table.

The registry can hold at most 256 records. An empty registry permits one
service to add 255. With N existing records, a new service can add at most
256 minus N, still subject to the 255-record per-service limit. The
counter and link checks reject an excessive or cyclic proposed chain.
Two services with 128 records each fill the registry and any further record
exceeds the total.

Publication has separate registry and memory steps. `SVCLK` installs
the first record at `REGHEAD` and links the previous head after the last
proposed record via `SLN`. Zero records leave the registry unchanged.
`SVCCOM` installs the owner page in `SVCHEAD` and commits `PZTOP`.
`SVCSHUT` clears busy. Final flags report success for `SVCRC` zero and
failure for 1 or 2.

After a successful load, `SVCGO` checks whether the new page holds the VDP's or
the GLCD's driver table. If it does, that display becomes the console unless
the other driver's display already is. This ends an earlier choice of `CON LCD`.

![Service installation is tentative through INIT and record validation. Successful publication commits the registry and resident memory reservation.](/images/tec-os/service-commit.svg)

## Rollback and retained pages

Failure does not always release the tentative pages. Before INIT,
rejection returns carry with `SVCRC` zero. Success also uses zero, so the
code alone is insufficient. After INIT, cleanup determines the outcome:

| SVCRC on failure | Outcome | Loader state |
| ---: | --- | --- |
| 0 | Rejected before INIT | Previous resident state preserved, free memory may be changed |
| 1 | INIT failed or records were rejected and cleanup completed | Old ceiling restored and restart vectors swept |
| 2 | A RAM BIOS hook remains or REMOVE rejected cleanup | Pages committed without publishing the proposed records |
| 4 | No such file | Nothing was changed |

INIT failure and record rejection require different cleanup. INIT carry
goes straight to `SVCSCAN` because failed INIT must undo its own effects.
Rejected records follow successful INIT, so the loader clears `SVCRA`
and calls REMOVE. The earlier INIT status then cannot be misreported as
the cause. REMOVE carry enters `SVCKEEP`.

`SVCSCAN` compares the target page of every one of the seventeen RAM BIOS
entries with the new service's bounds. With no hit, `SVCFRE` clears the
first byte of each claimed restart slot. The loader restores `0006h` from
`PZTOP`, sweeps vectors and reports outcome 1. A hit clears the resident
flags and commits outcome 2. Clearing bit 0 makes that retained service
nonremovable.

Retained pages have two distinct causes and flag states. REMOVE failure
keeps the flags. A detected BIOS hook clears them. Neither publishes the
proposed record chain. The target scan covers RAM BIOS entries only,
excluding a DRVR table and arbitrary stored pointers. `PZSWP` separately drops
a console hook that points into released pages.

If `services` lists a service but FIND can’t locate its record, check
whether the loader had to keep its pages after a failed installation.
SERVICES follows `SVCHEAD`, the list of reserved pages. FIND follows
`REGHEAD`, the list of published records.
Header offset 8 links the next older owner.

## Registry lookup and lifetime

FIND, numbered service 13, takes an eight-byte name at DE and the least
version in B. `SVFND` moves the version to C and clears B for a 256-record
limit. `REGFIND` compares name bytes at offset 2 and the version at offset
10, then returns the table pointer at offset 11 and the generation in A. There
is no service that lists the records. Number 14, which did, is retired.

New records are linked before old ones, so FIND selects the newest
matching name with a sufficient version. Removing that owner exposes the
older match again. The ROM registers nothing itself, so the registry is empty
until a service supplies a record. The duplicate-name test
checks restoration of the older interface.

FIND's walk is bounded at 256 records, even after a program corrupts links
into a cycle. `REGFIND` saves three register pairs. An internal call adds its
two-byte return word to those six bytes. The application binary interface (ABI)
gives FIND an eight-byte bound below the public caller's return address,
including dispatcher use.

The count before installation is bounded too. `SVCNT` decrements B for
links beyond the first and rejects when that limit reaches zero. A corrupted
cycle cannot keep this current loop running indefinitely.
The client-cycle test exercises FIND, not a load.

There is no numbered operation to remove a single record. Proposed records become visible only after `SVCLK`
so INIT cannot find its own newly proposed record through FIND.

## Entering an installed service

An executable service command first searches installed owners.
`SVCRUN` calls `EXFIND`, counting ready execution records with the enter
bit and matching eight-byte name. A single match enters through `SVCENT`
without reading a file. Multiple matches reject the command. No match
causes installation through `SVCGO`.

If the new execution record has bit 1, `EXFIND` runs again after INIT
sets readiness. Failure to become ready causes `SVCUNL` and rejection.

`SVCENT` adds the service's page to the record's entry offset. A carry from
that addition means the entry word was relocated and the command is
rejected. Otherwise `CMDRN1` uses the program-start path
to prepare page zero and the command tail. Entry receives HL at its own
address.
[Appendix H](appendix-h-service-file-format.md#the-execution-record) gives
the record's layout.

## Removing the newest owner

Removal follows reverse load order because each header saves the exact
previous registry and owner heads. Only the lowest owner can be removed.
Restoring those heads removes its records together without individual
unlinking.

`SVCUNL` rejects a busy loader, a top page unequal to `SVCHEAD` or flags
with bit 0 clear. With no owner, `SVCHEAD` zero cannot match the stub's
page. The zero read from `SVCBSY` supplies L when forming the resident
page address.

REMOVE can refuse before any head or ceiling changes. `SVCCALL` runs
the callback and `SVCSHUT` clears busy while preserving carry. A refusal
must leave the service's own state intact. Warm boot or accepted function
47 inside REMOVE also keeps the committed owner and clears busy.
The function-47 test
still finds that service afterwards.

Successful removal releases claimed restart slots with `SVCFRE`. A
three-byte `LDIR` restores both heads from header offset 6, removing all
owner records. The adjacent `SVCGEN` byte increments through exchange
and `INC (HL)`. `SLTOP` restores the next owner page or exact stub address
in `PZTOP` and `0006h`. `PZSWP` then resets vectors into released pages
and returns carry clear.
UNLOAD attempts only this owner, even when it is nonremovable. A refusal prints
`Cannot unload`.

A program can do both jobs through `RES`, numbered service 29. `B` selects a
load, a removal or a query of the current top. A load takes a file control
block and the end of the program’s protected memory. A removal
takes the top address from the earlier query. If another service has
been installed since then, the addresses differ and removal fails. RES requires interrupts to be disabled and refuses calls
from INIT, REMOVE and the background worker.

Record addresses remain valid only while the provider's pages remain
reserved. Published removal occurs at the CCP, so a running program can
retain an address until exit. A resident client needs a dependency or a
current generation check for longer use. `SVCGEN` is a byte and repeats
after 256 removals. Dependencies require a provider at load time and reverse
owner order prevents removing that older provider first.
Chapter 14 explains the client contract.

Ordinary warm boot preserves `REGHEAD`, `SVCHEAD` and `PZTOP` outside
`CPMINIT`'s clear. Cold boot clears resident workspace and removes loaded
owners. The reset test ends with both heads empty.

## Checks and service responsibilities

These checks validate declarations and bounds rather than arbitrary
callback effects. The loader checks file extents, entry points, pages,
dependencies, records and aggregate stack figures. Gap-list validation
keeps targets within the header/image extent but cannot establish the
meaning of the patched byte. The PC helper separately rejects header
fixups and nonrelocatable differences.

`PZSWP` resets RST 1 to 6 to seven zeros and RET every time. It preserves
the slot at `0038h` only when it holds JP to an address strictly above
`PZTOP`. After removal or rollback, a jump into freed pages fails that
comparison. At `0038h` the EI/RETI default is installed only when no
qualifying jump remains.
Cold reset clears the old service vectors too.
The tests cover removal, failed INIT, warm boot during INIT
and recognised reset.

Header flags reserve RST 7's slot before INIT can install its jump.
The claim check reads only the first byte. Even a JP into ROM from a
finished program blocks the slot until reset or explicit repair. A claimed
slot is cleared before the sweep regardless of its current target.
Tests cover
a second claim and clearing a claimed slot whose target was elsewhere.

Unclaimed vectors remain the service's cleanup responsibility. A jump
at `0038h` to retained memory can pass the sweep without any header
ownership claim.
REMOVE must restore it. Failed INIT never invokes REMOVE, so INIT must
undo changes and disable every interrupt source it enabled. Warm boot
inside INIT can leave such a source active. With a default EI/RETI slot,
interrupts can then repeat without service.

Stack checks depend on accurate declarations too. The additional limits
are 8 BDOS bytes, 12 BIOS bytes and 12 CCP bytes above no-service use.
[Chapter 15](15-state-and-memory.md) separates
base measurements, limits and the reserved quarter-stack margin. The
loader adds declarations rather than measuring callbacks.

GLCD declares 2, 0 and 6 bytes and so does VDP. Together they take the whole
CCP allowance and COUNT's additional 2 then cannot fit. With one display
driver installed, 6 CCP bytes remain and COUNT loads.
The stack-watch test declares 2 while using 6 and still
loads: the arithmetic check cannot detect the understated use.
