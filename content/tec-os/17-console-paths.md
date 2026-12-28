---
title: Console paths
parent: Tecos
nav_order: 17
nav_group: "Inside Tecos"
---

# 17. Console paths

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A console call crosses several layers before reaching a key or display. The
BDOS handles editing and output controls while the BIOS routes bytes to
devices. A key taken during printing can be retained for a later read. An
output byte may become serial bits or a cell in video memory. Tracing those
transfers explains the pending-input rule from Chapter 9 and the hook limits
from Chapter 14.

## The BIOS boundary

The BIOS table separates machine operations from BDOS processing. Tecos
supplies all seventeen CP/M 2.2 entries as three-byte jumps at fixed table
offsets:

| Offset | Entry | Original handler |
| ---: | --- | --- |
| `00h` | cold boot | `COLD` |
| `03h` | warm boot | `WBOOTR` |
| `06h` | `CONST` | `BCONSTC` |
| `09h` | `CONIN` | `BCONIN` |
| `0Ch` | `CONOUT` | `BCONOUT` |
| `0Fh` | `LIST` | `BLIST` |
| `12h` | `PUNCH` | `BPUNCH` |
| `15h` | `READER` | `BREADER` |
| `18h` | `HOME` | `BHOME` |
| `1Bh` | `SELDSK` | `BSELDSK` |
| `1Eh` | `SETTRK` | `BSETTRK` |
| `21h` | `SETSEC` | `BSETSEC` |
| `24h` | `SETDMA` | `BSETDMA` |
| `27h` | `READ` | `BREAD` |
| `2Ah` | `WRITE` | `BWRITE` |
| `2Dh` | `LISTST` | `BLISTST` |
| `30h` | `SECTRAN` | `BSECTRN` |

Each returning entry first gives the cache a chance to write one waiting block,
then runs the handler listed above. CONIN writes every waiting block before it
waits for a key. Replacing CONIN therefore also replaces that behaviour.

Cold boot copies the table to `BF00h`. Page zero's `0001h` word points to warm
boot at `BF03h`, identifying the base by subtraction. BDOS names BIOCST,
BIOCIN and BIOCOT address the RAM entries. Replacing a jump intercepts
BDOS calls through it as well as direct BIOS calls. Warm boot preserves the
table. A transient replacement must therefore be restored before exit,
including any changed warm-boot entry, or it can point into overwritten TPA
code.

Not every internal operation uses the table. CONSTQ polls ROM BCONST directly
to avoid drawing a cursor during output. A detected input byte still passes
through GETCHAR and RAM CONIN. Private ROM printing can call BCONOUT directly
too. A table hook intercepts its interface entry rather than all device
activity.

## Requested and applied consoles

The logical CON console is routed by IOBYTE bits 0–1 at `0003h`. The four
physical names are TTY, CRT, BAT and UC1. Tecos assigns their input and
output as follows:

| Value | Physical console | Input source | Output path |
| ---: | --- | --- | --- |
| 0 | `TTY:` | serial port | serial port |
| 1 | `CRT:` | matrix keyboard | VDP, through `VDP.SVC` |
| 2 | `BAT:` | serial port, with console filtering | direct discard |
| 3 | `UC1:` | matrix keyboard | 20 × 4 LCD, or the graphics LCD through `GLCD.SVC` |

IOBYTE also reserves bits 2–3 for RDR, 4–5 for PUN and 6–7 for LST. Tecos
ignores those fields for routing. Its reader, punch and list implementations
remain fixed regardless of the upper bits.

An IOBYTE write requests a console change. Programs may write it directly or
use BDOS function 8 and read it with function 7. CONMOD records the applied
mode separately. At BIOS status, input and output entries, CONSEL compares
request and applied state and enters CONSW when they differ.
A CP/M `STAT CON:=CRT:` would use this same standard
request.

Odd modes require a display table. CRT takes its table from VDVEC, which
`VDP.SVC` fills, and falls back to serial without one. UC1 takes GLVEC's table
from `GLCD.SVC`. With none, or after `CON LCD`, it uses the ROM's own LCD table.
CONSW copies seven routine vectors and the
dimensions, resets the scroll region and records the mode. Unless the display
is claimed it also restores display mode, homes the cursor and clears the
screen. TTY and BAT set VWID and VHGT to zero.

