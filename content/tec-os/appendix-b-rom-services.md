---
title: B. The ROM table and hardware services
parent: Tecos
nav_order: 102
nav_group: "Reference"
---

# Appendix B. The ROM table and hardware services

_Tecos 0.1, ABI 6.17._

For ordinary file and console operations use the [BDOS functions](appendix-a-bdos-functions.md).
For a BIOS operation call its jump in RAM. For a Tecos service check the ROM
header first, put the selector in C and call `TEC_SVC`. To use a driver
extension, find its table with `TN_FIND` and call the address stored at
the required offset.

## The BIOS jump table

Cold boot copies 17 three-byte jumps to the RAM table at `BF00h`
in EXPAND 0. Warm boot leaves
the jumps and any installed hooks in place. The word at `0001h` points
to `WBOOT`. Subtract three to find the start of the table.

| Address | Entry | Operation |
| --- | --- | --- |
| BF00h | BOOT | Cold start. Read the card layout and run startup. |
| BF03h | WBOOT | Warm start. Return to the command processor. |
| BF06h | CONST | A = FFh if input is ready, otherwise 0. |
| BF09h | CONIN | Wait for a console character and return it in A. |
| BF0Ch | CONOUT | Send C to the console. |
| BF0Fh | LIST | Discard C. There is no list device. |
| BF12h | PUNCH | Send C to the serial port. |
| BF15h | READER | Wait for a raw serial byte in A. |
| BF18h | HOME | Select track 0. BC becomes 0. |
| BF1Bh | SELDSK | C = drive, 0 to 2. HL returns the disk parameter header or 0 on failure. Tecos ignores E. |
| BF1Eh | SETTRK | BC = track. |
| BF21h | SETSEC | BC = sector, 0 to 63. |
| BF24h | SETDMA | BC = address of the 128-byte transfer buffer. |
| BF27h | READ | Read one record into the buffer. |
| BF2Ah | WRITE | Write one record from the buffer. C = 0 for data, 1 for a directory or 2 for the first record of a new allocation block. |
| BF2Dh | LISTST | A = FFh. Test A itself. |
| BF30h | SECTRAN | HL returns the logical sector in BC unchanged. Tecos ignores DE. |

`READ` and `WRITE` check the track and sector at transfer time. The
record number is 64 × track + sector. Both calls restore the incoming
interrupt state and return A = 0 for success or 1 for failure. A successful
data write can still be in the cache. A successful directory write has
reached the card. Use BDOS 48 to flush pending writes.

## The ROM table

| Address | Bytes | Name | Contents |
| --- | ---: | --- | --- |
| C003h | 3 | ABITAB | ASCII `TNA` |
| C006h | 1 | ABIMAJ | 6 |
| C007h | 1 | ABIMIN | 14 decimal (0Eh) |
| C008h | 3 | Retired entry | Returns `TN_EBAD` with carry set |
| BF40h | 3 | TEC_SVC | Jump in EXPAND 0 to the dispatcher |

Check all three signature bytes, require major version 6 and check that
the minor version covers the operation you need. For example, the
following routine requires ABI 6.14 or a later 6.x version. It returns
the column count in L and the row count in H. Both are zero on serial. Carry means the interface is unavailable
or the call failed. The addresses and selector come from `ABI.INC`.

```asm
getSize:
  ld hl,ABITAB
  ld a,(hl)
  cp 'T'
  jr nz,.absent
  inc hl
  ld a,(hl)
  cp 'N'
  jr nz,.absent
  inc hl
  ld a,(hl)
  cp 'A'
  jr nz,.absent
  ld a,(ABIMAJ)
  cp 6
  jr nz,.absent
  ld a,(ABIMIN)
  cp 14
  ret c
  ld c,TN_INFO
  jp TEC_SVC
.absent:
  scf
  ret
```

A foreground hook changes only the destination word at `BF41h`. Save
the old destination and pass unhandled calls to it. Boot and service
page release restore the ROM destination.

## Calling a service

C selects the service. Arguments go in B, DE and HL. Ordinary status
calls return A = 0, Z set and carry clear on success. On failure carry
is set and A holds `TN_EBAD` (1, invalid or refused operation) or
`TN_ENODV` (2, device or route unavailable). Check the individual
results below, especially FIND, PARSE, PAGE and ASCII. A failure can
leave changes in memory, in the cache or on the device.

