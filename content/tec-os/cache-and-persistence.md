---
title: Cache and persistence
parent: Tecos
nav_order: 19
nav_group: "Operating system internals"
---

# 19. Cache and persistence

A save operation can return while the newest file bytes still exist only
in RAM. The cache collects 128-byte records into 512-byte card blocks before
writing them. A *flush* writes those changed blocks to the card. Until it succeeds,
a power cut can still lose the changes.

A card read transfers 4,096 bits one at a time. Directory scans revisit the same
blocks, so a cached copy in EXPAND 1 replaces later card reads with memory
copies. Writes use those same lines. Data on the logged drive accumulates
in several lines. Other drives share a pending block until a flush point.
On entry to a BDOS, returning BIOS or ROM service call, Tecos can
write one completed block. The exceptions are the ROM services
[`TN_GLYPH`, `TN_PARSE` and `TN_ASCII`](numbered-service-dispatch.md#from-a-number-to-a-routine).
No timer writes queued blocks while the program owns the CPU.

## Thirty lines and their table

The cache can retain thirty card blocks. Its 30 lines each contain 512
bytes and occupy `8000h–BBFFh` in EXPAND 1. Line n begins at `8000h` plus n times `200h`.
`CLADR` calculates its high byte by doubling n and adding `80h`.

A table in the next page records each line's identity and state. At
`CTAB`, `BC00h`, four bytes per line hold the card block number or
`FFFFFFFFh` for an empty line. At `CDIRTY`, `BC80h`, a nonzero byte marks
changes not yet written to the card. Empty lines have no block, clean
lines match the card and dirty lines contain newer bytes.

Cold boot clears EXPAND 1 and marks every line empty before mounting the
card ([Chapter 16](reset-and-boot.md)). Mounting reads the container table into an ordinary
clean line. `CTAKE` can later reuse that line like any other.
Chapter 18 explains the mount checks.

The lookup key is `SDLBA`, the absolute card block number. It remains the
same regardless of the drive used to reach the block. Looking up this
address prevents separate cache copies of the same block.

The data and line table are banked in EXPAND 1. Five control bytes remain
in the resident workspace: `CNEXT` and `CWTYPE` above the RAM BIOS table,
`CIFF`, `CANY` and `CPEND` at the start of the workspace below it:

- `CNEXT`, the next line to give out
- `CWTYPE`, the write type of the current BIOS `WRITE` in its low bits,
  with bit 5 set for a data write held to coalesce
- `CIFF`, the saved flags containing the interrupt state at the BIOS call's entry
- `CANY`, nonzero while a data line may be held behind on the logged drive. It
  also names the line still being filled
- `CPEND`, the pending block's line plus one, 0 for none

Table access briefly selects EXPAND 1. `CXON` supplies `LATCHV` ORed with
`LATEXP`. The routine writes that latch value, accesses the bytes then
restores `LATCHV`. No `PUSH`, `POP` or `CALL` occurs between those latch
writes. The caller's stack may be hidden during the
access, as [Chapter 15](state-and-memory-inside-tecos.md#expand-1-and-the-stack-boundary)
explains.

## A record read through the cache

A cache hit replaces the physical transfer with a copy. BIOS `READ` maps
the record to its card block and quarter-block position then calls `CREAD`.
`CLOOK` compares `SDLBA`
against line keys from line 0 onwards. On a hit,
`CRDREC` copies 128 bytes to the DMA address. On a miss, `CTAKE` allocates
a line and `CFILL` reads the block before the same record copy.

Filling a line needs no intermediate block buffer. `CFILL` sets `SDXB` to
`LATEXP` and `SDREAD` selects EXPAND 1 during its byte loop, placing card
bytes directly in the line.
Read failure leaves the line empty.

`CTAKE` starts at `CNEXT`, skips dirty lines and wraps from line 29
to line 0. It takes the first clean line and advances `CNEXT`. How
recently a line was read makes no difference.

If all lines are dirty, `CTAKE` tries to write each one once, starting
with the first one changed. Any successful write frees a slot.
If no write succeeds, the operation fails and the unsaved changes stay in memory.

The order for writing changes is separate from the order for reusing lines. A dirty
line keeps its place in the order in which lines first became dirty. Writing it
again does not move it. A pass over the queue works from a fixed copy of that
order, so a line that fails is passed and later lines still get their turn.

### Read costs

The copy cost depends on the DMA address. `CRDREC` and `CWRREC` select source
and destination banks through `XMSRC` and `XMDST`: 0 is the program view and 1 is
EXPAND 1. They call `MVCOPY`. Below `8000h` the program's memory stays visible
with EXPAND 1 selected, so that part of a copy uses `LDIR`. A buffer in EXPAND 0,
such as `DIRBUF`, shares the window with the cache. The copy must then switch the
latch between each byte read and write. For a faster copy, put the buffer below `8000h`.

READ illustrates the cost of rereading a file. It prints nothing. Each
successful function 20 call puts another record at `0080h`:

```asm
; READ: open the file named on the command line and read it to the end.
BDOS equ $0005
FCB equ $005C    ; the name from the command line
  org $0100
  ld de,FCB
  ld c,15        ; BDOS function 15: open a file
  call BDOS
  inc a          ; FFh, no such file, becomes 0
  ret z
NEXT:
  ld de,FCB
  ld c,20        ; BDOS function 20: read a record to 0080h
  call BDOS
  or a           ; 0: a record was read
  jr z,NEXT
  jp $0000
```

On a second pass, a 12,288-byte file can still occupy 24 of the 30 lines,
leaving room for the program and directory blocks too. If all 24 lines
are still there, READ needs no card reads for the file data. At 15,360
bytes the data alone fills the cache. Reloading READ can evict the
first block you need, and fetching it can evict the next one.

## Two kinds of drive

The *logged drive* is the drive selected at the prompt. The CCP
stores its number in `BOOTDRV`. For example, at `A:WORK>` a write to
`B:NOTES.TXT` goes to a different drive even if the program selects
B with function 14. Prompt drive changes set it, as does warm
boot using the drive left at 0004h. A program's function 14 leaves it
unchanged. That drive can retain several dirty blocks. All other volumes
share one pending-block boundary in `CPEND`, and changing blocks flushes it.
Read-only volumes reject writes.

When Tecos checks for a queued write on entry to a system call, it
can write one block to the card. It passes over the
logged drive's block until its fourth record arrives, and passes over the other
drives' pending block. Four records written in order to one block therefore cost
one card write. While an earlier write has failed and is waiting to be retried,
this hold is off and blocks may be written partly filled.

Both policies use the same directory and console boundaries:

1. **Every directory write flushes cached data first.** On any drive,
   every changed data block must reach the card before the directory block.
   The directory therefore cannot publish an entry before its data writes
   succeed. A failed data block prevents the directory write.
2. **Every console read attempts to write every changed line.** Functions 1, 6 with
   `E = FFh`, 10 and 11 and the BIOS's `CONIN` write every changed line, on
   every drive, before they read, subject to errors. BIOS `CONST` and the raw
   reader can write just one queued block on entry.

The table shows when Tecos must try each write. A failed attempt can
leave data in memory. A call may write a queued block sooner.
Neither cold reset nor power loss preserves
dirty RAM.

| Write | Reaches the card | A reset before then loses |
| --- | --- | --- |
| Data on the logged drive's volume, written behind | at the next console read, directory write on any volume, write that needs a line when all are changed, function 48, drive change, `CD` or warm boot | the changed blocks since the program's last key wait or directory write, up to 30 |
| Data on any other volume, coalesced | its pending block at the first of: a console read, any directory request, a write to another block on any drive, function 48, a drive change, `CD`, warm boot | at most one block, 512 bytes |
| A directory write, on any volume | before the call returns, after all changed data blocks, including partly filled blocks | nothing that the call reported done |
| Any write to a read-only volume | never: refused | nothing |

The starter boots with A logged. A BDOS, ROM service or returning BIOS call can
write one finished block before its normal operation. Printing through the BDOS
and reading the directory give further opportunities. Calls made inside another
call do not start a second pass.

## Writes off the logged drive

Off-drive coalescing begins in BIOS `WRITE`. After saving the type in
`CWTYPE` and completing its checks, it reaches `BWGET`. A write to another
block first flushes the pending block. `BWGET` then compares `BOOTDRV` with
`DSKCUR`. An off-drive data write sets `CWTYPE` bit 5. Type-1 directory
writes leave the bit clear. Both continue through `CWRBH`.

`CWRBH` merges the record and marks its line dirty. With bit 5 set, `CWCO`
stores the line number plus one in `CPEND` and returns. Zero means no pending
block. One pending block is shared across drives. These events write it:

- the file's close and any other directory request: an open, make, search,
  delete, rename, attribute change, size, login or the extent change inside
  a write. `FNCLSE` and `READDIR` call `CPOUT` first, so the directory never
  names a block whose data is not on the card

- a BIOS write to another block, on any drive. `BWGET` calls `CPMOVE`, which
  keeps the pending line when the new write is to the same block and
  otherwise writes it with `CPFLSH`
- a console read: functions 1, 10 and 11, function 6 with `E = FFh` or
  BIOS `CONIN`. All call `CKEY`
- a drive change at the prompt, which calls `VFLUSH` before it moves the
  logged drive
- function 48, `CD`'s mount and warm boot

Before the pending block reaches the card, power loss or a cold reset can
discard its newest records: at most four records, or 512 bytes. Warm boot
retains data whose write failed. The card retains the previous contents. A rejected write leaves the block pending. Close or another
directory request reports `Bad Sector` or returns function 45's error.
Input still returns its key. The failed data stays queued through warm boot.
Closing an unmodified file or one on a read-only volume does not write anything.

## Collecting records on the logged drive

The logged drive can retain several changed blocks instead of just the
pending block used elsewhere. Four records fit each block, following the
mapping in Chapter 18. Policy follows the logged
drive regardless of descriptor content. Descriptor byte 15 is reserved
and `MNFILL` copies only the read-only bit into drive flags.
After its checks, BIOS
`WRITE` enters `CWRBH` with `CWTYPE` bit 5 clear for logged-drive data.

The merge itself is common to every write.
`CWRBH` uses the block's existing line or obtains a line through `CTAKE`.
A new line normally requires a card pre-read. The new-allocation rule from
Chapter 18 permits zero-fill instead when no existing records need
preserving.

`CWRREC` copies 128 bytes from DMA and `CDSET` marks the line dirty.
Logged-drive data writes then set `CANY` and return. Success means the
record is cached. The call may also have evicted an older dirty line, so
other card bytes may already have changed.

Type 1, identified by `CWTYPE` bit 0, continues to directory publication on
any drive. `CFLUSH` writes every dirty line except
the directory line. Only complete success permits `CWRITE` to write that
line. On failure the directory line is dropped so the next read obtains
the card's copy. Failed data lines remain dirty because they contain the
newest records. The BDOS receives the error. A program using function 45
can retry close and its retained dirty data. Close succeeds after those
writes and the directory write succeed.

File creation and closing a changed FCB cause BDOS directory writes.
Extent transitions also close changed state. Each successful
directory write therefore brings changed cache data to the card first,
on every drive.

At a console read `CANY` selects a complete pass when logged-drive lines may
remain. Otherwise `CPOUT` checks the single pending block.

### Write costs

Four 128-byte records fill one card block. A 40,960-byte file therefore
needs 80 full data blocks. Allow for directory writes too. When comparing
two drives, select each one before timing the write. Otherwise you may
include the first directory scan in just one of the times.

## Flush order and interrupted updates

A full pass takes a copy of the first-dirty order and attempts each line once.
It moves past a refusal so that other lines can progress. `CFLUSH` excludes the
caller's directory line. `CFLALL`, used by warm boot, excludes none.

The directory block is written only after its data. If either fails, the
directory image is dropped and is never written later. Failed data has a
different lifetime. It stays queued, including through warm boot. When every line
is dirty, a new block can use any line the pass managed to clean. If none was
cleaned the operation fails without discarding data.

This ordering provides no rollback. Completed overwrites stay changed even if
the directory update fails. Newly allocated data can be on SD without a completed
file entry, and a cut during one block transfer can leave old, new or mixed bytes.
A directory block cut short can damage sixteen entries.

`CWRITE` still performs the individual transfer from the tagged line, with
SDXB selecting EXPAND 1 for SDWRITE. A successful write makes the line clean;
a refused write leaves it dirty.

<a id="seven-flush-occasions"></a>

### When blocks are written

Console input, function 48, warm boot, a directory write and a change of drive
or volume write everything they need before they continue. Between those points,
ordinary BDOS, ROM service and returning BIOS calls write at most one finished
block each. These opportunities depend on the program making calls.

<a id="a-failed-flush"></a>

![Several records can share one card write. Tecos writes the data before the directory and keeps failed data blocks for another attempt.](/images/tec-os/cache-order.svg)

## A failed write

A delayed write can fail after its data call succeeded. Warm boot keeps
the block and cancels the rest of the line. Each failed block occupies
a cache line until the write succeeds.

For the recovery procedure see [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).

<a id="current-retained-data-observation"></a>

### A readable directory with no room for data

This card puts SYSTEM first, copied from the starter, and ends 32 card blocks
into STORE. STORE's directory is whole and readable, while its first data block
is missing:

```sh
node tools/tecvol.mjs create nodata.img --drives 3 \
  --volume G8M:SYSTEM:C --volume G2M:WORK:A --volume G2M:STORE:B
dd if=dist/starter.img of=nodata.img bs=512 skip=10240 seek=2048 \
  count=16384 conv=notrunc
truncate -s 11550720 nodata.img
```

The capture copies a file to B and then lists B. No further key is supplied:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --card nodata.img 'COPY C:STARTUP.CMD B:X.CMD' '@start DIR B:' '@run 300'. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>COPY C:STARTUP.CMD B:X.CMD
B:X.CMD
Delete failed

Write pending

A:WORK>DIR B:

Bdos Err On B: Bad Sector
```

The card refused COPY's data. COPY could not finish and could not remove its
incomplete file either, so it printed `Delete failed`. `Write pending` then
reports that the block is still queued. DIR has to log in B, which first writes
everything that is waiting. The card refuses the same block again and DIR stops
at the error. Without the COPY, `DIR B:` on this card lists an empty volume.

The drive in the error message is the one Tecos was trying to log
in. The waiting block may belong to a different drive. While the card keeps refusing it, a command that reads another drive
fails in the same way, including the one that loads the shell from C.
Follow [the recovery procedure for Write pending](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).

## Time with maskable interrupts off

The same banking that enables caching creates an interrupt constraint.
During EXPAND 1 access, `8000h–BFFFh` contains cache memory in place of the
workspace and stacks. An interrupt could push its return address into the
wrong bank and run with hidden workspace. BIOS `READ` and `WRITE` therefore
mask interrupts across mapping and cache work.

`CDI` saves the preceding interrupt state through `IFFGET`. Its `LD A,I`
copies the interrupt flip-flop to P/V. An NMOS Z80 can clear that flag when
accepting an interrupt during the instruction, so `IFFGET` repeats a clear
result. `CDI` then executes `DI` and saves flags
in `CIFF`.

On exit, `BRET` converts Z to `A` = 0 for success or 1 for error. `CEI`
reenables interrupts only if `CIFF` records them enabled at entry. Calls
made with interrupts off return with them off. `VFLUSH` uses the same pair.
`MVCOPY` calls `IFFGET` and retains a separate
state copy.

As described in Chapter 16, a program or service must enable maskable
interrupts. The executable ROM `EI` sites restore saved state: `CEI`,
`RXBITS`, `TXBYTE`, `MVEND` and `VPAIR`, which writes the VDP's registers. Boot also installs `EI` followed by `RETI` at
`0038h` when no resident jump is retained. That stub can run on an interrupt
or a program's `RST 38h`. `DI` cannot block NMI.
The NMI conditions from Chapter 15 still apply.

Programs that enable interrupts must schedule disk operations around
required response times. If all 30 lines are dirty, a cache miss can keep
interrupts off while Tecos writes up to 30 blocks before reading the
requested block. For a directory write, one of the 30 lines holds the
directory block. `CFLUSH` skips that line, leaving at most 29 data writes
followed by the directory write with interrupts off.

Console output can write one waiting block with interrupts masked.
A console read or a BDOS status check (function 11) can write up to
30 blocks with interrupts masked throughout. BIOS `CONST` can write
at most one. Finish and close files, or call function 48, before a
section of code that depends on timing.
