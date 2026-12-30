---
title: Memory for programs
parent: Tecos
nav_order: 11
nav_group: "Writing programs"
---

# 11. Memory for programs

To find room for a larger buffer or stack, first find the top of
program memory. The program always begins at `0100h` but the upper boundary
varies with the card and installed services. Reading the word at `0006h` gives
the first address beyond the space available for code, data and a private
stack.

## Program space and resident memory

The physical RAM totals 64 KiB: 32 KiB fixed on the board and another 32 KiB
in U9. The Z80 sees only half of U9 at a time:

| Addresses | Size | Contents |
| --- | --- | --- |
| `0000h–7FFFh` | 32 KiB | the board's fixed RAM |
| `8000h–BFFFh` | 16 KiB | EXPAND 0 or EXPAND 1, the two halves of the RAM in socket U9 |
| `C000h–FFFFh` | 16 KiB | the Tecos ROM |

The window at `8000h–BFFFh` selects a half through system-latch bit 2 at port
`FFh`. Program entry selects EXPAND 0, giving 48 KiB of RAM below the ROM.
EXPAND 1 contains the block cache. Selecting it hides EXPAND 0 at the same
addresses.

The program's usable region is the *transient program area*, or TPA. It begins
at `0100h` above page zero's CP/M jumps and buffers at `0000h–00FFh`. Its
upper boundary is the address in the jump at `0005h`, available as a word at
`0006h`. That address is outside the TPA so the last usable byte is
immediately below it.

Higher RAM is reserved for installed services, the BDOS entry stub, drive
allocation vectors and resident workspace. The workspace includes BIOS, CCP
and BDOS state and stacks. The RAM BIOS table is at `BF00h`. Overwriting these
regions can damage file allocation or crash the machine.

The CCP and BDOS code occupies ROM. Some CP/M 2.2 programs reclaimed the CCP's
RAM because warm boot would reload it from disk. Tecos has no additional CCP
RAM to reclaim. All available program memory is already included below the TPA
ceiling.

![Programs start at 0100h and end below the address held at 0006h. Resident reservations lower that ceiling.](/images/tec-os/tpa-boundary.svg)

## The inherited stack and a private stack

The inherited stack is a small reservation in resident workspace above the
TPA. The CCP places `0000h` on it before program entry, leaving 54 bytes below
that word. Balanced calls and saves preserve the final `RET` exit described in
Chapter 9.

Reserve a private stack inside the TPA when you need deeper nesting. Set `SP`
just beyond its reserved bytes. The first `PUSH` uses the top two reserved
bytes as the stack grows downwards. Keep the reservation separate from code
and buffers and wholly below the boundary read at `0006h`.

A new `SP` no longer points to the inherited return word. A final `RET` on
that stack would read another address. End with `JP 0000h` or BDOS function 0.
Alternatively restore the original stack and balance its calls and saves
before using `RET`.

Direct BIOS calls also use your stack, unlike BDOS calls. Console BIOS
routines can enter the terminal and display driver on it. KEY below reserves a
private stack before making those calls.

## Memory readings

TOP and AREA demonstrate the boundary without assuming an address from a
particular card. The runs use the host model. The programs are assembled by TAS
on a copy of the starter card.

TOP prints the boundary word at `0006h` in hexadecimal:

```asm
; TOP: print the word at 0006h, the first byte above the program area.
BDOS equ $0005

  org $0100
  ld a,($0007)   ; the high byte first
  call HEX
  ld a,($0006)
  call HEX
  ld de,CRLF
  ld c,9
  jp BDOS

HEX:
  push af        ; A as two hex digits
  rrca
  rrca
  rrca
  rrca
  call DIGIT
  pop af
DIGIT:
  and $0F
  add a,'0'
  cp '9'+1
  jr c,DIGIT1
  add a,'A'-'9'-1
DIGIT1:
  ld e,a
  ld c,2
  jp BDOS
CRLF: db "h",13,10,"$"
```

TOP prints the high byte first and appends `h`. Each half of a byte
is a *nibble*, four bits that fit in one hexadecimal digit. The four
`RRCA` instructions bring the high nibble into the low four bits.
`DIGIT` masks off the other bits and prints the digit through `JP BDOS`.

The first time, `CALL DIGIT` put the address of `POP AF` on the stack.
Execution resumes there with the original byte restored by the pop.
This time execution goes straight into `DIGIT` without another call,
so the BDOS returns to the caller of `HEX`.

Save TOP as `top.asm` and the AREA listing below as `area.asm`. These commands put both sources on a separate
starter-card copy:

```sh
cp dist/starter.img mem.img
node tools/tecvol.mjs put mem.img B top.asm --text
node tools/tecvol.mjs put mem.img B area.asm --text
```

