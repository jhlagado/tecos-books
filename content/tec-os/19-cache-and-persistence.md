---
title: Cache and persistence
parent: Tecos
nav_order: 19
nav_group: "Inside Tecos"
---

# 19. Cache and persistence

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A save operation can return while the newest file bytes still exist only
in RAM. The cache collects 128-byte records into 512-byte card blocks before
writing them. A *flush* writes those changed blocks to the card. Until it succeeds,
a power cut can still lose the changes.

Retaining those blocks avoids repeated slow card transfers. A host-model
block read takes about 55 milliseconds because the driver transfers bits
individually, as Chapter 18 explains. Directory scans revisit the same
blocks, so a cached copy in EXPAND 1 replaces later card reads with memory
copies. Writes use those same lines. Data on the logged drive accumulates
in several lines. Other drives share a pending block until a flush point.
An ordinary system call can write one completed block before it
starts its usual work. No timer writes them while the program owns the CPU.

The timings in this chapter were measured on early Tecos builds and have not
been repeated on starter 135. They show relative cost. The behaviour described
around them, and the failed-write capture, are current.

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
card ([Chapter 16](16-reset-and-boot.md)). Mounting reads the container table into an ordinary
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
access, as [Chapter 15](15-state-and-memory.md#expand-1-and-the-stack-boundary)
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
If none is freed, the operation fails without discarding acknowledged data.

The write queue is separate from that clean-line replacement policy. A dirty
line keeps its place in the order in which lines first became dirty. Writing it
again does not move it. A pass over the queue works from a fixed copy of that
order, so a line that fails is passed and later lines still get their turn.

### Read costs

A cached read is far cheaper than a card read. On the model a directory record
found in the cache took 13,538 T-states including the lookup and the copy to
`DIRBUF`. A miss took about 235,000, or 59 milliseconds at 4 MHz.

The copy cost depends on the DMA address. `CRDREC` and `CWRREC` select source
and destination banks through `XMSRC` and `XMDST`: 0 is the program view and 1 is
EXPAND 1. They call `MVCOPY`. Below `8000h` the program's memory stays visible
with EXPAND 1 selected, so that part of a copy uses `LDIR`. A buffer in EXPAND 0,
such as `DIRBUF`, shares the window with the cache. The copy must then switch the
latch between each byte read and write. A hit copied to `0080h` took 4,565 to
6,334 T-states. Programs that read whole files gain from a buffer below `8000h`.

READ measures the effect over a whole file. It opens the command-line file and
repeats function 20 reads to `0080h`:

```asm
; READ: open the file named on the command line and read it to the end.
BDOS    EQU     $0005
FCB     EQU     $005C           ; the name from the command line
        ORG     $0100
        LD      DE,FCB
        LD      C,15            ; BDOS function 15: open a file
        CALL    BDOS
        INC     A               ; FFh, no such file, becomes 0
        RET     Z
NEXT:   LD      DE,FCB
        LD      C,20            ; BDOS function 20: read a record to 0080h
        CALL    BDOS
        OR      A               ; 0: a record was read
        JR      Z,NEXT
        JP      $0000
```

With a 12,288-byte file the first run after cold boot took 1.65 seconds and the
second 0.33, about a fifth as long. Both include loading READ. A file that fills
the cache loses that advantage. With a 15,360-byte file the two runs took 2.04
and 2.10 seconds. Its data alone fills all thirty lines. Directory and program
reads also need lines, so each data block is replaced before the next run
reaches it.

## Two kinds of drive

The *logged drive* is the drive selected at the prompt. The CCP
stores its number in `BOOTDRV`. For example, at `A:WORK>` a write to
`B:NOTES.TXT` goes to a different drive even if the program selects
B with function 14. Prompt drive changes set it, as does warm
boot using the drive left at 0004h. A program's function 14 leaves it
unchanged. That drive can retain several dirty blocks. All other volumes
share one pending-block boundary in `CPEND`, and changing blocks flushes it.
Read-only volumes reject writes.

Ordinary entry service writes finished blocks between calls. It passes over the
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
   reader give only the ordinary entry opportunity.

The table shows when Tecos must try each write. A failed attempt can
leave data in memory. Ordinary
entry service may write it sooner. Neither cold reset nor power loss preserves
dirty RAM.

| Write | Reaches the card | A reset before then loses |
| --- | --- | --- |
| Data on the logged drive's volume, written behind | at the next console read, directory write on any volume, write that needs a line when all are changed, function 48, drive change, `CD` or warm boot | the changed blocks since the program's last key wait or directory write, up to 30 |
| Data on any other volume, coalesced | its pending block at the first of: a console read, any directory request, a write to another block on any drive, function 48, a drive change, `CD`, warm boot | at most one block, 512 bytes |
| A directory write, on any volume | before the call returns, after every changed and kept data line; refused if one fails | nothing that the call reported done |
| Any write to a read-only volume | never: refused | nothing |

The starter boots with A logged. A BDOS, ROM service or returning BIOS call can
write one finished block before its normal operation. Printing through the BDOS
and reading the directory give further opportunities. Calls made inside another
call do not start a second pass.
A prompt after `Write pending` is not proof that the card is current.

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

An early build timed the same files written with A logged and with B logged. In
every case the destination was B. The number of card writes was the same:

| Bytes written | A logged, seconds | B logged, seconds | Card writes |
| ---: | ---: | ---: | ---: |
| 2,048 | 2.782 | 0.488 | 6 |
| 4,096 | 3.069 | 0.767 | 10 |
| 40,960 | 8.607 | 6.205 | 85 |

The A-logged times include B's first directory scan, which the B-logged runs had
already done, so most of the constant difference is that scan. The 40,960-byte
file needed 80 data writes and five directory writes. Eight records share a
kilobyte and four share a card block, so the write count follows the file's size
rather than its number of record calls.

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

A delayed write can fail after its data call succeeded. Warm boot keeps the
bytes and drops the rest of the command line. A notice reports the failure
separately:

- `Write pending` appears once while blocks are waiting to be retried.
- `Cache clear` follows when every waiting block has been written.
- `Write error` reports a failure that left nothing to retry, such as a
  directory block that was dropped.

In function 45’s silent `FFh` mode, Tecos defers the notice until
messages are enabled again.

`Cache clear` covers cached records. It does not close a file or rewrite a
dropped directory entry. After `Write pending` a prompt alone does not mean the
card is current. Put the same card back and wait for `Cache clear`. A cold reset
discards the waiting data.

Reinserting a card neither starts it again nor identifies it. Warm boot and
`Enter retries` do not either, so another card in the socket could receive the
waiting blocks. Failed blocks make each retry slow and occupy cache lines until
they are written.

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

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card nodata.img 'COPY C:STARTUP.CMD B:X.CMD' '@start DIR B:' '@run 300'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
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
fails in the same way, including the one that loads the shell from C. Put the
right card back or reset the machine. A reset discards the waiting data.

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
required response times. A read miss masks interrupts for roughly 235,000
T-states, or 59 milliseconds. A directory write or console read can keep
them masked while every dirty line transfers. At 217,338 T-states per `CWRITE`, thirty
lines imply about 6.5 million T-states, or 1.6 seconds, for data transfer
alone. This is a model-based estimate, not a measured all-dirty flush or
a physical-card upper bound.

Avoiding disk calls is not enough for a short interrupt response. Any BDOS, ROM
service or returning BIOS call may first write one waiting block with interrupts
masked. Printing does too. Finish and close files, or call function 48, before a
section of code that depends on timing.
