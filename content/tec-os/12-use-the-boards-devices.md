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

Assemble the digit and speaker routines into your program from
`DIGTONE.INC` and the clock routines from `RTC.INC`. A program reads the joystick
port itself, and positions text through the console's escape sequences.
The ROM keeps what the operating system itself uses or must share.

## The ABI and its entry address

The application binary interface (ABI) specifies how a program calls the ROM.

Programs need a stable way to reach routines whose locations may change
between builds. The ABI specifies the entry address, which registers to set
before a call and where to find the results. Tecos places its table at
`C003h`, after the reset jump, and its entry in RAM:

| Address | Name | Contents |
| --- | --- | --- |
| `C003h` | `ABITAB` | the letters `TNA` |
| `C006h` | `ABIMAJ` | the major version, 6 |
| `C007h` | `ABIMIN` | the minor version, 14 |
| `BF40h` | `TEC_SVC` | a jump to the numbered services |

The signature `TNA` distinguishes the table from unrelated bytes at the same
addresses. `ABIMAJ` and `ABIMIN` identify ABI version 6.14. The ROM product
version reported by INFO is a separate value.

A caller checks `TNA` and major version 6 before calling `TEC_SVC`. Require an
exact major match because a new major can renumber services. A minor version
usually adds services. Check the minor version if you need a later addition
and test the result of each call.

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
and HL. Four calls control the hardware directly.

| Number | `abi.inc` | Does |
| ---: | --- | --- |
| 0 | `TN_INFO` | reports the board's devices, the ROM's version and the console's size |
| 2 | `TN_LCD` | writes one row of the 20 × 4 LCD |
| 3 | `TN_VIDEO` | claims or releases the VDP |
| 6 | `TN_KEYS` | reads the matrix keyboard's rows |

The same entry also handles these calls.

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
lists every bound.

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
CHKHW:
  ld hl,ABITAB   ; signature, then the major version
  ld de,TAG      ; what they must be
  ld b,4         ; a major of 7 fails as a wrong letter does
CHKH1:
  ld a,(de)
  cp (hl)
  ret nz         ; NZ: not what TAG holds
  inc hl         ; on to the next of each
  inc de
  djnz CHKH1
  ret            ; Z from the last comparison

; End a program that found another system. Takes nothing, and returns to
; the CCP through the program's own return address.
NOTHW:
  ld de,NOTMSG   ; no board devices here, and no harm done
; Print the $-ended string at DE. A jump here prints and ends the program.
; Changes AF, BC, DE and HL.
SAY:
  ld c,9         ; BDOS print string
  jp BDOS        ; its RET is this routine's

; Print the $-ended label at DE, then A in hex. Changes AF, BC and DE.
LABHEX:
  push af        ; the value, across the BDOS call
  push hl        ; the BDOS changes HL
  call SAY
  pop hl
  pop af         ; on into HEX
; Print A as two hex digits, which also prints a BCD byte in decimal.
; Changes AF, BC and DE.
HEX:
  push hl        ; a caller may keep a value here
  push af        ; the low digit comes second
  rrca           ; the high digit down to bits 0 to 3
  rrca
  rrca
  rrca
  call NIBBLE    ; the high digit
  pop af
  call NIBBLE    ; the low digit
  pop hl
  ret

; Print the low four bits of A as a hex digit. Changes AF, BC, DE and HL.
NIBBLE:
  and $0F        ; one digit
  add a,'0'
  cp '9'+1       ; past 9: the letters start seven later
  jr c,NIBB1
  add a,7
NIBB1:
  ld e,a         ; BDOS console output
  ld c,2
  jp BDOS        ; its RET is this routine's

TAG: db "TNA",6
NOTMSG: db "not Tecos with ABI 6",13,10,"$"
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
BDOS equ $0005
%INCLUDE "ABI.INC"

  org $0100
  call CHKHW     ; the numbers below hold only on ABI 6
  jp nz,NOTHW
  ld c,TN_INFO
  call TEC_SVC
  push hl        ; the size, across the printing
  push de        ; and the version
  ld a,b         ; the device bits
  ld de,MSGB     ; the first line
  call LABHEX
  pop hl         ; the version, high byte first
  ld a,h
  ld de,MSGVER   ; the second
  call LABHEX
  ld a,l         ; then the low byte on the same line
  call HEX
  pop hl         ; the console's size
  push hl        ; the rows, for the next line
  ld a,l         ; the columns
  ld de,MSGCOL   ; the third
  call LABHEX
  pop hl         ; the rows
  ld a,h
  ld de,MSGROW   ; the fourth
  call LABHEX
  ld c,TN_COUNT  ; the number after the last service
  call TEC_SVC
  push af        ; the status, and its carry
  ld de,MSGBAD
  call LABHEX
  pop af         ; only the carry is wanted now
  ld de,MSGNC
  jp nc,SAY      ; prints and ends the program
  ld de,MSGC     ; the carry was set
  jp SAY         ; prints and ends the program

