---
title: State and memory inside Tecos
parent: Tecos
nav_order: 15
nav_group: "Operating system internals"
---

# 15. State and memory inside Tecos

Run a program, then press Up at the prompt. You can recall the command
because warm boot preserves the history. The next program starts with
a fresh file buffer address, even if the first program changed it.

A label names a place in the source. For example, `CWBOOT` in
`src/cache.asm` marks the routine that writes queued blocks at warm boot.
`CHPOS` in `src/ram.asm` names a byte that tells the shell why it started.
On the starter card, type `cd a:tecos-src`, then `ted a:cache.asm`.
Press `Ctrl+F`, type `CWBOOT:` and press Enter. Leave with `F10` and
open `ted a:ram.asm`. Use `Ctrl+F` again for each of `CHPOS:` and
`LOADBUF:`. Leave with `F10` and type `cd a:work`.

On a PC, search the ROM map from your build,
`dist/tecos.d8.json`, for a label’s source file, line and address.

ROM holds the CCP's command processing, BDOS file and console operations and
BIOS device routines. RAM holds their changing state.

In EXPAND 1, outside
the TPA, Tecos keeps copies of 512-byte card blocks. This
[cache](19-cache-and-persistence.md) can hold changes until Tecos
writes them to the card.

`SHELL.COM` runs in the TPA itself. It leaves a small
record of its position in the workspace so that the next copy can continue. The
prompt's command history is in the CCP's workspace, below the span warm boot
clears. That’s why Up recalls your command after the program exits.

## Two banks at the same addresses

The Z80 sees 64 KiB of addresses. Fixed RAM covers `0000h–7FFFh` and ROM
covers `C000h–FFFFh`. The intervening `8000h–BFFFh` window selects a 16 KiB
half of U9 RAM, EXPAND 0 or EXPAND 1. Switching changes the storage visible at
those addresses.

During ordinary program execution EXPAND 0 supplies upper program memory,
workspace and stacks. Selecting EXPAND 1 replaces them with cache storage.
Thus `BF00h` addresses the RAM BIOS table only in EXPAND 0. Fixed RAM and ROM
remain accessible in either view.

System-latch bit 2 at port `FFh` selects EXPAND 1 when set. Bit 0 removes the
boot overlay when set. After reset the overlay maps the first 2 KiB of ROM at
`0000h–07FFh`. Cold boot writes LATCLAS, `01h`, to remove it and select EXPAND
0.

Temporary switches must preserve the other latch bits. Tecos records the
write-only port's normal value in LATCHV at `0040h` in fixed RAM. A switch
reads that byte, sets bit 2 for the port write and restores the saved value
afterwards. Cache lookup uses this sequence. Caps Lock's bit 7 survives it and
keyboard toggling updates both LATCHV and the port.

CP/M assigns `0040h–004Fh` to BIOS scratch. Tecos uses only `0040h` and
leaves the remaining fifteen bytes zero after cold boot. Console state is
in the workspace. MVCOPY can reach buffers below `8000h` directly while
the cache bank is selected because fixed RAM stays visible.

![Fixed RAM and ROM remain visible in both bank views. Selecting EXPAND 1 hides upper program RAM and its stacks.](/images/tec-os/bank-window.svg)

## The workspace across a program exit

Each build fixes the workspace layout. BIOS, CCP and BDOS blocks lie below the
`BF00h` RAM BIOS table and each ends in a stack. SD state, cache controls and
other retained bytes lie above it. ram.asm reserves this storage with DS. Boot
code supplies initial values rather than copying workspace bytes out of ROM.

Cold boot clears the workspace from `WSBASE` up to the end marker `WSEND`.
Warm boot clears only the region from `CCPCLR`, the first scratch byte, through
the BDOS block's end. The CCP file control blocks and command history lie below CCPCLR.
The command line itself lies above the BDOS block. Between them are
the parser’s temporary storage, the CCP stack and the BDOS state. This
placement preserves unexecuted command text across exit while resetting the
next program's BDOS environment.

The table summarises what survives a warm boot.

| Storage | Warm-boot treatment |
| --- | --- |
| BIOS disk and display state | Outside the clearing sweep, with selected fields restored separately |
| CCP FCBs and command text | Outside the sweep |
| CCP working state and BDOS block | Cleared by `CPMINIT` |
| RAM BIOS jump table | Left in place |
| State above that table | Outside the sweep, with selected fields updated separately |
| EXPAND 1 | Outside the sweep, with dirty cache lines flushed |