On the serial-only host model no driver loads and TOP prints the starter
card's bare limit:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --card mem.img B: 'TAS TOP' TOP. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>B:
B:STORE>TAS TOP
TOP.COM written

B:STORE>TOP
B8D6h

B:STORE>
```

`B8D6h` is the address of the BDOS entry jump. Subtract `0100h`
and you get `B7D6h`, the 47,062 bytes shown in the greeting. The shell is not in memory while a program
runs, so it takes nothing. On a board with both displays, type `CON VDP 40` to load
`VDP.SVC`, then `WELCOME` to see how much RAM remains. Adding `GLCD.SVC` lowers the limit again. This listing follows the
output from one display to the other:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --board both 'CON VDP 40' WELCOME --card mem.img B: 'TAS TOP' TOP 'CON GLCD' TOP SERVICES. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
46080 bytes RAM free
A:WORK>B:
B:STORE>TAS TOP
TOP.COM written

B:STORE>TOP
B500h

B:STORE>CON GLCD
CON: GLCD
B:STORE>TOP
B100h

B:STORE>SERVICES
GLCD 4
VDP 3
B:STORE>
```

With no services installed the starter card has the following layout. These
addresses describe that configuration and must not be embedded as program
limits:

| Addresses | What is there |
| --- | --- |
| `0000h–00FFh` | Page zero, with the CP/M jumps and buffers |
| `0100h–B8D5h` | Your program, up to 47,062 bytes on the starter card |
| `B8D6h–BFFFh` | Tecos's working memory |
| `C000h–FFFFh` | The ROM, which holds Tecos itself |

The card and services give these boundaries. An 8 MiB volume meant for A or B
costs space even while it has no drive.

| Card | Services | Word at `0006h` | TPA in bytes | Largest `.COM` that loads |
| --- | --- | --- | ---: | ---: |
| starter card | none | `B8D6h` | 47,062 | 46,848 |
| starter card | `VDP.SVC` | `B500h` | 46,080 | 46,080 |
| starter card | `GLCD.SVC` | `B400h` | 45,824 | 45,824 |
| starter card | both | `B100h` | 45,056 | 45,056 |
| 8 MiB work volume | none | `B756h` | 46,678 | 46,592 |
| 8 MiB work volume | `VDP.SVC` | `B400h` | 45,824 | 45,824 |
| 8 MiB work volume | `GLCD.SVC` | `B300h` | 45,568 | 45,568 |

On the serial board neither driver installs, so the boundary stays where it
was.

An allocation vector reserves a bit per allocation block so the BDOS can find
free storage without rereading the directory. A set bit marks a block already
in use. G2M needs 64 bytes and G8M needs 256. These vectors occupy RAM below
the workspace and above the BDOS stub. Their reservation reduces TPA space.
Chapter 18 explains how the card's drive count sets the reservation.

Services allocate whole 256-byte pages below the preceding boundary's page.
Each installs a BDOS jump at its base and the jump at `0005h` points there. On
the bare starter card VDP.SVC occupies `B500h–B7FFh`. Its 768 bytes also
exclude the alignment gap at `B800h–B8D5h`, reducing the TPA by 982 bytes.
Later services take whole pages below the first. MON3.SVC uses 12 pages, 3,072
bytes.

AREA subtracts the program start, `0100h`, from the boundary to print the
available byte count:

```asm
; AREA: print the size of the program area in bytes, in decimal.
BDOS equ $0005

  org $0100
  ld hl,($0006)  ; the first byte above the area
  ld de,$0100    ; the area's first byte
  or a           ; clear carry for the subtraction
  sbc hl,de      ; HL = the size in bytes
  call PUTDEC
  ld de,BYTES    ; the text after the number
  ld c,9         ; BDOS function 9: print a string
  jp BDOS        ; print, and return from there

; PUTDEC: print HL in decimal, always as five digits. Takes HL.
; Returns nothing. Changes AF, BC, DE and HL.
PUTDEC:
  ld bc,-10000   ; the ten-thousands digit
  call DIGIT
  ld bc,-1000    ; the thousands, from what is left
  call DIGIT
  ld bc,-100     ; the hundreds
  call DIGIT
  ld bc,-10      ; the tens
  call DIGIT
  ld bc,-1       ; the units: fall into DIGIT

; DIGIT: print how many times a power of ten goes into HL. Takes the
; negative of the power in BC and the number in HL. Returns the
; remainder in HL. Changes AF, BC and DE.
DIGIT:
  ld a,'0'-1     ; one below the character for 0
DLOOP:
  inc a          ; the next digit
  add hl,bc      ; take off one power of ten
  jr c,DLOOP     ; carry: HL is still 0 or more
  sbc hl,bc      ; one too many: add the power back
  push hl        ; function 2 changes the registers
  ld e,a
  ld c,2         ; BDOS function 2: print E
  call BDOS
  pop hl
  ret

BYTES: db " bytes",13,10,"$"
```

