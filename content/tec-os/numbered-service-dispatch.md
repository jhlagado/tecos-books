---
title: Numbered-service dispatch
parent: Tecos
nav_order: 24
nav_group: "Operating system internals"
---

# 24. Numbered-service dispatch

To write a row on the LCD, put 2 in `C`, the row number in `B` and
the text address in `HL`, then call `TEC_SVC`. You can use the same
call even if the LCD routine moves in a later ROM. The *dispatcher*
uses the number in `C` to find the routine. It must pass on `B` and
`HL` unchanged, even if it uses those registers during the lookup.

## From a number to a routine

The stable entry is `TEC_SVC`, a three-byte jump at `BF40h` in RAM. Boot
writes the JP opcode and points it at `SVCDSP`, the dispatcher in
`src/services.asm`. A resident service can replace the destination word to intercept
calls and pass on those it doesn’t handle. Boot and the release of a service's pages
restore it. The ROM's own table at `C003h` holds the signature `TNA`, ABI
version bytes 6 and 14. The caller supplies the number in `C` and
arguments in `B`, `DE` and `HL`. Since `A`
carries no argument, dispatch can use it and flags immediately.

Most calls give Tecos a chance to write one waiting block to the card.
`SVCDSP` sends three numbers straight to their routines: `TN_GLYPH`,
17, to `FNTGLY`, `TN_PARSE`, 18, to `PARSEFCB` and `TN_ASCII`, 21, to the key
translator. These three calls skip the queued card write described in
[Chapter 19](cache-and-persistence.md#when-blocks-are-written).
Every other call from outside the operating system marks an outer
context and attempts one eligible line of queued writes on its private worker
stack. Nested and busy calls inherit that context.

An outer entry saves its
original return address in `APIRTPC` and substitutes `HKAPIRET` in the
caller's return word, adding no live handler word. Return balances the
context and stack and preserves the operation's results.

A console callback mustn’t call the BDOS again, even on its own stack.

The viewer (35) takes a direct branch before the table lookup so the keyboard remains available while the window is open.

The table has 37 entries, 0–36. `SVGO` compares `C` through `A` with the
exclusive bound `TN_COUNT`, 37. Numbers 37 and above reach `HWBAD`, which
loads `TN_EBAD` and falls into `HWERR` without altering `B`, `DE` or `HL`. The
result is status 1 with carry set and Z clear. Unused slots lead to the same routine.

A lookup through `SVTAB` needs four temporary stack bytes. It pushes `HL` and
`DE`, doubles the service number in `DE` and adds that offset to `SVTAB`.
For LCD, doubling 2 gives offset 4, the third word in the table.
The 37 address words occupy 74 bytes of ROM. This routine table is separate from the table at
`C003h`.

The selected address replaces a saved word rather than requiring another
call frame. Dispatch loads the address into `HL` and pops argument `DE`.
`EX (SP),HL` exchanges the address with saved argument `HL`. `RET` then
consumes that address and enters the routine. The original arguments are
restored and only the caller's return word remains.

Result handling belongs to the selected service. Generic failure exit
`HWERR` preserves `B`, `DE` and `HL` as they reach that exit. It cannot
restore changes already made by a routine. `OR A` and `SCF` return nonzero
status with carry set. Ordinary success uses `XOR A` and `RET` for status
zero, Z set and carry clear.

`FIND` is one service that returns more than a status. It gives the registry
generation in `A`. The ABI normally preserves `IX`, `IY` and alternate
registers. `MOUNT` and `DESC` may change `IX` and the alternates. Take every
other register result from the contract of the service you call.

## The code behind the table

Use the service number to find its routine in the source.

| Numbers | Work | Source |
| --- | --- | --- |
| 0 | `INFO`, the console and device state | `src/services.asm` |
| 2, 22–25, 27 | The character LCD | `src/services.asm` |
| 3 | `VIDEO`, the VDP claim | `src/services.asm` |
| 6, 21 | `KEYS` and `ASCII`, the matrix keyboard | `src/services.asm` |
| 9, 11 | `MOUNT` and `DESC` | `src/volsvc.asm`, [Chapter 18](card-blocks-and-volumes.md) |
| 12 | `DRVR`, a display driver's table | `src/services.asm`, [Chapter 17](console-paths.md) |
| 13 | `FIND`, the service registry | `src/registry.asm`, [Chapter 25](loading-and-removing-services.md) |
| 17 | `GLYPH`, the ROM font | `src/services.asm` |
| 18, 19, 20 | `PARSE`, `PAGE` and `PRMPT`, the CCP's name parser, character output and prompt | the CCP and console sources |
| 29 | `RES`, load or remove a resident service from a program | `src/registry.asm` |
| 30, 31, 33 | `FRESH`, `ROW` and `UC1`, for screen programs | `src/services.asm` |
| 32 | `LINE`, a new row for a command's output | `src/cpm/ccp.asm` |
| 34 | `BLOCK`, one 512-byte card block read or written directly | `src/volsvc.asm` |
| 35, 36 | `VIEW` and `EDIT`, the scrolling viewer and single-line editor | `src/cpm/ccpterm.asm` |

[Appendix B](appendix-b-rom-services.md) gives the arguments, results and
stack bound of each.

## Stored state and the status LCD

The INFO handler inspects resident console and device state without probing
the devices. An outer call can first service pending SD data.
`INFO` returns `CONDEV` OR `VCLAIM` in `B`, `ROMVER` in `DE` and adjacent
`VWID`/`VHGT` in `L`/`H`.
The dimensions occupy `BFEAh` and `BFEBh` near the workspace's upper end.

The returned bits describe different times. `CONDEV` holds what cold boot
found and what the console has since selected. Bits 0 and 1 are the matrix
keyboard and a VDP that answered. Bits 2, 3 and 6 say that the GLCD, the LCD
or the VDP is the console. Bit 5 records that `CON LCD` chose the LCD. `VCLAIM`
instead holds the current VDP claim as bit 4, `CDCLM`. INFO does not change the
claim.

`HWSLCD` first validates row `B` below 4 and returns `TN_EBAD` before any
write otherwise. The LCD is also the ROM's own console display when neither a
VDP nor a GLCD driver has taken over. A program that writes the panel through
service 2 then shares it with the prompt, as
[Chapter 12](use-the-boards-devices.md) explains.

After validation, `LCDROWS` supplies the row address. `HWSLCD` sends it
then writes exactly twenty bytes from `HL`, advancing after each and
calling `LCDWAIT` before each character. Zero bytes count as output too. `LCDWAIT`
limits busy polling to 256 attempts, bounding the wait on an absent display.

## Display claims

A program using VDP memory directly must prevent console drawing from
altering it. `VIDEO` records a claim for that interval. It first validates
`B` as 0 or 1 then requires `CDTMS` in `CONDEV`. Invalid mode returns
status 1 and an absent VDP returns status 2 before a claim is changed.

Claiming hides the cursor when `CONMOD` is `CMCRT` and stores `CDCLM`
in `VCLAIM`. `VTOWN` combines mode and claim,
returning nonzero only for a claimed VDP selected as console.
Console drawing on that device stops while output
to another selected console can continue.

`HWVREL` returns when it finds no claim. Otherwise it clears `VCLAIM` and
reads `VDVEC`, the address of the VDP driver's table. The word is zero until
`VDP.SVC` is installed and the chip then stays as the program left it. With a
table present, `HWVREL` calls the table's fourth word, at offset 6, through
`VHLJP`.

The driver's restore routine reinstates the mode, font and displayed page.
Release also clears the screen and homes the cursor when the VDP is the
console. Warm boot calls `VIDICLR` and then `HWVREL` before `PZINIT`. `VIDICLR`
turns off the chip's interrupt before page zero is rebuilt. It asks the
driver to do so through the word at offset 12 or writes `80h` to register 1
itself when no driver is installed. A program's claim ends with its exit.

## The ROM font

Display drivers share the ROM font through service 17, `GLYPH`. It writes a
character's eight rows into the caller's eight bytes at HL, top row first, and
returns HL advanced by eight. The ROM holds the
font packed in 384 bytes, four a glyph, two rows a byte, plus an eight-byte
`FONTW` table for the four glyphs that light a fifth column; `FNTGLY`
rebuilds the rows.
Packing saves 376 ROM bytes over the 768-byte table, less the routine that
unpacks it.

The direct jump to `FNTGLY` lets a driver draw a glyph without starting
a queued card write. Even when called directly by a program,
the driver can finish drawing
without a write error sending a message back through the same driver.
The font comes from `format/font5x7.txt`.

`VDP.SVC` and `GLCD.SVC` are display drivers on the starter card and both take
their glyphs from the ROM. Neither carries a font of its own.

## Space on the caller's stack

The hardware calls and GLYPH use the caller's stack and avoid BDOS calls.
Resident bytes such as `VCLAIM` and `CONDEV` hold their state. They can
therefore run from service INIT or inside a BDOS call without re-entering
BDOS. MOUNT is an exception. It calls function 37 and requires
entry from outside an existing BDOS call. PAGE and PRMPT print through the
BDOS's console calls. RES reads a file through the BDOS and requires interrupts
to be disabled on entry.

A stack bound counts additional space below the caller's return address.
This applies even when the caller is already using part of the BDOS or
CCP stack. Bounds in `abi.inc` include the dispatcher's temporary four
bytes even though the dispatcher restores the stack before entering the
routine. Service calls preserve the caller’s interrupt state.

KEYS and GLYPH each need at most four additional bytes, just the
dispatcher's saves, and ASCII two. INFO needs 6 and LCD 10. VIDEO's bound is
12 bytes, the largest of the hardware calls. A caller therefore needs
12 free bytes for a claim and four for a keyboard scan. MOUNT, DESC and BLOCK
need 24.
