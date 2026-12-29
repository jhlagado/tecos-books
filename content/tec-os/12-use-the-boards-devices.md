---
title: Use the board's devices
parent: Tecos
nav_order: 12
nav_group: "Writing programs"
---

# 12. Use the board's devices

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A program may need to show a number on the digits, sound a note or draw
graphics while its console remains usable. The BDOS covers text and files.
Tecos adds numbered ROM calls for the devices the operating system shares
with programs, and include files for the rest. Checking the ROM's signature
and version first lets a program exit safely on a CP/M system without that
interface.

## Numbered calls and shared ports

A hardware port is separate from a memory address. Z80 IN and OUT instructions
use ports to read and write devices. A direct write can also affect a device
already in use by Tecos.

Port `01h` combines three uses: bits 0–5 select digits, bit 7 drives the
speaker and bit 6 transmits serial data. A digit scan or tone that leaves bit
6 low sends noise to a possible console. VDP graphics share another
device with console output. The digit and tone routines hold the serial line
idle, and the ROM records a display claim before graphics access.

The ROM's routines are *numbered services*. A resident service such as
`GLCD.SVC` is instead a file installed in RAM. Both kinds can participate in
the same program. A resident service can call a numbered routine through the
same entry. Chapter 14 explains resident code.

Since version 6.2 of the application binary interface (ABI), you
assemble the digit and speaker routines into your program from
`DIGTONE.INC` and the clock routines from `RTC.INC`. A program reads the joystick
port itself, and positions text through the console's escape sequences.
The ROM keeps what the operating system itself uses or must share.

## The ABI and its entry address

Programs need a stable way to reach routines whose locations may change
between builds. The ABI specifies the entry address, which registers to set
before a call and where to find the results. Tecos places its table at
`C003h`, after the reset jump, and its entry in RAM:

| Address | Name | Contents |
| --- | --- | --- |
| `C003h` | `ABITAB` | the letters `TNA` |
| `C006h` | `ABIMAJ` | the major version, 6 |
| `C007h` | `ABIMIN` | the minor version, 14 |
| `C008h` | | the retired entry: it returns `TN_EBAD` with carry |
| `BF40h` | `TEC_SVC` | a jump to the numbered services |

The signature `TNA` distinguishes the table from unrelated bytes at the same
addresses. `ABIMAJ` and `ABIMIN` identify ABI version 6.14. The ROM product
version reported by INFO is a separate value.

A caller checks `TNA` and major version 6 before calling `TEC_SVC`. Require an
exact major match because a new major can renumber services. A minor version
usually adds services. A few old numbers have been retired along the way and
now return an error, so test the result of each call. A program using a later
addition must check the minor version too.

`TEC_SVC` is a three-byte jump in RAM that boot points at the ROM's
dispatcher, which selects by service number. It is not a table of fixed
addresses for individual routines. Those routines may move between builds
while the entry, numbers and argument contracts remain stable. A resident
service can replace the jump’s destination word to intercept calls
and pass on those it doesn’t handle. Boot and the release of a service's pages restore it. Only
`C003h` is a fixed address in the ROM, beside the reset jump at `C000h`.

The ROM and applications use constants from `src/abi.inc`, published as
`dist/abi.inc`. The examples include it as `ABI.INC` to obtain names such as
`TEC_SVC` and `TN_LCD`. `%INCLUDE` inserts the file's source at that point.
Its constants emit no executable bytes.

## Registers, status and stack

The register sizes are the same as in Chapter 9. For a numbered call put the
service number in C. B supplies a byte argument while DE or HL supplies words
or buffer addresses according to the routine's contract. A cannot carry an
argument. Load the required inputs and call `TEC_SVC`.

The hardware calls return status in A and set these flags:

| Status | `abi.inc` | Flags | Meaning |
| ---: | --- | --- | --- |
| 0 | | zero set, carry clear | success |
| 1 | `TN_EBAD` | carry set | no such service, an argument out of range or a request refused |
| 2 | `TN_ENODV` | carry set | the device isn't fitted or isn't the console |