CONMD records the applied selection in CONMOD and IOBYTE's console bits while
preserving its upper six bits. After the next console call, IOBYTE therefore
reflects the device actually selected. Missing display or keyboard support
changes a requested video mode to TTY. INFO returns the applied width and
height in L and H. Serial dimensions are zero because Tecos cannot read the
PC terminal's size. Programs must reread dimensions after changing consoles.

CON sets the request and its reply's output call applies it. In this VDP run
the banner, startup, first CON reply and typed `CON TTY` went to the display. The
serial capture begins with the changed console's reply and contains later input:

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs --board vdp --serial CON 'CON TTY' CON. Complete serial transcript. -->
```text
CON: TTY
A:WORK>CON
CON: TTY
A:WORK>
```

## Input held at two levels

The BIOS reserves a received byte in RXCHAR and marks it with RXFULL above the
BIOS table. Both serial and keyboard input use that storage. CINTAKE returns
the byte and clears RXFULL. A queued arrow sequence instead advances its next
byte while keeping the flag set.

BCONST applies any console request and displays a completed VDP row move
before polling. It returns ready without another device read when RXFULL is
set. Otherwise it calls KBPOLL for video or listens for a serial start bit.
Public CONST, BCONSTC, also shows a cursor when video input is empty. BDOS
output polling uses the cursor-free entry.

BCONIN consumes buffered input first. A blocking video read shows the cursor
and repeatedly calls KBSTEP until a key is delivered, then hides the cursor.
Serial input waits for port `03h` bit 7 to go low. Console receive strips bit
7 and skips a resulting NUL. The source identifies a leading NUL before
Debug80's first input as the reason for filtering it.

Before serial waiting, a read from port `00h` triggers queued host-model input
in Debug80. On a board the same read accesses the keypad encoder and leaves
serial unchanged. It is a model trigger rather than a hardware receive buffer.

The BDOS has its own single-byte reserve in PENDCHR and PENDING. GETCHAR
consumes it before calling RAM CONIN. CONSTAT reports it ready before asking
the BIOS. Function 11 also takes a BIOS-ready byte into that reserve and
returns 1. Only with neither level ready does it return 0.

A warm boot preserves the byte already read into the BDOS reserve, including
when a service warm boots from `INIT`. The next BDOS input call can read it.
A cold reset clears the reserve.

Raw CONIN cannot retrieve a byte already transferred to the BDOS reserve. A
program printing through function 2 and reading through CONIN can therefore
bypass input taken during output. Using the same interface for both directions
avoids this split. Each reserve holds a byte already received, not an
arbitrary queue while the CPU works elsewhere.

## BDOS output and line input

BDOS functions 2 and 9 reach OUTCHAR. Function 9 reads from DE until `$`.
OUTCHAR expands tabs by emitting spaces until COLUMN is a multiple of eight.
CHKKEY checks input before each emitted character.

A key found there goes into PENDCHR for the next BDOS read, whatever it is.
Output never pauses and a control key typed during output does not end the
program. CP/M's `^S` pause and `^P` printer copy are absent. A program that
prints more than a screen can use the ROM's page service from [Appendix
B](appendix-b-rom-services.md).

ECHORAW updates COLUMN before calling output hooks because either replacement
routine may change C. CR resets the column, backspace reduces it toward zero
and bytes from space upwards increment it. The routine then jumps to CONOUT.

Function 1 reads through GETCHAR and echoes through ECHOCHAR, including
control bytes, with tabs expanded. Function 6 with `E = FFh` returns a waiting
byte without echo or returns zero. Its output form sends E directly to CONOUT
with no BDOS tab processing, polling or column update. A selected
video terminal may still interpret controls.

Function 10 stores an edited line through DE. Buffer byte 0 sets a maximum of
1–255 characters. Byte 1 receives the count and text follows. CR or LF ends
input and is echoed without being stored. Reaching the maximum also ends input
and echoes CR. The loop handles these editing keys:

