---
title: Reset and boot
parent: Tecos
nav_order: 16
nav_group: "Inside Tecos"
---

# 16. Reset and boot

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

When a program returns to the prompt, Tecos performs a warm boot.
It prepares memory for the next command and keeps the drives,
services and command history. Reset or BIOS entry 0 instead starts
cold boot. It checks RAM and rebuilds workspace, mounts and cache before
joining the warm path.
[Chapter 15](15-state-and-memory.md#the-workspace-across-a-program-exit) maps
the clearing boundaries. Here the order of operations explains which state is
usable at each step.

## The reset instruction

Reset begins at `0000h` while Tecos code lives at `C000h`. The latch resets
to `00h`, mapping the first 2 KiB of ROM into `0000h–07FFh` as well as
`C000h–C7FFh`. Bit 0 controls that overlay. The initial JP RSTENT enters high
ROM before the overlay is removed so execution continues from unchanged
storage.

RSTENT distinguishes reset from a low-RAM exit by reading `0002h`. The overlay
supplies HIGH(RSTENT), the first jump's high target byte, selecting COLD. With
the overlay off, the usual JP BF03h at page zero supplies `BFh`, selecting
warm boot.

The warm alternative handles a jump to `0000h` with EXPAND 1 still visible.
BF03h then lies in that bank's unused zeroed region. Execution proceeds
through NOPs to the ROM jump at `C000h`. Warm boot selects EXPAND 0 and
attempts pending writes. This recovery requires reaching the page-zero jump. A
return on a hidden stack has the separate problem described in [Chapter
15](15-state-and-memory.md#expand-1-and-the-stack-boundary).

COLD disables maskable interrupts, places SP at `8000h` and writes LATCLAS,
`01h`, to the latch. This removes the overlay and selects EXPAND 0. It selects
interrupt mode 1 with entry `0038h`. Interrupts remain disabled until a program or service
enables them. BIOS routines such as CEI restore enabled state only if saved at
entry. Writing EI into the default `0038h` handler
does not execute it. A qualifying resident jump there is preserved instead.

## Cold-boot order

Two steps must come early in cold boot. Tecos must save the drive
selection before clearing the old workspace. It must also test the RAM
banks before using either one for a stack.

1. `DI`, the fixed-RAM boot stack at `8000h`, `LATCLAS` and interrupt
   mode 1 establish the initial execution state.
2. `RSLCAP` checks the old RAM and saves a recognised drive selection
   before any of its evidence is cleared.
3. The page-zero clear writes all 256 bytes and sets `LATCHV`, the latch
   shadow, to `LATCLAS`.
4. `RAMCHK` checks the bank window at `8000h–BFFFh` and the second RAM bank
   behind it. It returns only after both checks pass.
5. The workspace clear runs from `WSBASE` to `WSEND`. `SP` then moves
   to `STKTOP`, the BDOS stack. No program is using that stack yet.
6. `CONINIT` starts serial input/output, reads the Matrix switch and probes
   the VDP. With that switch on the ROM's 20 × 4 LCD becomes the console.
   Otherwise serial remains selected. A VDP that answers is only recorded
   here. Its console needs `VDP.SVC`, which startup loads later.
   The banner goes to the selected console.
7. `MEMINIT` clears EXPAND 1 and marks every cache line empty before
   mounting needs a cache line.
8. `COLDRT` sets the BDOS stack afresh. `LCDINIT` clears the LCD unless it is
   the console.
9. `SDINIT` starts the card. `MOUNT` reads and validates the container
   table through the cache and fills the drive table. Either failure jumps
   to `DIAG`, the diagnostic prompt.
10. `ALVINIT` reserves allocation vectors and the three-byte BDOS entry
    stub. `RESEL` applies a saved selection only if it can match the
    retained volumes to this card and fit their vector slots.
11. `PZTOP` receives the stub address as the top of the transient program area
    (TPA). There are no loaded services yet.
12. The ROM's seventeen BIOS jumps are copied to `BF00h`. Warm boot
    leaves this RAM table in place, including replacement entries.
13. `SHOWVOL` prints one console line per mounted drive and keeps each label
    for the prompt. A read-only drive is marked.
14. Page zero's drive byte receives A, with user area 0. SYSTEM's drive is
    recorded for program lookup.
15. The shell is selected and `STARTUP.CMD` is marked to run. A key held on
    the hexadecimal keypad skips both, so the ROM's own prompt appears instead.
    Execution continues into warm boot, whose `PZINIT` builds page zero once.

Page-zero clearing sets IOBYTE to zero for TTY serial. With the matrix
keyboard present `LCCINIT` changes its console field to 3, UC1. That name means
the LCD until `GLCD.SVC` supplies the graphics display. This occurs before
banner output. With Matrix off the console remains serial.

Boot can continue with no LCD fitted. LCDWAIT polls its busy flag at most 256
times per command or character so absence adds a bounded delay. When the LCD is
not the console, the ROM clears it at cold boot and leaves it to programs.
[Appendix G](appendix-g-tec-1g.md) gives the connections.

A diagnostic `R` retries from step 8 through COLDRT. It resets the stack
before starting and mounting the card again. Existing memory is retained
and no second banner is printed. MOUNT clears its table-block marker so
validation rereads required table blocks from the card even if cached.

![Cold boot initialises the machine. Warm boot rebuilds selected state and attempts pending writes while retaining the resident environment.](/images/tec-os/boot-paths.svg)

## RAM before the workspace

The resident workspace and stacks require `8000h–BFFFh`, with cache storage in
the other bank. The prompt's history is part of that workspace.
RAMCHK must establish both bank views before console
initialisation while still using the fixed-RAM stack.

RAMPAT writes `55h` at `8000h` and `AAh` at `BFFFh` before reading either. It
repeats with the patterns exchanged. A floating bus at an empty U9 socket
therefore cannot pass merely by returning the last value written.

A second test checks that selecting another bank reaches different storage.
DETECT receives LATEXP and `8000h`. It saves the byte in each view, writes the
first byte's complement with the bit set and then rereads with the bit clear.

If the original byte changed, both views address the same RAM. DETECT
restores the original byte and returns 1. If it stayed the same, the
banks are separate. DETECT restores both bytes and returns 2. It avoids
stack access while the bit is set because that view may hide the stack.

A failed end-byte test or any result other than 2 enters RAMBAD. It sends
`Tecos needs 64K RAM` directly through TXBYTE and loops. TXBYTE requires only
serial hardware, ROM and the fixed stack, so the failure can be reported
before console workspace exists.

After workspace and console setup, MEMINIT zeros all 16 KiB of EXPAND 1. It
marks the 30 cache lines empty by filling their 120 key bytes with `FFh`. With
the banked stack hidden it uses registers and LDIR until EXPAND 0 is restored
before return.

## Retained drive selection

Power-on and button reset produce the same CPU reset signal. Power-on RAM is
arbitrary but a button reset can leave valid Tecos state. RSLCAP reads page
zero, STUBAD, the three bytes it addresses and the drive table to recognise
that state. It executes no old RAM.

RSLCAP accepts the old layout only under these conditions:

- `0000h` contains `JP BF03h`, the RAM BIOS warm-boot entry.
- `0005h` contains a `JP` opcode.
- The word in `STUBAD` points to three bytes containing `JP BENTRY`,
  where `BENTRY` is this ROM's BDOS entry.
- The word at `0006h` is at least `7A00h`, the lowest service page. It
  equals `STUBAD` or names a page boundary no higher than `STUBAD`'s page.

The `7A00h` floor is tested before STUBAD comparison. The page-boundary
alternative permits a resident service's lower entry word. PZTOP is not
compared because it may still hold the previous committed ceiling during INIT.
A reset after a hung INIT can therefore be recognised. Matching depends on
this build's STUBAD location and BENTRY address, so another layout may fail.

Recognition copies the 24-byte drive table to RSLBUF at `0100h`. That
fixed-RAM buffer survives clearing and diagnostic retries. Failure instead
marks the saved A geometry zero and uses the card's defaults.

Page-zero jumps are cleared early and restored only after mounting. Reset
during that interval, including at diagnostics, cannot recognise the previous
state because the required jumps are absent.

RESEL runs after mount and vector allocation so the card's normal policy still
determines slots and TPA. Its first phase changes no assignments. It compares
card descriptors against every saved drive using all eight entry bytes: start,
length, geometry and flags. Each descriptor must match the first eligible
saved drive and fit its vector slot. On a card with a SYSTEM volume a saved set
whose drive C is not an 8 MiB volume is refused at once.

A read failure, undersized slot or unmatched saved drive leaves the complete
default selection intact. Only a complete match enters the second phase, which
copies saved entries and matched indexes and builds their DPHs. This phase
completes without card reads or a failure exit. A saved empty drive remains
empty even if the card assigns it a volume by default.

Here `cd asm` at `A:WORK>` puts ASM on drive A in place of WORK. After reset the
descriptors still match, so the greeting returns with ASM on A:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs 'CD ASM' @reset. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:ASM>
```

Only volume assignments survive that recognised reset. Cold boot clears page
zero, workspace and EXPAND 1. It discards loaded services, registry, open-file
state and cache data. The workspace clear empties the prompt's history too. Startup
then runs again and loads the display drivers a board needs. The first console
is chosen again from the Matrix switch.

Reset loses dirty bytes still in cache. Already written card bytes remain with
no rollback. Later resets may keep reapplying the assignment while recognition
and descriptor matching succeed. Power cycling normally removes recognisable
RAM and resetting during cold boot clears it as described above. [Appendix
D](appendix-d-error-messages.md#write-lost) gives failed-write recovery rules.

## Page zero and vector lifetime

Program code can overwrite page zero, so every completed boot rebuilds its
entry jumps. PZINIT writes JP BF03h at `0000h`, the PZTOP jump at `0005h` and
JP BENTRY at the stub. Cold and warm paths share this operation. It preserves
IOBYTE at `0003h` and the drive at `0004h`.

PZSWP then sweeps restart slots at `0008h–003Fh`. RST 1–6 each receive seven
zeros and RET whatever they hold, making an RST return without changing
interrupt state. At `0038h` a JP survives only above PZTOP in resident memory
or ROM. Its three bytes remain while the other five are cleared.

A target equal to PZTOP, the first byte of the lowest service or bare stub, is
cleared. PZTOP plus one survives. Otherwise `0038h` receives EI, RETI and
zeros.
A preserved JP bypasses that default for both mode-1 interrupts and
explicit `RST 38h`.

Program vectors into the TPA therefore expire on exit. Removal raises the
ceiling before sweeping so vectors into freed service pages expire too. Failed
INIT cleanup uses the same sweep when it releases pages. [Chapter
15](15-state-and-memory.md#page-zero-is-rebuilt-selectively) locates the other
fields.

## Warm boot and pending writes

The page-zero jump reaches WBOOTR through the second RAM BIOS entry at
`BF03h`. The CCP's inherited `0000h` return word makes a program's final RET
follow it. `JP 0000h`, BDOS function 0 and an accepted function 47 also reach
warm boot.

Some exits first cancel the current command remainder through CHDROP. These
include empty-line `^C`, `^C` at a page pause and default-mode BDOS errors. Function 45's returned-error modes avoid that error exit. A default
selection error such as `Bdos Err On B: Select` prints and waits for a key
before cancellation.

The shell and the ROM's own prompt both read a line with function 10. Press `Ctrl+C` before typing anything. The second prompt below
appears after warm boot. The startup greeting doesn’t run again.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs '^C'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>
A:WORK>
```

Warm boot reconstructs the environment in this sequence:

1. `DI` disables maskable interrupts. `LATCLAS` is written to `LATCHV`
   and the port before `SP` is set to the BIOS stack. Selecting EXPAND 0
   first makes that stack visible.
2. `VIDICLR` ends any program's VDP interrupt session, even with no claim.
   With `VDP.SVC` loaded it asks the driver to rewrite register 1 with the
   interrupt off. On a detected chip with no driver it writes `80h`, which
   also blanks the display. `HWVREL` then releases any program claim and
   restores the driver state. With `VIDICLR`'s write first, the chip's interrupt is off before page zero is rebuilt. The source makes no promise about the
   board's NMI wiring.
3. `PZINIT` rebuilds the entry jumps, stub and restart vectors.
4. Bit 7 of `SVCBSY` is cleared. An interrupted service `INIT` or `REMOVE`
   does not leave the loader busy.
5. `CPMINIT` clears `CCPCLR` through the byte before `BDOSRME`, including
   the BDOS state and error mode. One key waiting for the BDOS is saved
   across the clear. It keeps the command text above that span, restores DMA to `0080h`, sets the command maximum to 127 and
   fills the CCP stack guard with `A5h`. It also clears `BUFOK`, invalidating
   the old no-pre-read key.
6. `VREST` restores the display mode for a video console. `VTREGR` resets
   the scroll region to the whole screen.
7. `CWBOOT` tries once to write every queued block. Blocks that fail stay
   queued. The rest of the command line is dropped and the return code becomes
   a failure. A notice reports `Write pending`, `Cache clear` or `Write error`.
8. `CCPENT` receives the page-zero drive byte in `C`.

BUFOK clearing prevents an old continuation key from skipping a required block
read. A fresh type-2 allocation may still start by clearing its block instead
of reading.

A replacement command from function 47 also depends on the flush. When every write succeeds its replacement
command runs. When one fails the command is dropped and the unwritten data stays
in the cache.

CCP entry selects its stack, sets WRFLAG and calls BDOS 13. That flagged reset
retains clean logged-in drives whose allocation-vector sums match. A changed
directory requires scanning to its recorded mark and a vector mismatch
requires a full scan. The CCP then loads `SHELL.COM` from SYSTEM. The shell
reads `STARTUP.CMD` a line at a time and keeps its place in resident memory
across each warm boot. [Chapter 22](22-chains-across-warm-boot.md) follows that
exchange.

### Bootstrap recovery before commands

Disk reset and saved-drive selection use returned-error mode. If either fails
the CCP drops the login state and any waiting commands, keeps the unwritten
data and prints:

```text
Disk reset failed
Enter retries
```

Nothing else runs until the default drive can be read. Enter tries again.
Other keys do nothing. This path does not start the card again or compare its
identity, so put the same card back before pressing Enter. Startup that had not
yet begun still runs afterwards. The `R` at the cold-boot diagnostic prompt is
separate.

## Boot costs

These measurements are from an early Tecos build, `be50c71`, on the host model
with a serial console. Starter 135 loads its shell and drivers differently and
has not been timed. The figures show the relative cost of each step. At 4 MHz
each 4,000,000 T-states represents a second.

Cold boot took 1,371,831 T-states from reset's first instruction to CCP entry,
about 0.34 seconds. Clearing EXPAND 1 used most of MEMINIT's 346,677. Reading
container block 0 took 219,232. Each serial character took 9,448.

An unchanged warm boot took 32,494 T-states, about 8 milliseconds, and read no
card blocks. After a sixteen-record file was written on A the same interval took
146,209. Rebuilding A's vector through the last used directory entry added
roughly 114,000 with all reads supplied by the cache. An ordinary program's
function 13 instead logged A out and scanned the whole directory, taking
1,063,001 T-states even from cache. The first selection of B after cold boot
read 32 directory blocks for its 512 entries and took 9,159,227.

The automated warm-boot test uses a different card and limit. Its unchanged
case requires no block reads, an unchanged vector and at most 386,604 T-states.