For these hardware calls either `JP NZ` or `JP C` detects failure. Use the
documented result registers and preserve any other values still needed after
the call. The calls preserve IX, IY and the alternate registers. Appendix B
gives the individual contracts.

A number at or above `TN_COUNT`, 35, returns status 1 while preserving B, DE
and HL. The first nine numbers were the hardware's. Four remain:

| Number | `abi.inc` | Does |
| ---: | --- | --- |
| 0 | `TN_INFO` | reports the board's devices, the ROM's version and the console's size |
| 1 | | retired: the digits, now `DigScan` in `DIGTONE.INC` |
| 2 | `TN_LCD` | writes one row of the 20 × 4 LCD |
| 3 | `TN_VIDEO` | claims or releases the VDP |
| 4 | | retired: the speaker, now `PlayTone` in `DIGTONE.INC` |
| 5 | | retired: the joystick, which a program reads from port `FEh` |
| 6 | `TN_KEYS` | reads the matrix keyboard's rows |
| 7 | | retired: text at a position, now the console's `ESC [ r; c H` |
| 8 | | retired: the clock, now `RtcClock` in `RTC.INC` |

A retired number returns status 1 with carry. The remaining numbers use the
same entry for other interfaces.

| Numbers | Use | Explained in |
| --- | --- | --- |
| 9, 11 | Mount a volume and read its descriptor | [Chapter 18](18-card-blocks-and-volumes.md) |
| 12 | Register a display driver's table | [Chapter 17](17-console-paths.md) |
| 13 | Find a registry record | [Chapter 14](14-write-a-resident-service.md) |
| 17, 21 | A character's rows, a matrix key as ASCII | [Chapter 24](24-numbered-service-dispatch.md) |
| 18–20 | Parse a file name, page output, print a drive's prompt | [Appendix B](appendix-b-rom-services.md) |
| 22–25, 27 | Command, write, save and restore the character LCD | [Appendix B](appendix-b-rom-services.md) |
| 29–34 | Services, prompt row, screen rows, console choice and card blocks | [Appendix B](appendix-b-rom-services.md) |

FIND returns a generation in A on success, so test carry for that call rather
than treating A as hardware status.

Hardware calls run on the caller's stack. VIDEO's bound is the largest at 12
bytes below the CALL return address. That fits Chapter 11's inherited 54-byte
allowance if the caller's nesting and saves leave enough room. Appendix B
lists every bound. These figures are documented bounds rather than newly
measured peaks.

The four hardware services make no BDOS calls. They can therefore run inside a
BDOS operation, for example from a BIOS-table hook. That rule does not cover
every numbered service. MOUNT calls BDOS function 37 and requires a caller
outside an active BDOS call, and the pager and prompt calls print
through the BDOS. Appendix B also records their register-preservation
exceptions.

## The shared signature check and print routines

Each example that uses a numbered service or the board's ports first calls
CHKHW. It compares `TNA` and major version 6 and returns Z only when all four
bytes match. On failure NOTHW prints a message with BDOS function 9 and exits
before any hardware-port access.

The shared `HWLIB.ASM` contains that check, printing helpers and their data.
Include it after the program's entry code because it emits bytes. SAY prints a
dollar-terminated string. `CALL SAY` returns normally while a top-level jump
to SAY prints and exits through the inherited return word. LABHEX preserves A
and HL while printing a label, then prints A in hexadecimal. HEX prints its
two *nibbles*, the four-bit halves of a byte, through NIBBLE.

Clock fields use *binary-coded decimal*, or BCD. Each nibble holds a decimal
digit. Printing the nibbles as hexadecimal therefore displays the two decimal
digits unchanged.