| Key | Effect |
| --- | --- |
| Left, Right | Move the cursor within the line |
| Backspace `08h`, Delete `7Fh` | Remove the character before the cursor |
| `^C` | End the program with a warm boot while the line is empty, otherwise ignored |

A character typed inside the line is inserted there. Other control keys are
ignored. CP/M's `^U`, `^R`, `^X`, `^E` and `^P` have no function.

Up and Down recall earlier lines only at a command prompt. The prompt sets
HFLAG before its function 10 call, and completing the line consumes the flag.
Empty-line `^C` clears it through warm boot. [Chapter
23](23-the-history-ring.md) explains the history.

The figures below give the cost of the transfer alone. A complete console call
can take longer because it may first write a waiting block to the card.

## Serial bits and timing

Serial transfers use CPU timing because the TEC-1G has no UART for hardware
transmission or reception. Port `01h` bit 6 transmits and port `03h` bit 7
receives. Digit selection shares port `01h`. The line runs at 4800 baud with
eight data bits, no parity and two stop bits. All timing assumes 4 MHz FAST.

TXBYTE saves entry interrupt state and disables maskable interrupts until the
byte finishes. Nine passes send the start bit and eight data bits from least
significant to most significant. SBC A,A forms `00h` or `FFh` from carry and
AND 40h selects the port level. A pass writes, delays and shifts the next bit
to carry, costing `49 + 16 × TXDLY` T-states. TXSTOP keeps the line high for
its delay passes before interrupt state is restored.

After start-bit detection RXBITS also saves and masks interrupts. After RXHALF
delay passes the eight data bits enter C through carry. Each sampling pass
costs `38 + 16 × RXDLY` T-states. The routine restores entry interrupt state
before returning.

The build calculates five delays from `4,000,000 / 4800`, about 833.3 T-states
per bit:

| Count | Derivation | Value |
| --- | --- | ---: |
| `TXDLY` | Round `(bit time − 49) / 16` | 49 |
| `RXDLY` | Round `(bit time − 38) / 16` | 50 |
| `TXSTOP` | Round `2 × bit time / 16` then add 1 | 105 |
| `RXPOLL` | Round `3.5 × bit time / 38` upwards | 77 |
| `RXHALF` | Round `(1.5 × bit time − 51 − 58.5 − 19) / 16` | 70 |

These values produce transmit passes of 833 T-states and receive passes of
838. RXHALF subtracts 51 fixed T-states, the mean of 65- and 52-T-state
interrupt paths and half the maximum 38-T-state polling delay. RXPOLL permits
roughly three and a half bit times per status-listen attempt. A NUL restarts
listening instead of returning console input. The build writes counts to generated `src/gen/config.asm`, an output rather
than a tracked source file.

A complete model TXBYTE takes 9,293 T-states. Serial BCONOUT takes 9,448
including its surrounding work in an early build, about 420 characters per second at 4 MHz.

Software buffering begins only after reception. A byte arriving between polls
can be lost because the hardware provides no receive buffer. The PC must
therefore leave time for the receiving program to reenter CONIN or READER
before another start bit. The one-byte reserve does not support an
uninterrupted stream.

## Reader, punch and list

BDOS functions 3, 4 and 5 use the BIOS READER, PUNCH and LIST entries. READER
waits indefinitely on the serial line and returns all eight bits, including
NUL. It bypasses RXCHAR so already buffered console input stays there. PUNCH
sends C's full byte through TXBYTE regardless of console selection. On serial
its bytes share the line with console output.

LIST returns without storing or transmitting its character. LISTST always
returns ready, `FFh`, so printer-waiting code continues despite the absent
printer. With a video console, programs can use
PUNCH and READER as a separate PC byte channel while still respecting
unbuffered receive timing.

BAT takes console serial input with bit 7 stripped and NUL skipped. Its output
returns directly from BCONOUT and goes to neither LIST nor PUNCH.

## Matrix scan and key bytes

Matrix input reads port FEh with a row mask on the high address lines. With
`C = FEh`, IN A,(C) uses B's single low bit to select a row. Returned low bits
indicate pressed switches. Key k is at row k / 8, bit k mod 8. Keys 0–2 are
Shift, Ctrl and Fn, 3–6 are arrows and 7 is Caps Lock.