; What each line starts with, and how the last ends.
MSGB: db "Devices  B = $"
MSGVER: db 13,10,"Version DE = $"
MSGCOL: db 13,10,"Columns  L = $"
MSGROW: db 13,10,"Rows     H = $"
; The last line: the status, then its carry.
MSGBAD: db 13,10,"Number 35: status $"
MSGC: db ", carry set",13,10,"$"
MSGNC: db ", carry clear",13,10,"$"
%INCLUDE "HWLIB.ASM"
```

For the full set of examples, save the listings in the Tecos directory
as `hwlib.asm`, `board.asm`, `lcdmsg.asm`, `digclk.asm`, `now.asm`,
`rows.asm` and `place.asm`. For BOARD alone, save the first two and
use only `hwlib board` in the loop below. The commands copy the sources
and include files to B: on a practice image.

On the machine, you can collect the includes on B: before entering the
listings in TED. From `A:WORK>` type `cd a:tecos-src` and `copy abi.inc b:`.
Then type `cd a:asm`, `copy digtone.inc b:` and `copy rtc.inc b:`.
`FILEREC.INC` is a separate file in the repository at
`programs/FILEREC.INC`. These examples don’t need it.

On the PC, use these commands instead:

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
BDOS equ $0005
%INCLUDE "ABI.INC"

  org $0100
  call CHKHW     ; the numbers below hold only on ABI 6
  jp nz,NOTHW
  ld b,1         ; the LCD's second row
  ld hl,TEXT     ; exactly 20 characters
  ld c,TN_LCD
  call TEC_SVC   ; A is the status, 0 for this row
  ld b,120       ; about 1 kHz
  ld de,400      ; 400 half cycles, about 0.2 s
  call PlayTone  ; DIGTONE.INC's; returns when the tone ends
  ld de,DONE
  jp SAY         ; prints and ends the program

TEXT: db "Hello on the LCD    "
DONE: db "Written and beeped",13,10,"$"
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

The message appears on the second row. The other rows stay blank
because the serial terminal is the console on this board.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card hw.img --lcd B: 'TAS LCDMSG' LCDMSG. LCD rows only; trailing empty rows omitted. -->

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
time you call it. If the clock is absent, it returns status 2 with carry
before touching the buffer. Use this result to detect the clock.

DIGCLK repeats that scan until BDOS function 6 returns a key. Every 32nd pass
it reads the clock and converts hours, minutes and seconds into six patterns.
The counter starts at 31. On the first pass `INC (HL)` raises it to
32 and `AND 31` keeps only the low five bits. They’re all zero, so
`CALL Z,TOSEG` reads the time before the first scan.

```asm
; DIGCLK: the time on the 7-segment digits, until a key.
BDOS equ $0005
%INCLUDE "ABI.INC"

  org $0100
  call CHKHW     ; the numbers below hold only on ABI 6
  jp nz,NOTHW
LOOP:
  ld hl,PASSES   ; the clock is read one pass in 32
  inc (hl)
  ld a,(hl)
  and 31         ; 0 on every 32nd pass
  call z,TOSEG
  ld hl,DIGS     ; one pass over the six digits
  call DigScan   ; DIGTONE.INC's
  ld e,$FF       ; BDOS direct input: a key, or 0
  ld c,6
  call BDOS
  or a
  jr z,LOOP      ; no key: the digits need another pass
  ret            ; DigScan left them dark

; Read the clock and turn hours, minutes and seconds into six patterns at
; DIGS. Changes AF, BC, DE and HL; with no clock DIGS stays as it was.
TOSEG:
  ld hl,TIME     ; seven BCD bytes, seconds first
  ld b,0         ; B = 0: read
  call RtcClock  ; RTC.INC's
  ret c          ; status 2, with carry: no clock
  ld de,DIGS     ; the leftmost digit's pattern first
  ld a,(TIME+2)  ; hours
  call PAIR
  ld a,(TIME+1)  ; minutes
  call PAIR
  ld a,(TIME)    ; seconds, and PAIR's RET ends TOSEG
; Store the two digits of the BCD byte in A as patterns at DE, which moves
; on by two. Changes AF, BC and HL.
PAIR:
  push af        ; the units digit, for after the tens
  rrca           ; the tens digit down to bits 0 to 3
  rrca
  rrca
  rrca
  call SEG       ; the tens
  pop af         ; on into SEG for the units
; Store the low four bits of A as a pattern at DE, which moves on. Changes
; AF, BC and HL.
SEG:
  and $0F        ; one digit
  ld c,a         ; BC = the digit
  ld b,0
  ld hl,SEGTAB   ; the digit's segments, one bit each
  add hl,bc
  ld a,(hl)
  ld (de),a      ; into the row of six
  inc de
  ret

; The digits 0 to 9 as segment patterns.
SEGTAB: db $EB,$28,$CD,$AD ; 0 to 3
  db $2E,$A7,$E7,$29 ; 4 to 7
  db $EF,$AF     ; 8 and 9