```asm
; HWLIB.ASM: routines this chapter's programs share. It goes after a
; program's own code, since it makes bytes where it is included.

; Test for Tecos with ABI 6. Returns Z if the table's four bytes match,
; NZ if not. Changes AF, B, DE and HL.
CHKHW:	LD	HL,ABITAB	; signature, then the major version
	LD	DE,TAG		; what they must be
	LD	B,4		; a major of 7 fails as a wrong letter does
CHKH1:	LD	A,(DE)
	CP	(HL)
	RET	NZ		; NZ: not what TAG holds
	INC	HL		; on to the next of each
	INC	DE
	DJNZ	CHKH1
	RET			; Z from the last comparison

; End a program that found another system. Takes nothing, and returns to
; the CCP through the program's own return address.
NOTHW:	LD	DE,NOTMSG	; no board devices here, and no harm done
; Print the $-ended string at DE. A jump here prints and ends the program.
; Changes AF, BC, DE and HL.
SAY:	LD	C,9		; BDOS print string
	JP	BDOS		; its RET is this routine's

; Print the $-ended label at DE, then A in hex. Changes AF, BC and DE.
LABHEX:	PUSH	AF		; the value, across the BDOS call
	PUSH	HL		; the BDOS changes HL
	CALL	SAY
	POP	HL
	POP	AF		; on into HEX
; Print A as two hex digits, which also prints a BCD byte in decimal.
; Changes AF, BC and DE.
HEX:	PUSH	HL		; a caller may keep a value here
	PUSH	AF		; the low digit comes second
	RRCA			; the high digit down to bits 0 to 3
	RRCA
	RRCA
	RRCA
	CALL	NIBBLE		; the high digit
	POP	AF
	CALL	NIBBLE		; the low digit
	POP	HL
	RET

; Print the low four bits of A as a hex digit. Changes AF, BC, DE and HL.
NIBBLE:	AND	$0F		; one digit
	ADD	A,'0'
	CP	'9'+1		; past 9: the letters start seven later
	JR	C,NIBB1
	ADD	A,7
NIBB1:	LD	E,A		; BDOS console output
	LD	C,2
	JP	BDOS		; its RET is this routine's

TAG:	DB	"TNA",6
NOTMSG:	DB	"not Tecos with ABI 6",13,10,"$"
```

## The board's report

INFO, service 0, reports the device state before a program uses optional
hardware. It takes no argument and returns device bits in B, ROM version in DE
and console dimensions in HL. L holds columns and H holds rows. B defines
these bits:

| `B` bit | Value | Set when |
| ---: | ---: | --- |
| 0 | `01h` | the matrix keyboard is enabled by the board's Matrix switch |
| 1 | `02h` | a VDP answered at cold boot |
| 2 | `04h` | the graphics LCD is the console |
| 3 | `08h` | the character LCD is the console |
| 4 | `10h` | the VDP is claimed |
| 5 | `20h` | `CON LCD` selected the character LCD |
| 6 | `40h` | the VDP is the console |
| 7 | `80h` | never |

The version's major byte is D and its minor byte E. Thus `0001h` reports ROM
version 0.1, separate from ABI 6.14. BOARD prints the report in hexadecimal. It
also calls `TN_COUNT`, just beyond the valid range, to display a
rejected-number result:

```asm
; BOARD: print what INFO reports, then what a bad number returns.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW
	LD	C,TN_INFO
	CALL	TEC_SVC
	PUSH	HL		; the size, across the printing
	PUSH	DE		; and the version
	LD	A,B		; the device bits
	LD	DE,MSGB		; the first line
	CALL	LABHEX
	POP	HL		; the version, high byte first
	LD	A,H
	LD	DE,MSGVER	; the second
	CALL	LABHEX
	LD	A,L		; then the low byte on the same line
	CALL	HEX
	POP	HL		; the console's size
	PUSH	HL		; the rows, for the next line
	LD	A,L		; the columns
	LD	DE,MSGCOL	; the third
	CALL	LABHEX
	POP	HL		; the rows
	LD	A,H
	LD	DE,MSGROW	; the fourth
	CALL	LABHEX
	LD	C,TN_COUNT	; the number after the last service
	CALL	TEC_SVC
	PUSH	AF		; the status, and its carry
	LD	DE,MSGBAD
	CALL	LABHEX
	POP	AF		; only the carry is wanted now
	LD	DE,MSGNC
	JP	NC,SAY		; prints and ends the program
	LD	DE,MSGC		; the carry was set
	JP	SAY		; prints and ends the program

; What each line starts with, and how the last ends.
MSGB:	DB	"Devices  B = $"
MSGVER:	DB	13,10,"Version DE = $"
MSGCOL:	DB	13,10,"Columns  L = $"
MSGROW:	DB	13,10,"Rows     H = $"
; The last line: the status, then its carry.
MSGBAD:	DB	13,10,"Number 35: status $"
MSGC:	DB	", carry set",13,10,"$"
MSGNC:	DB	", carry clear",13,10,"$"
%INCLUDE "HWLIB.ASM"
```