Cold boot records port `03h`'s Matrix-switch bit 0 in CONDEV. Without CDMTX,
KBPOLL returns immediately. With it, a poll runs up to eight KBSTEP calls and
stops early on a character. Blocking video input repeats KBSTEP until delivery.

KBMASK rotates between rows while KBBASE advances by eight. Each pressed key
replaces KBE after moving its previous value to KBD. At row 7 those bytes hold
the two highest-numbered pressed keys. KBEVAL compares the highest with KBLAST
and records release transitions. It delivers a held key once with no automatic
repeat. A complete press and release between scans is lost.

The public KBLAST address in abi.inc is `BFEFh`. It stores the highest pressed
key as row × 8 + column or `FFh` for none. A service performing its own scan
updates that byte so resuming the normal scan does not deliver a still-held
key again. MON3.SVC uses this convention. The internal label is KBSLOT and the
build checks its address against KBLAST.

Two ordinary keys produce no character. A second retained key below 3 is a
modifier and a modifier alone also produces none. Caps Lock toggles bit 7 in
LATCHV and the port. KBASCII uses KBSPEC's plain/shifted values for Return,
Esc, space, quote and backslash and KBSHIFT for digits and punctuation.
Letters are normally lowercase, uppercase with Shift or Caps Lock and
`01h–1Ah` with Ctrl. Fn leaves the ordinary character unchanged, except for
the keys listed below.

Character keys include Return `0Dh`, Esc `1Bh`, backspace `^H` at `08h` and
tab `^I` at `09h`. Each arrow alone instead produces three bytes:

| Arrow | Bytes |
| --- | --- |
| Up | `ESC [ A` |
| Down | `ESC [ B` |
| Right | `ESC [ C` |
| Left | `ESC [ D` |

Fn with a digit key gives a function key, with the bytes xterm sends:

| Keys | Key | Bytes |
| --- | --- | --- |
| Fn+1 to Fn+4 | Fn+1 to Fn+4 | `ESC O P` to `ESC O S` |
| Fn+5 | Fn+5 | `ESC [ 1 5 ~` |
| Fn+6 to Fn+9 | Fn+6 to Fn+9 | `ESC [ 1 7 ~` to `ESC [ 2 0 ~` |
| Fn+0 | Fn+0 | `ESC [ 2 1 ~` |