PUTDEC prints five decimal digits. For 47,062 the first four
subtractions of 10,000 leave 7,062. The fifth would take the result
below zero. DIGIT subtracts by adding a negative number, so that fifth
addition clears the carry flag. It then uses SBC to reverse the last subtraction
and leave the remainder. Saving HL across function 2 preserves that remainder
for the next digit.

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --card mem.img B: 'TAS AREA' AREA. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>B:
B:STORE>TAS AREA
AREA.COM written

B:STORE>AREA
47062 bytes

B:STORE>
```

## Loaded file size and working space

The COM loader has a stricter limit than runtime storage. It reads from
`0100h` in 128-byte records and stops at the start of the 256-byte page
containing the TPA boundary. At that limit the loader tries one more read
into `LOADBUF`, a 128-byte buffer in the CCP workspace. On the starter
card, type `cd a:tecos-src` and open `ted a:ram.asm`. Press `Ctrl+F`, type
`LOADBUF:` and press Enter. Leave with `F10` and type `cd a:work`.
`CCPLOAD.ASM` uses it to check for another record without writing across
the ceiling. An oversized file fails
with `Cannot run` and its name.

On the bare starter card the last loaded record ends at `B7FFh`. The largest
COM is therefore 46,848 bytes, 214 below the 47,062-byte TPA. A page-aligned
service boundary has no such gap. This loading limit includes record padding.
Storage allocated after entry may extend to the byte below the word at
`0006h`.

## Page zero and the program's arguments

Page zero holds more than Chapter 10's FCB and command tail. Its fixed fields
also provide exit jumps, console selection and BIOS scratch:

| Addresses | Contents |
| --- | --- |
| `0000h–0002h` | Jump to the BIOS warm-boot entry at `BF03h` |
| `0003h` | IOBYTE, the CP/M device-selection byte described in Chapter 17 |
| `0004h` | Current drive in bits 0–3. Bits 4–7, CP/M's user area, are zero |
| `0005h–0007h` | BDOS jump, with the TPA boundary in its address word |
| `0008h–0037h` | Restart vectors for `RST 08h` through `RST 30h` |
| `0038h–003Ah` | Default `EI`/`RETI` for interrupt mode 1, unless a qualifying jump is retained |
| `0040h` | Tecos's copy of the system latch |
| `0041h–004Fh` | Unused after cold boot |
| `0050h` | The drive from which the CCP loaded the program |
| `005Ch–007Fh` | Default FCB parsed from the first argument |
| `006Ch–007Bh` | Second argument's name fields, overlapping the first FCB |
| `0080h–00FFh` | Command tail, then the default DMA buffer |

Before launching a program the CCP writes the current drive to `0004h`,
with a zero user nibble. Warm boot restores the drive from that byte so a
program can supply a different exit drive there. The user nibble is not
read: every prompt is in user area 0. A drive that is unavailable falls
back to A.

The command tail begins with a length byte followed by capitalised text,
including the space after the command name. A read into the default DMA buffer
overwrites it. Copy the text before file input if it is still needed. Chapter
10 explains the parsed FCB names and their overlap.

The byte at `0050h` identifies where Tecos found the program. That
drive can differ from the current drive at `0004h`. It follows CP/M 3's convention: 0 for a plain command found
on the current drive, 1 for A, 2 for B and 3 for C. A program found on SYSTEM
after a miss on the current drive therefore gets 3 on a starter card. An
explicit drive prefix records that drive number. Thus `B:SHOW` from `A:WORK>`
writes 2 even though A
remains current.

TED uses that byte when prefixing chained tool names. Loaded from C while B is
current, it supplies `C:TAS` and `C:TED`. The source stays on B. Chapter 13
explains how those commands are supplied.

## Restart vectors and interrupts

Restart vectors are available to a running program or debugger. Warm boot
sweeps the eight-byte slots at `0008h–003Fh`. Every slot from `0008h` to
`0037h` receives seven zero bytes and `RET`, whatever it held, allowing a
later restart through that slot to return.

The slot at `0038h` is the exception. Warm boot preserves a `JP` there only
when the target is strictly above the boundary word at `0006h`, in resident
memory or ROM. The jump's three bytes stay and its remaining five are
cleared. Otherwise the slot receives `EI` followed by `RETI`. Cold boot selects interrupt mode 1 so maskable interrupts
enter at `0038h`. The default returns without device work while a retained
handler performs its own operation.

Warm boot starts programs with maskable interrupts disabled. Programs may
enable them. Tecos temporarily masks them for card-block I/O, serial-byte
transfers and PICO9918 control-port byte pairs. It restores the entry state
afterwards. The prompt's history occupies resident workspace and requires no
bank switch.

The non-maskable interrupt entry, NMI at `0066h`, is inside the default FCB. A
keypad press with the NMI jumper fitted can execute FCB bytes as instructions.
The supported setup keeps this jumper off. Appendix G explains the wiring and
distinguishes NMI from maskable interrupts.

## The raw BIOS console interface

Direct BIOS access requires the same memory and stack discipline. The BDOS
console uses three entries of the RAM BIOS table. To locate the table, read
the word at `0001h` and subtract 3. That word identifies warm boot, entry 1.
Each table entry is a three-byte jump and cold boot is entry 0.

Although this build places the table at `BF00h`, a program derives the base
from page zero. The console offsets identify these entries:

| BIOS function | Address | Name | Effect |
| --- | --- | --- | --- |
| 2 | `BF06h` | `CONST` | `A` = FFh if a key is waiting, 00h if not |
| 3 | `BF09h` | `CONIN` | waits for a key and returns it in `A`, with bit 7 clear |
| 4 | `BF0Ch` | `CONOUT` | prints the character in `C` |

CONIN waits and returns a key without echo or line editing. It returns control
keys such as `^C`, `^S` and `^P` as bytes. CONOUT prints `C` without BDOS tab
expansion or output-time checks. The terminal still processes its own
controls.

BIOS calls preserve interrupt state but may change registers beyond the
documented results. Cursor, escape and attribute state is shared, so an
interrupt handler must not print through the console. Console and display
routines use the caller's stack. Set up a private stack before adding register
saves to a direct BIOS call.

## KEY with its own stack

KEY displays each CONIN byte in hexadecimal through CONOUT and stops at
Return. It reserves a 64-byte private stack and sets `SP` to STACK, the
address beyond it, before making any call:

```asm
; KEY: read keys through the BIOS and print each one's code in hex, until
; Return.
  org $0100
  ld sp,STACK    ; the BIOS's routines run on this stack
  ld hl,($0001)  ; the BIOS's warm boot entry, table + 3
  ld de,6
  add hl,de
  ld (CONIN+1),hl ; table + 9: CONIN
  ld de,3
  add hl,de
  ld (CONOUT+1),hl ; table + 0Ch: CONOUT