For the full set of examples, save the listings in the Tecos directory
as `hwlib.asm`, `board.asm`, `lcdmsg.asm`, `digclk.asm`, `now.asm`,
`rows.asm` and `place.asm`. For BOARD alone, save the first two and
use only `hwlib board` in the loop below. The commands copy the sources
and include files to B: on a practice image. The card's ASM volume also holds `DIGTONE.INC`, `RTC.INC` and
`FILEREC.INC`. `CD ASM` puts it on the current drive:

```sh
cp dist/starter.img hw.img
node tools/tecvol.mjs put hw.img B dist/abi.inc --text
node tools/tecvol.mjs put hw.img B dist/files/DIGTONE.INC --text
node tools/tecvol.mjs put hw.img B dist/files/RTC.INC --text
for f in hwlib board lcdmsg digclk now rows place; do
  node tools/tecvol.mjs put hw.img B $f.asm --text
done
```

On B, `TAS BOARD` writes BOARD.COM beside BOARD.ASM. Chapter 5's search finds
TAS.COM on C. In this serial-model run INFO reported no devices and zero
console dimensions:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img B: 'TAS BOARD' BOARD. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS BOARD
BOARD.COM written

B:STORE>BOARD
Devices  B = 00
Version DE = 0001
Columns  L = 00
Rows     H = 00
Number 35: status 01, carry set

B:STORE>
```

The `--board vdp` model has a VDP and the matrix keyboard. The startup file
loaded `VDP.SVC` and selected it at 40 columns. INFO reported device byte
`43h` and dimensions `28h` by `18h`, or 40 by 24. Read `43h` as
`40h` (VDP console) plus `02h` (VDP present) plus `01h` (matrix
keyboard enabled).

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --board vdp B: 'TAS BOARD' BOARD. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>B:
B:STORE>TAS BOARD
BOARD.COM written

B:STORE>BOARD
Devices  B = 43
Version DE = 0001
Columns  L = 28
Rows     H = 18
Number 35: status 01, carry set

B:STORE>
```

With `--board glcd`, GLCD.SVC installs as the console driver. The same report
gives device bits `05h`, columns `15h` and rows `08h`, or 21 by 8. On the
character LCD the bits are `09h` and the size is `14h` by `04h`, or 20 by 4.

Use INFO's returned dimensions for screen layout. Both are zero for serial
because Tecos cannot read the remote terminal's size. A program may then
assume 80 by 24 as the ROM's pager does. Read the dimensions again
after changing consoles.

## The LCD and the speaker

A status message can use the 20 × 4 character LCD while console output goes to
another display. When the LCD is the console, later output scrolls the message
away. LCD, service 2, copies exactly 20 characters from
HL to row B, numbered 0–3. Pad a short message with spaces. B at 4 or above
returns status 1 before writing. LCDMSG writes row 1 and sounds a beep through
`PlayTone`, which `DIGTONE.INC` supplies:

```asm
; LCDMSG: write a row of the 20 x 4 LCD and beep, on Tecos only.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW
	LD	B,1		; the LCD's second row
	LD	HL,TEXT		; exactly 20 characters
	LD	C,TN_LCD
	CALL	TEC_SVC		; A is the status, 0 for this row
	LD	B,120		; about 1 kHz
	LD	DE,400		; 400 half cycles, about 0.2 s
	CALL	PlayTone	; DIGTONE.INC's; returns when the tone ends
	LD	DE,DONE
	JP	SAY		; prints and ends the program

TEXT:	DB	"Hello on the LCD    "
DONE:	DB	"Written and beeped",13,10,"$"
%INCLUDE "HWLIB.ASM"
%INCLUDE "DIGTONE.INC"
```