Outside the cleared area, warm boot restores EXPAND 0 and the saved latch
value (`LATCHV`), releases a VDP claim and clears the loader busy flag. It restores display mode and full-screen scrolling. CPMINIT reinstates
DMA at `0080h`, command maximum 127 and the `A5h` stack guard. It also saves
and restores the BDOS's one pending key, so a key typed as a program ends
reaches the prompt.

CPMINIT also clears BUFOK. The next write can no longer rely on a
previous write to skip reading the block first. Newly allocated blocks may still qualify for a clear
without reading. Warm boot tries to write every queued block. Blocks that fail
stay queued. `CWBOOT` writes 2 to `CHPOS` to cancel the rest of the line.

The retained BIOS block includes drive assignments and the logged-in vector.
The shell's position, the open script and the command line lie between the
cleared span and the BIOS table. Above the table sit the registry and the
return code. Warm boot can reuse these while
reconstructing the next environment. Cold boot clears them after reset,
although recognised volume assignments may be reconstructed.

Cold boot copies seventeen three-byte BIOS jumps to `BF00h`. Warm boot
preserves that copy and therefore preserves replacement entries. Allocation
vectors are filled when their drives log in. Separately PZINIT rewrites the
three-byte BDOS entry at every warm boot.

The build positions WSBASE so the lower workspace ends at `BF00h`. Retained
storage resumes after the 51-byte table at `BF33h` and continues to WSEND.
Build checks keep those reservations below ROM but do not constrain every
store a program might make. [Appendix
C](appendix-c-memory-map.md#the-resident-workspace) lists internal variables
and addresses. Applications obtain dimensions through INFO, which returns VWID
in L and VHGT in H, instead of reading private variables.

## Allocation vectors below the workspace

Below the fixed workspace, allocation vectors vary with the card. A vector
marks each used allocation block with a set bit. Login constructs it from the
directory and later allocation scans RAM. To find its size in bytes, divide the last block number (`DSM`) by
eight, discard the remainder and add one. Block numbers start at zero. G2M's 511 requires 64 bytes and G8M's 2047
requires 256.

A drive's 16-byte disk parameter header, DPH, includes the vector pointer set
by ALVINIT after mount. ALVINIT subtracts slot sizes from WSBASE in drive
order. Format 1.1 may specify a nonzero drive count. That reserves a slot for
each drive in the count, even one with no volume. A and B are the working
drives. Their slots are 64 bytes each, or 256 each when the card holds an 8 MiB
volume that could go there. C takes the 256 bytes that SYSTEM needs. Any volume
offered for A or B then fits either one.

Without a drives field, as on format 1.0 cards, only mounted drives receive
slots sized to their DSM. DRVSLOT records 0 for absent, 1 for 64 bytes and 2
for 256. Later mounts must fit the cold-boot slot.

ALVINIT subtracts another three bytes below the lowest vector for the BDOS
stub. STUBAD records its address and PZINIT writes JP BENTRY there. With no
services the stub address is PZTOP and the word at `0006h`. A resident service
allocates whole pages below it. Its relocated header begins with another JP
BENTRY and lowers `0006h` to its base page.

On the starter card the workspace begins at `BA59h`. A's vector is at `BA19h`,
B's at `B9D9h` and C's at `B8D9h`. The stub occupies `B8D6h–B8D8h`. This leaves
47,062 TPA bytes at `0100h–B8D5h`. The shell takes none of them while another
program runs. A display driver lowers the boundary to `B500h` or `B400h`.
[Appendix C](appendix-c-memory-map.md#the-cpu-s-address-space) records these
layouts. The workspace below `BF00h` is 1,191 bytes and warm boot clears 345 at
`BCF3h–BE4Bh`. Above the table 205 bytes occupy `BF33h–BFFFh`.

## Page zero is rebuilt selectively

Page zero supplies entry points at fixed addresses. After cold boot clears all
256 bytes, PZINIT writes JP BF03h at `0000h` and the PZTOP jump at `0005h`.
Warm boot repeats them and rewrites the stub while retaining IOBYTE at `0003h`
and the drive at `0004h`.

Restart slots have a separate lifetime rule. A sweep gives RST 1–6, `0008h`
to `0037h`, seven zero bytes and RET whatever they hold. At `0038h` it retains
a JP only above PZTOP, in resident memory or ROM, and otherwise writes EI,
RETI and zeros. Cold boot's interrupt mode 1 routes maskable interrupts to that
address.

Before launching a program the CCP fills the `005Ch` FCB and `0080h` tail,
which later doubles as default DMA. The CCP also writes load drive at `0050h`.
The CCP copies the command FCB’s drive code there, 0 for current,
1 for A and so on, so a program found on SYSTEM gives 3 on a starter
card. [Appendix
C](appendix-c-memory-map.md#page-zero) lists the fields.

<a id="four-stacks-for-different-stages"></a>

## Five stacks for different stages

Cold boot needs a stack before testing banked RAM. It sets SP to BOOTSTK at
`8000h`, with pushes going into fixed RAM below. Only after the check and
workspace clear does it select the BDOS stack at STKTOP. COLDRT resets that
stack for every diagnostic retry. Initial console setup, banner, mount, drive
listing and diagnostics use it before CCP entry.

Warm boot must clear the CCP and BDOS stacks without using either. It selects
EXPAND 0 first and sets SP to BSTK, the 48-byte BIOS stack's top. Later the
CCP uses its own 56-byte CSTKBAS–CSTKTOP stack. Launch pushes the warm-boot
word before jumping to `0100h`, leaving 54 bytes for program calls and saves.

BDOS entry saves the caller's SP in OLDSP and selects its 64-byte
STKBASE–STKTOP stack. Function work and its BIOS calls use that stack. The
result path reinstates SP so the caller's return word stays on its own stack
throughout.

An eleven-byte guard lies below the CCP's stack. Warm boot fills it with
`A5h`. Another value proves an overwrite but does not identify its source
instruction.

A service adds to the stack depth of its caller. The table at `SVCLIM`
limits the extra space all services together can claim to 8 bytes on
the BDOS stack, 12 on the BIOS stack and 12 on the CCP stack. Allow
separately for any interrupt handler you install.

Housekeeping writes queued blocks and prints notices on a fifth stack of 56
bytes at `BFADh–BFE4h`, with a two-byte guard below it.
Tecos restores the caller’s SP afterwards. A console hook called from this
stack must still not enter the BDOS.

[Appendix C](appendix-c-memory-map.md#the-stacks) lists reservations and
addresses.

Tecos supplies no handler for NMI. Its entry at `0066h` is inside the default
FCB at `005Ch`, so keep the keypad NMI jumper disabled.

## EXPAND 1 and the stack boundary

The cache bank holds 30 lines of 512 bytes at `8000h–BBFFh`. Four-byte block
keys occupy `BC00h–BC77h` and dirty bytes occupy `BC80h–BC9Dh`. `FFFFFFFFh`
marks an empty key. A nonzero dirty byte means the line is newer than the
card. The final 768 bank bytes at `BD00h–BFFFh` are unused. Source fixes these cache addresses.

Cold boot clears the 16 KiB bank and empties the cache. Warm boot retains its
storage and flushes writes. No
public BDOS, BIOS or numbered hardware call allocates an EXPAND 1 program
buffer. Direct writes can corrupt a cached block that is later sent to the
card.

The BIOS, CCP and BDOS stacks occupy EXPAND 0's window. Selecting EXPAND 1 hides
them with the workspace and BIOS table. A PUSH writes the other bank and a POP
after switching back reads different storage. Calls, returns and interrupts
use the stack too. Resident routines therefore disable maskable interrupts and
retain temporary values in registers during EXPAND 1 access. A BIOS cache operation
stores entry interrupt flags in CIFF rather than on the hidden stack. It
restores them after switching back.

Cache lookup, RAM detection and SD block loops follow that visibility
constraint. MVCOPY transfers directly between a cache line and fixed RAM with
EXPAND 1 visible. For an EXPAND 0 buffer it switches for every byte's read and
write. Registers retain the temporary byte until the normal bank returns.

A program stack in EXPAND 0 is hidden by the same switch, including its return
word. Page zero remains visible but `0005h` may now point into a cache line.
Normal BDOS calls and balanced returns depend on restoring the program's
ordinary memory view.