NEXT:
  call CONIN     ; wait for a key; A = its code
  push af
  call HEX
  ld c,' '
  call CONOUT
  pop af
  cp 13
  jr nz,NEXT
  ld c,13
  call CONOUT
  ld c,10
  call CONOUT
  jp $0000       ; no return word on this stack
CONOUT:
  jp 0           ; print C; the address goes here
CONIN:
  jp 0           ; the address goes here

HEX:
  push af        ; A as two hex digits
  rrca
  rrca
  rrca
  rrca
  call DIGIT
  pop af
DIGIT:
  and $0F
  add a,'0'
  cp '9'+1
  jr c,DIGIT1
  add a,'A'-'9'-1
DIGIT1:
  ld c,a
  jr CONOUT

  ds 64
STACK:
```

KEY derives CONIN by adding 6 to the warm-boot address at `0001h`, giving
table + 9. Another 3 gives CONOUT at table + `0Ch`. It patches its own JP
operands with those addresses. `CALL CONIN` and `CALL CONOUT` then use the
calculated entries.

Saving AF across HEX and the following space preserves the key for comparison
with Return. HEX also saves A while printing the high nibble before converting
the low one. KEY ends with a jump to `0000h` because its private stack has no
CCP return word.

Save the listing as `key.asm` and put it on B in a separate starter-card copy:

```sh
cp dist/starter.img con.img
node tools/tecvol.mjs put con.img B key.asm --text
```

The serial capture builds KEY, then supplies `a`, `Z`, `^C`, Esc and Return:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --card con.img B: 'TAS KEY' '@start KEY' $'@key aZ\x03\x1b\x0d'. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>B:
B:STORE>TAS KEY
KEY.COM written

B:STORE>KEY
61 5A 03 1B 0D

B:STORE>
```

Read the codes in order. `61` is `a`, `5A` is `Z`, `03` is `^C`,
`1B` is Esc and `0D` is Return. KEY continues past `^C` and stops
only after printing `0D`. Function-10 BDOS input would
instead end the program on that key at the start of a line.

## Input held at the BDOS level

BDOS functions 2, 9 and 11 may retain a waiting key inside the BDOS. Raw CONIN
cannot retrieve it. Printing through function 2 then reading through CONIN can
therefore bypass a key already taken during output. Function 6 supplies
un-echoed direct input while keeping both directions at the BDOS level.