The capture's `--lcd` option includes the character-LCD rows:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --lcd B: 'TAS LCDMSG' LCDMSG. Complete captured console transcript and LCD rows. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS LCDMSG
LCDMSG.COM written

B:STORE>LCDMSG
Written and beeped

B:STORE>
--- LCD

Hello on the LCD
```

The LCD portion shows the message on the second row. The other rows are blank,
because the serial terminal is this board's console:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --lcd B: 'TAS LCDMSG' LCDMSG. LCD rows only; trailing empty rows omitted. -->
```text

Hello on the LCD
```

The LCD text survives program exit. On another ABI major the check instead
branches to NOTHW, prints `not Tecos with ABI 6` and leaves the LCD
unchanged.

`PlayTone` writes the speaker bit, port `01h` bit 7. B sets the delay and DE
counts half cycles. Instruction time is measured in T-states, or CPU clock
periods. Each toggle interval is 16 × B + 51 T-states, counted from the
routine's instructions. Two intervals form a full cycle. At 4 MHz the
frequency is 2,000,000 divided by that interval.

For B = 120 the interval is 1,971 T-states and the frequency about 1,015 Hz.
DE = 400 lasts about 0.2 seconds as in LCDMSG. For a duration in seconds,
calculate half cycles as frequency × 2 × seconds. B = 0 represents 256 and
gives about 482 Hz. B = 1 gives about 29,851 Hz. DE = 0 returns without sound.
These values follow from instructions rather than a hardware measurement.

The caller remains inside `PlayTone` until the sound finishes. A nonempty tone
ends with the speaker off. Throughout it the serial transmit bit remains idle
so the beep does not transmit console noise. It returns A = 0 with carry
clear.

## The digits and the clock

The six 7-segment digits share segment wires. Port `02h` supplies a pattern
and port `01h` selects the lit digit. Repeatedly selecting each digit with its
own pattern gives a steady-looking display.

`DigScan`, in `DIGTONE.INC`, performs a single scan from six pattern bytes at
HL, leftmost first, and advances HL by six. All digits are off on return.
Counted from its instructions a scan takes about 20,500 T-states, about 5.1
ms at 4 MHz. Each digit stays selected for 3,348 T-states between port writes,
about 0.84 ms. Your loop repeats the call and converts numbers through its own
segment-pattern table.

`RtcClock`, in `RTC.INC`, transfers seven BCD bytes at HL in order: seconds,
minutes, hours, date, month, weekday and year. B = 0 reads and B = 1 sets
them. A set finishes with write protection enabled. Other B values return
status 1 with carry before any port access. The routine probes the clock each
time it is called, and with no clock it returns status 2 with carry before
touching the buffer. INFO's bit 3 no longer reports a clock.

DIGCLK repeats that scan until BDOS function 6 returns a key. Every 32nd pass
it reads the clock and converts hours, minutes and seconds into six patterns.
The counter starts at 31. On the first pass `INC (HL)` raises it to
32 and `AND 31` keeps only the low five bits. They’re all zero, so
`CALL Z,TOSEG` reads the time before the first scan.

```asm
; DIGCLK: the time on the 7-segment digits, until a key.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW
LOOP:	LD	HL,PASSES	; the clock is read one pass in 32
	INC	(HL)
	LD	A,(HL)
	AND	31		; 0 on every 32nd pass
	CALL	Z,TOSEG
	LD	HL,DIGS		; one pass over the six digits
	CALL	DigScan		; DIGTONE.INC's
	LD	E,$FF		; BDOS direct input: a key, or 0
	LD	C,6
	CALL	BDOS
	OR	A
	JR	Z,LOOP		; no key: the digits need another pass
	RET			; DigScan left them dark

; Read the clock and turn hours, minutes and seconds into six patterns at
; DIGS. Changes AF, BC, DE and HL; with no clock DIGS stays as it was.
TOSEG:	LD	HL,TIME		; seven BCD bytes, seconds first
	LD	B,0		; B = 0: read
	CALL	RtcClock	; RTC.INC's
	RET	C		; status 2, with carry: no clock
	LD	DE,DIGS		; the leftmost digit's pattern first
	LD	A,(TIME+2)	; hours
	CALL	PAIR
	LD	A,(TIME+1)	; minutes
	CALL	PAIR
	LD	A,(TIME)	; seconds, and PAIR's RET ends TOSEG