PASSES: db 31    ; 31: the first pass reads the clock
DIGS: db 0,0,0,0,0,0
TIME: ds 7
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
BDOS equ $0005
%INCLUDE "ABI.INC"

  org $0100
  call CHKHW     ; the numbers below hold only on ABI 6
  jp nz,NOTHW
  ld hl,TIME     ; seven BCD bytes
  ld b,0         ; B = 0: read
  call RtcClock  ; RTC.INC's
  ld de,NOCLK
  jp c,SAY       ; status 2, with carry: no clock answered
  ld de,CENTY    ; the clock holds two digits of the year
  call SAY
  ld hl,PLAN     ; each field's offset, then what follows it
NEXT:
  ld c,(hl)      ; BC = the field's offset in TIME
  ld b,0
  inc hl
  push hl        ; the plan, across the printing
  ld hl,TIME
  add hl,bc
  ld a,(hl)      ; a BCD byte prints as decimal
  call HEX
  pop hl
  ld e,(hl)      ; the separator
  inc hl
  push hl        ; the plan again
  ld c,2         ; BDOS console output
  call BDOS
  pop hl
  ld a,(hl)      ; another field?
  inc a
  jr nz,NEXT     ; FFh ends the plan
  ld de,ENDLN
  jp SAY         ; prints and ends the program

PLAN: db 6,'-',4,'-' ; year, month
  db 3,' ',2,':' ; date, hours
  db 1,':',0,' ' ; minutes, seconds
  db 5,13,$FF    ; weekday, 1 to 7; FFh ends the plan
CENTY: db "20$"
NOCLK: db "no clock",13,10,"$"
ENDLN: db 10,"$" ; after the plan's carriage return
TIME: ds 7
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
BDOS equ $0005
%INCLUDE "ABI.INC"

  org $0100
  call CHKHW     ; the numbers below hold only on ABI 6
  jp nz,NOTHW
  ld c,TN_INFO   ; is there a matrix keyboard to wait for?
  call TEC_SVC
  bit 0,b        ; INFO's matrix bit
  ld de,NOMTX
  jp z,SAY       ; none: the wait would never end
WAIT:
  call SCAN      ; until a key is down
  jr z,WAIT
  ld bc,$F7FE    ; the same moment, read as the joystick:
  in a,(c)       ; port FEh with address line 11 low
  cpl            ; 1 for each line pulled low
  ld (STICK),a   ; printed after the rows
  ld hl,BUF      ; the eight rows, on one line
  ld b,8
SHOW:
  ld a,(hl)      ; one row's byte
  inc hl
  push bc        ; the count, across the printing
  call HEX
  ld e,' '       ; BDOS console output
  ld c,2
  push hl        ; the BDOS changes HL
  call BDOS
  pop hl
  pop bc
  djnz SHOW
  ld a,(STICK)   ; the joystick's bits
  ld de,MSGJOY
  call LABHEX
  ld de,CRLF     ; end the line
  call SAY
DRAIN:
  call SCAN      ; end only when every key is up
  jr nz,DRAIN
  ret

; Read the rows into BUF. Returns Z if no key is down, NZ if one is.
; Changes AF, BC, DE and HL.
SCAN:
  ld hl,BUF      ; eight bytes, row 0 first
  ld c,TN_KEYS
  call TEC_SVC
  ld hl,BUF      ; OR the rows together
  ld b,8
  xor a          ; nothing seen yet
SCAN1:
  or (hl)        ; a key leaves a bit set
  inc hl
  djnz SCAN1
  or a           ; Z if every row was 0
  ret

NOMTX: db "no matrix keyboard",13,10,"$"
MSGJOY: db " JOY $"
CRLF: db 13,10,"$"
BUF: ds 8        ; the rows, as KEYS leaves them
STICK: ds 1      ; the joystick's byte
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

GLYPH, service 17, writes one character’s eight rows, top
row first, into eight bytes at HL. Five pixels occupy bits 7–3 in each row,
and bit 7 of the character gives inverse rows. TEC Compact has 96 characters
beginning at `20h`. Both display drivers draw through it. The ROM keeps the
font packed, so there is no table address to take.

## Text at a screen position

Positioned text is the console's work. The console's terminal takes
`ESC [ r; c H`, which moves the cursor to row r and column c, counted from 1,
and `ESC [ 7 m` and `ESC [ 0 m`, which turn reverse video on and off. Chapter
17 lists the sequences. Because they are ordinary console output a program
needs no ABI check, and the same bytes work on a serial ANSI terminal.

PLACE writes Tecos at row 11, column 31, and again in reverse video on the row
below, then moves the cursor to the start of row 14:

```asm
; PLACE: write a word at two screen positions, plain and in reverse,
; through the console's escape sequences, then go to a row below them.
BDOS equ $0005

  org $0100
  ld de,TEXT     ; one string does it all
  ld c,9         ; BDOS print string
  jp BDOS        ; its RET is this program's

ESC equ 27
TEXT: db ESC,"[11;31H" ; row 11, column 31, counted from 1
  db "Tecos"
  db ESC,"[12;31H" ; the row below
  db ESC,"[7m","Tecos",ESC,"[0m" ; reverse video, then plain
  db ESC,"[14;1H$" ; below both, for the prompt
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