Allow for changes to AF, BC, DE and HL unless an entry says otherwise.
Calls preserve the incoming interrupt state, IX, IY and the alternate
registers. MOUNT and DESC may change IX and the alternates. RES load
and unload may change IX, IY and the alternates.

The stack column gives the published upper bound in bytes below the
return address, including dispatch. A dash means there is no published
bound here. A transient starts with 54 bytes free below its warm boot
return address. Allow two bytes for each CALL and space for any hooks
and drivers. Set up a private stack before using more space.

An outer call can write a queued card block on a separate worker
stack. A nested call doesn’t start a second pass. GLYPH, PARSE and ASCII
skip this [queued write](cache-and-persistence.md#when-blocks-are-written).
Use these calls in foreground code. Keep MOUNT, PAGE, PRMPT, RES, LINE
and BLOCK outside BDOS. Never print from an interrupt handler.

| C | Service | Arguments and result | Stack |
| ---: | --- | --- | ---: |
| 0 | TN_INFO | B = device flags, DE = ROM version, L = columns and H = rows. Serial gives zero for both dimensions. | 6 |
| 2 | TN_LCD | B = row 0 to 3, HL points to 20 bytes. Writes all 20 including zeros and advances HL by 20. Keeps C, changes AF, B and DE. | 10 |
| 3 | TN_VIDEO | B = 1 to claim the VDP or 0 to release it. An absent VDP gives TN_ENODV. | 12 |
| 6 | TN_KEYS | HL points to eight writable bytes. Each set bit means a key is down. Advances HL by eight and changes AF and BC. | 4 |
| 9 | TN_MOUNT | B = drive, E = container index. Replace the volume on A or B. | 24 |
| 11 | TN_DESC | E = container index, HL points to a 32-byte buffer. Byte 14 gives the current drive or FFh if unmounted. | 24 |
| 12 | TN_DRVR | B = 1 for CRT or 3 for UC1, HL points to the console table. Installation returns HL pointing to the shared row buffer. HL = 0 removes the table. | 4 |
| 13 | TN_FIND | DE points to eight space-padded name bytes, B = minimum version. Carry clear gives the table in HL and removal generation in A. Carry set means no match. | 8 |
| 17 | TN_GLYPH | B = character, HL points to eight writable bytes. Returns eight rows, top first. Advances HL by eight and keeps DE. | 4 |
| 18 | TN_PARSE | HL points to a filename, DE to a 36-byte FCB. HL stops at the delimiter. Carry means a bad name or drive. Keeps C. | 10 |
| 19 | TN_PAGE | Print E without pausing. Carry returns clear. | — |
| 20 | TN_PRMPT | E = drive number. Print the drive and volume label, for example `A:WORK`. | — |
| 21 | TN_ASCII | E = matrix row × 8 + bit, D = 0 or 1 for Shift. Carry clear gives printable ASCII in A and changes D. Other input gives TN_EBAD. | 2 |
| 22 | TN_LCMD | B = LCD command. Zero and function-set commands 20h to 3Fh are refused. | — |
| 23 | TN_LWAIT | Wait for the LCD to become ready. | — |
| 24 | TN_LBYTE | Write raw byte B at the current LCD address. | — |
| 25 | TN_LSTR | HL points to a zero-terminated string. HL stops at the terminator or the first unsent byte. | — |
| 27 | TN_LSAV | HL points to 81 bytes. B = 0 to save or 1 to restore. Advances HL by 81 on success, keeps DE and uses BC as scratch. | — |
| 29 | TN_RES | B = 0 to load, 1 to unload or 2 to query. HL returns the current top and B the removal generation. | — |
| 30 | TN_FRESH | Suppress the new row before the next prompt once. Keeps BC, DE and HL. | 6 |
| 31 | TN_ROW | HL points to B cells. D = row, E = column. B = 0 positions the cursor. Changes AF, BC, DE and HL. | — |
| 32 | TN_LINE | Begin a new output row. On the LCD stay at column zero if the row is already blank. Changes AF, BC, DE and HL. | — |
| 33 | TN_UC1 | B = 1 for the ROM LCD or 0 for the GLCD driver. Select UC1 at the next output. Changes AF, BC and HL. | — |
| 34 | TN_BLOCK | B = 0 to read or 1 to write. DE points to a four-byte little-endian absolute block number, HL to 512 bytes in [program RAM](appendix-c-memory-map.md) below C000h, with EXPAND 0 selected. | 24 |
| 35 | TN_VIEW | HL points to the text, DE just past it. B = 0 for text or 1 for a selection. | — |
| 36 | TN_EDIT | B holds the key. HL points to the text buffer and DE to the display buffer. | 8 |

### Compatibility

| ABI | Operations to check |
| --- | --- |
| 6.4 | Already includes INFO, LCD, VIDEO, KEYS, MOUNT, DESC, DRVR, FIND, GLYPH, PARSE, PAGE, PRMPT, ASCII and the LCD calls 22–25 and 27 |
| 6.6 | Current display routing, DRVR for UC1 and LCD console loan |
| 6.7 | INFO bit 7 always clear |
| 6.8 | RES |
| 6.9 | FRESH |
| 6.11 | ROW with a non-zero count |
| 6.12 | ROW with a zero count |
| 6.13 | LINE and UC1 |
| 6.14 | BLOCK |
| 6.15 | VIEW and continuous output from PAGE |
| 6.16 | Shift and Ctrl with Enter in VIEW |
| 6.17 | EDIT |

The following selectors and all numbers from 37 to 255 return
`TN_EBAD` with NZ and carry set. BC, DE and HL stay unchanged.

| Retired in | Selectors | What to use now |
| --- | --- | --- |
| 5.2 | 15 FONT | GLYPH |
| 6.2 | 1 digits, 4 tone, 5 joystick, 7 cursor, 8 clock | `DIGTONE.INC`, direct joystick input, console cursor positioning and `RTC.INC` |
| 6.4 | 26 file record | `programs/FILEREC.INC` in the Tecos repository |
| 6.10 | 10 UNMNT, 14 LIST, 16 SHELL, 28 SCRPT | Replace a volume with MOUNT and look up a record with FIND. The shell manages its own prompt and scripts. |

## Displays and input

Read B after INFO. Bit 1 tells you whether a VDP answered at boot.
Bit 6 tells you whether it’s the console now. Bit 2 reports only
whether the graphics LCD is in use.

| Bit | Meaning when set |
| ---: | --- |
| 0 | Matrix keyboard enabled |
| 1 | VDP verified on request since reset |
| 2 | GLCD console |
| 3 | Character LCD console |
| 4 | VDP claimed |
| 5 | LCD selected by `CON LCD` |
| 6 | VDP console |
| 7 | Always clear |

At most one of bits 2, 3 and 6 is set. All three clear means serial.
A VDP claim suppresses console drawing on the VDP. UC1 output continues.
Release a held claim when you finish. The driver restores its display
mode and Tecos clears the screen if CRT is the console.

ROW copies cells without interpreting control bytes, wrapping or scrolling.
Bit 7 reverses a cell. Count rows and columns from zero. A start outside
the display gives `TN_EBAD`. A run that reaches the right edge stops there.
The cursor follows the run and stays hidden until the next key wait.
Serial output or a claimed VDP gives `TN_ENODV`.

GLYPH puts five pixels in bits 7 to 3 of each row. A character below
20h in the low seven bits gives a space. Bit 7 of B complements the
whole row. ASCII applies Caps Lock without scanning or consuming input.
Handle shortcuts and control keys before translating printable keys.

VIEW displays a scrollable window on the LCD, GLCD or VDP. Enter returns the
line number in BC and its address in HL. A is 0 for Enter, 1 for Shift+Enter
or 2 for Ctrl+Enter. Esc sets carry. An unavailable display also sets carry.

EDIT handles one key at a time. The first three bytes at HL hold the capacity,
length and cursor position. The text follows. Put the field width in the first
byte at DE before each call. EDIT fills that many cells with the visible text,
an underscore at the cursor and any trailing spaces. The program displays the
result and handles Enter and Esc.

### Character LCD

LCMD, LWAIT, LBYTE and LSTR preserve BC and DE. A busy timeout gives
`TN_EBAD` and leaves the pending byte unsent. LCD and LSAV continue
after a bounded wait, so success alone cannot confirm a panel write.

LSAV saves four rows of 20 bytes followed by the address. Saving leaves
the panel unshifted with incrementing writes, display on and cursor off.
Restoring uses the entry mode, display control and shift last set through
the ROM. A mode other than 0 or 1 gives `TN_EBAD`.

When the LCD is the console, `LSAV` with B = 0 gives the caller
temporary use of the panel.
Console output continues to update the text in memory. Restoring with B = 1 redraws that updated text on the panel. Warm boot
also ends the loan.

## Files and volumes

PARSE initialises the file control block and reads a name such as
`B:NOTE.TXT`. An asterisk fills the rest of its field with question marks.
Check the delimiter at HL before using the result. A space, zero, equals
sign or a byte that cannot fit in the name can end the scan.

Close files before replacing a volume. MOUNT accepts A (0) or B (1).
C (2) is fixed to SYSTEM. Tecos refuses the drive of an open script,
a volume already mounted, an invalid descriptor or a volume too large
for the drive's allocation vector. It flushes changed blocks before
replacing the mapping, resets the drive with BDOS 37 and selects it
again with BDOS 14 if it was the default.

**If MOUNT fails, check DESC before retrying.** With returned BDOS
errors, selection can fail after the new volume is in place. If byte
14 names the intended drive, retry BDOS 14. Mounting the same volume
again will fail. Start a new directory search with BDOS 17. A failed
DESC leaves the caller's buffer untouched.

### Absolute card transfers

BLOCK addresses the whole card. Block zero contains the header.
Check physical capacity separately, protect mounted volumes and SYSTEM
and exclude other writers throughout a table update. Close files and
check that BDOS 48 returns zero before starting.

Each BLOCK call flushes pending writes and masks interrupts during the
transfer. A write invalidates cached blocks and directory and table
buffers. A bad operation, flush failure or card error gives `TN_EBAD`.
A failed write may have changed the card. Read back and verify each
block.

After a table change, verify the table, flush and jump to BIOS cold
boot before any further file or mount operation. Warm boot and BDOS
13 or 37 leave the old table in memory.

## Resident services

Call RES only when other activity has stopped, with interrupts disabled
and outside any BDOS, BIOS or console callback.

| B | Operation | Inputs and results |
| ---: | --- | --- |
| 0 | RES_LOAD | DE points to a 36-byte FCB. HL is the exclusive end of protected program memory. E returns the loader result and D holds INIT's A when valid. |
| 1 | RES_UNLD | HL is the expected current top. |
| 2 | RES_TOP | Query without changing IX, IY or the alternate registers. |

On every ordinary return, including failure, use HL for the actual top
and B for the generation. Warm boot abandons the operation.

FIND searches newest first and examines at most 256 records. Pad
`VDP` with five spaces or `GLCD` with four. A pointer into a removed
service is invalid. Look it up again after removal. The generation
wraps after 256 removals, so equality alone cannot prove a pointer valid.

### Console table

Offsets are decimal bytes from the start of the table. Each routine
entry holds a little-endian address. The last two entries are bytes.

| Offset | Entry |
| ---: | --- |
| 0 | Put a character |
| 2 | Get a character |
| 4 | Clear to end of line |
| 6 | Restore the display |
| 8 | Read a row |
| 10 | Write a row |
| 12 | Page function or zero |
| 14 | Columns |
| 15 | Rows |

DRVR refuses an occupied slot or installation without the matrix
keyboard. During startup, if another display service has the console
and the IOBYTE does not request this mode, installation gives
`TN_ENODV`. Removing a table leaves the next output to select the
route again. UC1 without a driver uses the ROM LCD. UC1 selection
alone loads no driver.

`GLCD.SVC` publishes GLCD version 1 with 21 columns, eight rows, a
zero page entry and no graphics extensions. The CRT page routine
takes A = 0 to show a completed move, 1 to begin moving rows B to C,
2 to end the move and 3 to end the interrupt session at warm boot.

### VDP version 4

`VDP.SVC` publishes the following words after its console table.
Removing the driver removes the record. Claim the VDP before using
offsets 16 to 22. These routines change AF, BC, DE and HL. A zero
count transfers nothing.

| Offset | Name | Operation |
| ---: | --- | --- |
| 16 | VDPREG | Write A to register B. |
| 18 | VDPFIL | Fill DE bytes from VRAM address HL with A. |
| 20 | VDPWR | Copy BC bytes from RAM at DE to VRAM at HL. |
| 22 | VDPRD | Copy BC bytes from VRAM at HL to RAM at DE. |
| 24 | VDPWID | Set A columns and clear the console. Choose 80, 40 or 32. |

Release the claim before changing width. An invalid width or an active
claim returns carry set with the width unchanged. Read the new geometry
and redraw. Version 3 introduced width selection. Version 4 keeps
console writes out of VRAM `3000h–37FFh` at every width. A width change
can still erase those pixels.

For a debugger, byte 36 (`VDPVRB`) holds the record version. Bytes 41
(`VDPTPD`) and 42 (`VDPTPS`) hold the high bytes of the page being
drawn and the page on display respectively.