; Store the two digits of the BCD byte in A as patterns at DE, which moves
; on by two. Changes AF, BC and HL.
PAIR:	PUSH	AF		; the units digit, for after the tens
	RRCA			; the tens digit down to bits 0 to 3
	RRCA
	RRCA
	RRCA
	CALL	SEG		; the tens
	POP	AF		; on into SEG for the units
; Store the low four bits of A as a pattern at DE, which moves on. Changes
; AF, BC and HL.
SEG:	AND	$0F		; one digit
	LD	C,A		; BC = the digit
	LD	B,0
	LD	HL,SEGTAB	; the digit's segments, one bit each
	ADD	HL,BC
	LD	A,(HL)
	LD	(DE),A		; into the row of six
	INC	DE
	RET

; The digits 0 to 9 as segment patterns.
SEGTAB:	DB	$EB,$28,$CD,$AD	; 0 to 3
	DB	$2E,$A7,$E7,$29	; 4 to 7
	DB	$EF,$AF		; 8 and 9
PASSES:	DB	31		; 31: the first pass reads the clock
DIGS:	DB	0,0,0,0,0,0
TIME:	DS	7
%INCLUDE "HWLIB.ASM"
%INCLUDE "DIGTONE.INC"
%INCLUDE "RTC.INC"
```

Time spent outside `DigScan` leaves the digits dark. A slow loop reduces
brightness and may flicker. DIGCLK limits clock reads to every 32nd pass while
checking input each time. Its final scan turns the digits off before exit.

NOW uses the same seven-byte buffer to print a date and time. The clock
supplies only two year digits so the example prefixes them with its own `20`
text:

```asm
; NOW: print the date and time from the clock.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW
	LD	HL,TIME		; seven BCD bytes
	LD	B,0		; B = 0: read
	CALL	RtcClock	; RTC.INC's
	LD	DE,NOCLK
	JP	C,SAY		; status 2, with carry: no clock answered
	LD	DE,CENTY	; the clock holds two digits of the year
	CALL	SAY
	LD	HL,PLAN		; each field's offset, then what follows it
NEXT:	LD	C,(HL)		; BC = the field's offset in TIME
	LD	B,0
	INC	HL
	PUSH	HL		; the plan, across the printing
	LD	HL,TIME
	ADD	HL,BC
	LD	A,(HL)		; a BCD byte prints as decimal
	CALL	HEX
	POP	HL
	LD	E,(HL)		; the separator
	INC	HL
	PUSH	HL		; the plan again
	LD	C,2		; BDOS console output
	CALL	BDOS
	POP	HL
	LD	A,(HL)		; another field?
	INC	A
	JR	NZ,NEXT		; FFh ends the plan
	LD	DE,ENDLN
	JP	SAY		; prints and ends the program

PLAN:	DB	6,'-',4,'-'	; year, month
	DB	3,' ',2,':'	; date, hours
	DB	1,':',0,' '	; minutes, seconds
	DB	5,13,$FF	; weekday, 1 to 7; FFh ends the plan
CENTY:	DB	"20$"
NOCLK:	DB	"no clock",13,10,"$"
ENDLN:	DB	10,"$"		; after the plan's carriage return
TIME:	DS	7
%INCLUDE "HWLIB.ASM"
%INCLUDE "RTC.INC"
```

PLAN pairs each buffer offset with an output separator. NOW selects the BCD
byte at that offset, prints it through HEX and prints the separator. The
captured build and run produced:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img B: 'TAS NOW' NOW. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS NOW
NOW.COM written

B:STORE>NOW
2026-11-01 12:00:19 07

B:STORE>
```

This host-model run started at 12:00 on 1 November 2026. Its clock advances
with emulated T-states, including assembly time. Weekday 1 means Monday in the
model so Sunday appears as `07`.

## The keys and the joystick

Games often need held-switch state rather than a sequence of characters. KEYS,
service 6, copies eight matrix rows to HL with row 0 first and a 1 for each
pressed switch. The joystick has no service: a program reads port `FEh` with
address line 11 low and complements the byte, so each 1 bit is a line held.