Shift with an arrow gives `ESC [ 1;2A` to `ESC [ 1;2D`. Ctrl changes the `2` to
`5` and Ctrl with Shift changes it to `6`. Ctrl with Shift and S gives
`ESC [ 115;6u`. Fn with an arrow gives Page Up
`ESC [ 5 ~`, Page Down `ESC [ 6 ~`, Home `ESC [ H` and End `ESC [ F` for Up,
Down, Left and Right. Shift with Tab gives back-tab, `ESC [ Z`. Fn gives `}`
with the key after Z, `]` with period, `` ` `` with quote and `~` with
backslash. Fn with any other key gives that key's plain character. For an
escape sequence the keyboard puts ESC in RXCHAR, the address of the rest of
the sequence in KBTP and its length in KBTN. Each
CINTAKE read takes the next byte from KBTP and keeps RXFULL set until the
last (`src/keyboard.asm`, `src/console.asm` and `KBTAILS` in
`src/tables.asm`). An editor therefore receives matrix characters, arrow
sequences and function keys through the ordinary console byte interface.

## Bytes to display cells

Serial sends bytes unchanged for the PC terminal to interpret. Video BCONOUT
instead calls VTOUT, whose terminal processing uses selected display vectors.
A claim on the selected VDP console discards output before that processing.

The terminal tracks position in VROW and VCOL. Its driver operations write
with VPUT, read with VGET and clear row tails with VCLREOL. VRDROW and VWRROW
transfer rows through the 80-byte LINEBUF.

VTOUT draws printable `20h–7Eh` after ORing VATTR into the byte. Reverse mode
sets VATTR to `80h` for the reverse glyph. Ordinary output drops `7Fh–FFh`.
Printing the last column leaves VCOL just beyond the edge and delays wrap
until another printable byte. An exactly filled row followed by CR and LF
therefore adds no extra row.

VTCTL handles these six control bytes:

| Byte | Control | Effect |
| --- | --- | --- |
| `08h` | BS | Move left one column, stopping at the first |
| `09h` | HT | Move to the next eight-column tab stop, clipped to the last column |
| `0Ah` | LF | Move down, scrolling at the region's bottom |
| `0Ch` | FF | Clear the screen and home the cursor |
| `0Dh` | CR | Move to the first column |
| `1Bh` | ESC | Start escape parsing |

VTCTL ignores other controls. LF at the scroll region's bottom removes the top
row and clears a new bottom row after copying through LINEBUF. Outside that
case it moves down to the screen's last row. Console selection and warm boot
restore full-screen scroll bounds.

## Escape state and row editing

Escape sequences span output calls so ESCST retains parser state between
bytes. State 0 is text, 1 follows ESC, 2 collects the first parameter and 3
collects the second. `[` initialises the first to zero and the absent second
to `FFh`. Another byte directly after ESC terminates the sequence and is
discarded.

Decimal digits accumulate modulo 256. A semicolon starts the second parameter
at zero. Intermediate bytes below `40h`, including `?`, are skipped. A final
byte at `40h` or above terminates parsing and dispatches an action if
supported. A skipped private `?` marker therefore does not disable a
recognised final action.

| Sequence | Action |
| --- | --- |
| `ESC [ n A`, `B`, `C`, `D` | Move up, down, right or left n places, with omitted or zero n meaning 1 and movement clipped to the screen |
| `ESC [ r; c H` or `f` | Position at row r and column c, counted from 1, with missing or zero values meaning 1 |
| `ESC [ J` or any parameter except 2 | Clear from the cursor to the screen's end |
| `ESC [ 2 J` | Clear the screen while retaining the cursor position |
| `ESC [ K` with any parameter | Clear from the cursor to the line's end |
| `ESC [ 0 m`, `ESC [ 7 m` | Normal or reverse video |
| `ESC [ n @`, `ESC [ n P` | Insert blanks or delete characters at the cursor, shifting the remainder of that row |
| `ESC [ t; b r` | Set the scroll region and home the cursor |
| `ESC [ r` | Restore the full-screen scroll region and home the cursor |
| `ESC [ n L`, `ESC [ n M` | Insert or delete lines within the scroll region and return to the first column |

VTN converts absent or zero movement and editing counts to 1. Cursor movement
clips to screen edges rather than scroll bounds and positioning clips to
dimensions. The second parameter's `FFh` marker also makes explicit 255 select
its default. A scroll region needs at least two rows within the screen.
Missing or zero bounds select the first and last rows.

This subset differs from full VT100 erasure. Every J parameter except 2,
including 1, clears forwards. K ignores its parameter so `ESC [ 1 K` and
`ESC [ 2 K` also clear forwards. Attribute processing applies parameters in
order but recognises only 0 and 7.

Character insertion and deletion read a row into LINEBUF, shift its cells and
write it back, clipping counts to remaining cells. Line edits clip to the
cursor-to-region-bottom span and do nothing outside the region. Insertion
copies upwards from the bottom and deletion downwards from the top. This order
prevents overwriting source rows before use.

## A terminal example

TERM exercises erasure, positioning and attributes. It writes ABCDEFG, moves
to row 1 column 3 and clears forwards to leave AB. It also places X at row 5
column 10 with a reverse R beside it. The source is `test/programs/term.asm`,
absent from the starter card. These
repository-root commands assemble it with TAS as in Chapter 27 and add it to
`con.img`, a starter-card copy:

```sh
node --input-type=module -e '
import { writeFileSync } from "node:fs";
import { assembleProgram } from "./tools/lib/assemble.mjs";
const [src, out] = process.argv.slice(1);
writeFileSync(out, (await assembleProgram(src)).bytes);
' test/programs/term.asm term.com
cp dist/starter.img con.img
node tools/tecvol.mjs put con.img B term.com
```

The 40-column VDP capture after exit contains the expected cells. Its text
extraction omits attributes so R appears ordinary:

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs --board vdp --screen --card con.img B:TERM. Full screen; trailing empty rows omitted. -->
```text
AB



         XR

A:WORK>
```

Any command tail, for example `B:TERM S`, enables another 30 lines numbered
L00–L29 to exercise scrolling.

## Cursor cells and display pages

The cursor inverts an existing cell. CURFLIP reads with VGET, flips bit 7 and
writes with VPUT. VCURV prevents repeated show or hide operations. A video
input wait or empty public CONST poll displays it. Output removes it first.
There is no cursor cell while wrap is pending. Functions 2 and 9 poll without
drawing a cursor, avoiding repeated inversions between characters.

Each display uses an eight-word table. VDVEC addresses the VDP's, GLVEC the
graphics LCD's and LCTPL is the LCD's own table in ROM. Six words name VPUT,
VGET, VCLREOL, VREST, VRDROW and VWRROW. The seventh selects page operations and
the last pairs columns with rows.

The VDP driver uses two VRAM name tables to complete row moves off-screen. Page function
0 shows a finished page, 1 begins a move and 2 ends it. TMSMBEG selects the
hidden destination and copies rows outside the move. The move reads the shown
page and writes the hidden one. A previous completed move is shown before the
next starts. Completion marks the page pending and CONST or CONIN reveals it
by updating register 2.

Terminal scrolling and line editing bracket their row copies with these page
calls. VTFN dispatches them only for unclaimed VDP console output. The LCD and
the graphics LCD need no page operation and leave their seventh table word zero.

## Display registration and claims

The ROM detects a VDP but holds no driver for it. TMSINIT tests VRAM `3FFFh` by
writing and reading `5Ah` and `A5h` through ports BFh and BEh. Both must match.
VIDINIT then records the chip in CONDEV.

`VDP.SVC` checks that record, selects 40 columns and registers its table through
DRVR, service 12, with `B = 1` and HL pointing to the table. `GLCD.SVC` checks
the matrix keyboard and the panel's busy flag, then registers with `B = 3`. Its
table gives 21 columns and eight rows on the 128 × 64 display. Any other mode
returns TN_EBAD with carry and leaves the registration unchanged.

VIDHOOK rejects a table when Matrix was disabled at cold boot or that display
already has one. Success stores the pointer and returns `HL = LINEBUF` for the
driver's row transfers. A zero pointer removes the registration without those
tests.

During startup the first display to load keeps the console. Once a driver's
table is the console, registering the other display from a startup line returns
TN_ENODV and the CCP passes over it quietly. The same result covers a display
that is not fitted. A typed `GLCD.SVC` may instead install while the VDP is in
use. The console then stays on the VDP until `CON GLCD` selects the other
display.

The VDP driver offers 80, 40 or 32 columns with 24 rows. Its table also carries
a registry record, version 4, found by the name `VDP` through TN_FIND. Console
output leaves VRAM `3000h–37FFh` alone at every width. CON calls VDPWID at offset
24 to change width, and a claim prevents that. The next console call applies the
new dimensions and clears the display. The width lives in the driver and
survives warm boot. Bare `CON VDP` keeps the current width and any claim. Text is
light green on black.

Removing a driver adjusts request and applied state separately. The VDP
driver's REMOVE changes a CRT request to UC1, which is always available with the
matrix keyboard. Removing the graphics LCD's driver leaves the UC1 request in
place, where it now means the ROM's LCD. VIDHOOK marks a removed console serial
without changing IOBYTE, so the next call selects the display IOBYTE asks for.
Removing an idle driver leaves the other display's text undisturbed.

Direct VDP drawing starts with a VIDEO claim through service 3. VTOWN reports
the claim to terminal code only while the VDP is the console. That combination
suppresses output, cursor changes and page operations. Another selected console
can continue during VDP graphics.

Release and warm boot enter HWVREL. With no claim it returns immediately.
Otherwise the driver's table supplies restoration of registers, font and page
even when another display is current. Clearing and homing occur only when the VDP
is the console. Without a driver, release preserves the program's display state.
Warm boot runs VIDICLR first, however, and its `80h` register-1 write blanks a
chip with no driver. This release precedes page-zero rebuilding.