KEYS does not test for absence or check the Matrix switch, and always returns
status 0. ROWS checks INFO bit 0 before waiting for matrix input, then prints
the eight rows and the joystick byte:

```asm
; ROWS: wait for a key on the matrix keyboard, then print the eight rows
; and the joystick's byte.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW
	LD	C,TN_INFO	; is there a matrix keyboard to wait for?
	CALL	TEC_SVC
	BIT	0,B		; INFO's matrix bit
	LD	DE,NOMTX
	JP	Z,SAY		; none: the wait would never end
WAIT:	CALL	SCAN		; until a key is down
	JR	Z,WAIT
	LD	BC,$F7FE	; the same moment, read as the joystick:
	IN	A,(C)		; port FEh with address line 11 low
	CPL			; 1 for each line pulled low
	LD	(STICK),A	; printed after the rows
	LD	HL,BUF		; the eight rows, on one line
	LD	B,8
SHOW:	LD	A,(HL)		; one row's byte
	INC	HL
	PUSH	BC		; the count, across the printing
	CALL	HEX
	LD	E,' '		; BDOS console output
	LD	C,2
	PUSH	HL		; the BDOS changes HL
	CALL	BDOS
	POP	HL
	POP	BC
	DJNZ	SHOW
	LD	A,(STICK)	; the joystick's bits
	LD	DE,MSGJOY
	CALL	LABHEX
	LD	DE,CRLF		; end the line
	CALL	SAY
DRAIN:	CALL	SCAN		; end only when every key is up
	JR	NZ,DRAIN
	RET

; Read the rows into BUF. Returns Z if no key is down, NZ if one is.
; Changes AF, BC, DE and HL.
SCAN:	LD	HL,BUF		; eight bytes, row 0 first
	LD	C,TN_KEYS
	CALL	TEC_SVC
	LD	HL,BUF		; OR the rows together
	LD	B,8
	XOR	A		; nothing seen yet
SCAN1:	OR	(HL)		; a key leaves a bit set
	INC	HL
	DJNZ	SCAN1
	OR	A		; Z if every row was 0
	RET

NOMTX:	DB	"no matrix keyboard",13,10,"$"
MSGJOY:	DB	" JOY $"
CRLF:	DB	13,10,"$"
BUF:	DS	8		; the rows, as KEYS leaves them
STICK:	DS	1		; the joystick's byte
%INCLUDE "HWLIB.ASM"
```

In the `--board vdp` model the `@key` operation held `x`, located in row 7:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --board vdp B: 'TAS ROWS' '@start ROWS' '@key x'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>B:
B:STORE>TAS ROWS
ROWS.COM written

B:STORE>ROWS
00 00 00 00 00 00 00 08  JOY 00

B:STORE>
```

The eighth byte, `08`, shows bit 3 set in row 7. `JOY 00` means
no joystick line was active.

The joystick and matrix share inputs. The joystick read uses port `FEh` with
address line 11 low, the same selection as KEYS row 3. The same run with `5`
held therefore ends differently:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --board vdp B: 'TAS ROWS' '@start ROWS' '@key 5'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>B:
B:STORE>TAS ROWS
ROWS.COM written

B:STORE>ROWS
00 00 00 01 00 00 00 00  JOY 01

B:STORE>
```

Row-3 keys can set joystick bits and joystick lines appear as row-3 keys,
including through console input. Model bit 0 produces `5`. Appendix B names
the joystick bits for diagnosis.

## Claiming the VDP

Graphics require a claim before changing the chip. VIDEO, service 3, takes
B = 1 to claim the VDP and B = 0 to release it. Other values return status 1
without changing the flag. Both valid modes return status 2 if no VDP
answered at cold boot.

A claim suppresses console output and cursor drawing on the VDP. The program
may then select a graphics mode and access video memory, VRAM, through data
port `BEh` and control port `BFh`. Print console messages before claiming or
after releasing. The character LCD remains available throughout.

Release lets `VDP.SVC` restore its mode, font and displayed page. If the VDP is
the console, the screen is cleared and the cursor goes home. With no driver
installed, release leaves the display as the program set it. Warm boot then
blanks it.

The claim is a flag with no owner identity. Warm boot clears it, so it ends
with the program. Releasing an unclaimed display has no effect and returns
status 0.

`VDP.SVC` publishes a registry record named `VDP`. Programs find its graphics
routines through that record. Appendix B lists the table. Its register, fill,
write and read entries require a claim. The width entry requires the display
to be unclaimed.

GLYPH, service 17 added in ABI 5.2, writes one character's eight rows, top
row first, into eight bytes at HL. Five pixels occupy bits 7–3 in each row,
and bit 7 of the character gives inverse rows. TEC Compact has 96 characters
beginning at `20h`. Both display drivers draw through it. The ROM keeps the
font packed, so there is no table address to take. FONT, service 15, is
retired and returns status 1.

## Text at a screen position

Positioned text is the console's work. The console's terminal takes
`ESC [ r; c H`, which moves the cursor to row r and column c, counted from 1,
and `ESC [ 7 m` and `ESC [ 0 m`, which turn reverse video on and off. Chapter
17 lists the sequences. Because they are ordinary console output a program
needs no ABI check, and the same bytes work on a serial ANSI terminal. PUTAT,
service 7, which once wrote text at a position, is retired.

PLACE writes Tecos at row 11, column 31, and again in reverse video on the row
below, then moves the cursor to the start of row 14:

```asm
; PLACE: write a word at two screen positions, plain and in reverse,
; through the console's escape sequences, then go to a row below them.
BDOS	EQU	$0005

	ORG	$0100
	LD	DE,TEXT		; one string does it all
	LD	C,9		; BDOS print string
	JP	BDOS		; its RET is this program's

ESC	EQU	27
TEXT:	DB	ESC,"[11;31H"	; row 11, column 31, counted from 1
	DB	"Tecos"
	DB	ESC,"[12;31H"	; the row below
	DB	ESC,"[7m","Tecos",ESC,"[0m"	; reverse video, then plain
	DB	ESC,"[14;1H$"	; below both, for the prompt
```

The text decoder used for this VDP capture omits attributes so both copies
appear alike:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --board vdp --screen B: 'TAS PLACE' PLACE. Full screen; trailing empty rows omitted. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>B:
B:STORE>TAS PLACE
PLACE.COM written

B:STORE>PLACE


                              Tecos
                              Tecos


B:STORE>
```

The two words occupy columns 31 to 35 of rows 11 and 12, replacing
whatever was there.
PLACE leaves the cursor at the start of row 14, so the next prompt follows
below it.

## DEMO

DEMO combines the individual calls with direct drawing. It reports INFO, beeps
through `PlayTone` with B = 120 and DE = 400 and writes four LCD rows. With INFO bit
1 set it claims the VDP and uses Graphics I through the ports for colour bars and
a bouncing ball.

Its main loop scans a hexadecimal counter onto the digits, scans the LED rows,
moves an active graphics ball and polls input. Every 32nd pass also reads the
clock through `RtcClock` for LCD row 3. Exit sends dark patterns to the digits and LEDs and
releases any active claim.

The starter card, also used by the web page, contains `DEMO.ASM` on its ASM
volume as source rather than DEMO.COM, with `DIGTONE.INC` and `RTC.INC`.
`CD ASM` puts that volume on A, `TAS DEMO` builds the executable there and
`DEMO` runs it. `TED DEMO.ASM` opens the source. This capture builds and runs it there:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board vdp --screen 'CD ASM' 'TAS DEMO' '@start DEMO' '@key x'. Complete console transcript; the separate trailing raw screen is omitted. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>CD ASM
A:ASM>TAS DEMO
DEMO.COM written

A:ASM>DEMO

Tecos hardware services demo
VDP: yes   GLCD: no   clock: yes
Watch the LCD, the digits, the LEDs and the screen.
Press any key to stop.

Demo stopped.

A:ASM>
```

`GLCD: no` is INFO bit 2's result. It means the graphics LCD is not the
console, whether or not one is fitted. The transcript records console bytes,
including lines printed before the claim.
