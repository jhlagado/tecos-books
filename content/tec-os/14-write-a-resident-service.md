---
title: Write a resident service
parent: Tecos
nav_order: 14
nav_group: "Writing programs"
---

# 14. Write a resident service

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

Counting output across several program runs requires code that remains in
memory after installation. `COUNT.SVC` reserves memory for that code and
publishes a routine another program can locate.

## Code that stays

Memory loaded from a COM file at `0100h` becomes available for later programs
after exit. A resident service instead reserves 256-byte pages that survive
warm boot. Reset discards it. UNLOAD removes only the newest service and only
when its flags and removal routine permit it. [Appendix
J](appendix-j-command-reference.md#resident-services) gives the
commands for installing, listing and removing services.

A service may operate hardware as a driver or supply callable routines as a
library. The starter card's GLCD.SVC is a display driver. COUNT intercepts each character on its way to the console. The routine
that intercepts it is called a *hook*. A second routine lets another
program read the count.

Resident pages reduce the TPA available to later programs. Installation lowers
the word at `0006h` below the BDOS entry jump, following [Chapter
11](11-memory-for-programs.md)'s memory contract. [Chapter
12](12-use-the-boards-devices.md)'s numbered ROM routines use no service pages
and do not appear in SERVICES. A RAM service may publish named registry
records. ROM call 13 finds a record by name.

COUNT changes the CONOUT jump in the RAM BIOS table at `BF00h`. The word at
`0001h` locates WBOOT and each table entry is a three-byte JP. A hook performs
its work then jumps to the previous target. Since warm boot preserves this
table, BDOS and CCP output keeps passing through COUNT across program exits.
Private ROM printing bypasses CONOUT.

A transient hook would become invalid when another program overwrote its code.
A transient program must therefore restore every changed BIOS entry before
exit, including WBOOT. COUNT keeps its hook in reserved pages and restores
CONOUT during removal. Hook coverage still depends on the route used. BDOS
output checks call ROM CONST directly so a RAM CONST hook misses those checks.
[Chapter 17](17-console-paths.md) traces the console paths.

## COUNT.SVC

COUNT stores a word in CHARS, increments it in the CONOUT hook and publishes a
routine that reads it:

```asm
; COUNT.SVC: count the characters that reach the BIOS's CONOUT, and publish
; the count in a record. REMOVE puts CONOUT back.
%INCLUDE "ABI.INC"

	ORG	$0100
HDR:	DB	'D',SVCFMT,0,1	; magic, format, no dependencies, removable
	DW	0,0,0,0		; REMOVE, size, extra memory, relocation
	DB	2,2,2		; bytes added to the BDOS, BIOS, CCP stacks
	DW	0		; INIT
	DB	"COUNT   "	; the name SERVICES prints

; Point CONOUT at MYCO, keeping the old target. Returns HL = the record,
; carry clear. Changes AF, DE and HL.
INIT:	CALL	CONSLOT		; HL = the address held by CONOUT's JP
	LD	E,(HL)		; DE = that jump's target
	INC	HL
	LD	D,(HL)
	LD	(OLDCO),DE	; MYCO ends by jumping there
	LD	DE,MYCO		; the hook goes in last
	LD	(HL),D
	DEC	HL
	LD	(HL),E
	LD	HL,REC		; the record for the loader
	OR	A		; carry clear: installed
	RET

; Put CONOUT back. Returns carry clear. Changes AF, DE and HL.
REMOVE:	CALL	CONSLOT		; HL = the address held by CONOUT's JP
	LD	DE,(OLDCO)	; the target INIT saved
	LD	(HL),E
	INC	HL
	LD	(HL),D
	OR	A		; carry clear: removal goes ahead
	RET

; Find CONOUT's slot in the BIOS table. Returns HL = the address held by its
; JP. Changes F and DE.
CONSLOT:LD	HL,($0001)	; HL = the WBOOT entry
	LD	DE,9+1		; three entries on, and past the JP's opcode
	ADD	HL,DE
	RET

; The hook: count a character, then CONOUT as it was. Keeps every register
; for that jump.
MYCO:	PUSH	HL		; two bytes of the caller's stack
	LD	HL,(CHARS)	; the count, a word
	INC	HL
	LD	(CHARS),HL
	POP	HL		; C still holds the character
	DB	$C3		; JP to the entry replaced
OLDCO:	DW	0		; INIT fills this in

; The record's one entry. Returns HL = the count. Changes nothing else.
GETCNT:	LD	HL,(CHARS)
	RET

REC:	DW	0		; the link: the loader fills it
	DB	"COUNT   "	; the record's name
	DB	1		; its interface version
	DW	TABLE		; its entry table
TABLE:	JP	GETCNT		; offset 0: the count
CHARS:	DW	0		; the count itself
```

### The header

You can build COUNT.SVC with TAS on the card or with `makeSvc`, the
PC file writer in `tools/lib/svc.mjs`. Both fill in parts of the header.

The service begins with a 25-byte header at `0100h`. Source supplies its name,
flags, extra-memory request and stack declarations. Leave routine offsets,
sizes and dependency count zero for the file writer. Both TAS and
makeSvc require INIT and REMOVE labels even when removal is prohibited by the
flags.

SVCFMT is 4. The loader requires both the initial
`D` and that format. TAS preserves the source's format byte while
makeSvc overwrites it with 4. TAS fills the dependency count only with a DEPS
label, so a source with no dependencies must supply a zero count itself.

| Offset | Bytes | Contents | Written by |
| ---: | ---: | --- | --- |
| 0 | 1 | The letter `D`, `44h` | the source |
| 1 | 1 | The format, 4, `SVCFMT` in `abi.inc` | The source supplies it and `makeSvc` overwrites it with 4. |
| 2 | 1 | Number of dependencies | `makeSvc` or TAS when `DEPS` exists |
| 3 | 1 | Flags: bit 0 permits removal. Bit 7 claims `RST 7`. Bits 1 to 6 must be 0 | the source |
| 4 | 2 | `REMOVE`, from the header's start | the tool |
| 6 | 2 | Size of the header and image | the tool |
| 8 | 2 | Extra memory after the image | the source |
| 10 | 2 | Size of the relocation data | the tool |
| 12 | 3 | Stack bytes added: BDOS, BIOS, CCP | the source |
| 15 | 2 | `INIT`, from the header's start | the tool |
| 17 | 8 | The name | the source |

Removal permission is flags bit 0. Bit 7 claims the `RST 7` vector as described
below. The loader refuses a file that sets any of bits 1–6. Extra memory follows the image but the loader does not clear it.
Initialise buffers before reading them. SERVICES prints the eight-byte
space-padded header name.

The file stores header and image first, dependencies next and relocation data
last. File writers convert addresses for page 0 so the loader can add the
installation page. TAS pads to 128-byte records. The loader ignores padding
after the declared relocation data. [Appendix
H](appendix-h-service-file-format.md) distinguishes this file encoding from
the installed header.

### INIT

INIT runs after copying and relocation. CONSLOT derives CONOUT from the WBOOT
word at `0001h`: CONST, CONIN and CONOUT follow it, putting CONOUT at +9.
Another byte skips the JP opcode. INIT copies the old two-byte target to OLDCO
and replaces it with MYCO. Finish every step that can fail before changing the jump. If INIT
stops early, CONOUT could point to memory the next program will use.

Carry clear returns successful initialisation. HL then names the first record
to publish or zero for none. The loader validates the proposed records before
committing the installation.

### The hook

CONOUT receives its character in C. MYCO saves HL, increments CHARS and
restores HL before jumping to the previous CONOUT target. That JP is encoded
as data followed by OLDCO, the target filled during INIT. All registers have
their original values at the jump and the old routine returns directly to the
caller.

### REMOVE

COUNT's REMOVE restores CONOUT's two saved target bytes. Carry clear permits
the loader to release the service. Carry set reports refusal and leaves it
installed. A refusing routine must therefore leave the service and its
external state usable.

## The CHARS client

Save this second listing as `chars.asm`. COUNT publishes a table of
routines under its name. CHARS asks the ROM to find that table, then
calls its first routine to read the count.

```asm
; CHARS: print the count that COUNT.SVC publishes, in hex.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW	; prints and ends the program
	LD	DE,NAME		; the record's eight-byte name
	LD	B,1		; the least interface version
	LD	C,TN_FIND	; the registry's find
	CALL	TEC_SVC
	LD	DE,NONE
	JP	C,SAY		; carry: no such record, so print and end
	CALL	CALLHL		; offset 0 of the table: HL = the count
	PUSH	HL		; the low byte, for after the label
	LD	A,H		; the high byte first
	LD	DE,MSG		; the label
	CALL	LABHEX		; A is the high byte
	POP	HL
	LD	A,L		; the low byte, on the same line
	CALL	HEX
	LD	DE,CRLF		; end the line
	JP	SAY		; prints and ends the program

; Call the routine at HL, whose RET returns to the caller of CALLHL. Changes
; what that routine changes.
CALLHL:	JP	(HL)

NAME:	DB	"COUNT   "	; the record to find
NONE:	DB	"no COUNT "	; printed when there is no record
	DB	"record"
	DB	13,10,"$"
MSG:	DB	"count $"	; the label before the count
CRLF:	DB	13,10,"$"
%INCLUDE "HWLIB.ASM"
```

Z80 has no indirect CALL instruction. CALLHL jumps through HL with the
existing return address still on the stack. GETCNT's RET therefore resumes
after `CALL CALLHL`.

## Assembly, installation and measurements

TAS selects service-file output from the explicit type. `TAS NAME OUT.TYP`
writes that named output and `.SVC` triggers header completion and relocation
data. `.HEX` writes Intel HEX. Other types produce a flat image except `.TBG`,
the symbol file's type, and types beginning with `$`, which are rejected. Thus `TAS COUNT COUNT.SVC` replaces any existing
COUNT.SVC on the drive.

The example needs room on the CCP stack for COUNT's declaration. One display
driver leaves enough. VDP.SVC and GLCD.SVC together take the whole allowance,
as described below.

The recipe creates a separate `svc.img` with [Chapter 6](06-cards-on-the-pc.md)'s host tools. Save
COUNT as `count.asm` alongside the PC sources. It also needs Chapter 12's
HWLIB.ASM, Chapter 11's `area.asm` and the `chars.asm` client above.

```sh
cp dist/starter.img svc.img
node tools/tecvol.mjs put svc.img B dist/abi.inc --text
node tools/tecvol.mjs put svc.img B area.asm --text
node tools/tecvol.mjs put svc.img B hwlib.asm --text
node tools/tecvol.mjs put svc.img B count.asm --text
node tools/tecvol.mjs put svc.img B chars.asm --text
```

The run builds AREA and CHARS, writes COUNT.SVC, then measures installation,
use and removal:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card svc.img B: 'TAS AREA' 'TAS CHARS' 'TAS COUNT COUNT.SVC' AREA COUNT.SVC SERVICES AREA CHARS CHARS UNLOAD SERVICES AREA CHARS. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS AREA
AREA.COM written

B:STORE>TAS CHARS
CHARS.COM written

B:STORE>TAS COUNT COUNT.SVC
COUNT.SVC written

B:STORE>AREA
47062 bytes

B:STORE>COUNT.SVC

B:STORE>SERVICES
COUNT 1
B:STORE>AREA
46592 bytes

B:STORE>CHARS
count 004C

B:STORE>CHARS
count 006A

B:STORE>UNLOAD

B:STORE>SERVICES
B:STORE>AREA
47062 bytes

B:STORE>CHARS
no COUNT record

B:STORE>
```

COUNT has 100 header/image bytes and 11 relocation bytes. The PC writer below
produces the same 111-byte total. SERVICES reports a single allocated page. AREA
shows a reduction of 470 bytes, restored after UNLOAD. The page takes 256 and
the other 214 are the gap between the first service's page and the BDOS stub. [Chapter
25](25-loading-and-removing-services.md#the-resident-entry-and-its-pages)
explains that allocation. These sizes describe this card rather than a fixed
program ceiling.

Subtract `004Ch` from `006Ah`. The difference, `1Eh`, represents 30
characters sent through CONOUT between the two readings. The hook
counts output from CHARS itself and stays active across warm boots.

### The PC file writer

The PC makeSvc writer in `tools/lib/svc.mjs` assembles at `0100h` and `0200h`
with TAS to derive relocation, as for a CP/M PRL file.
It requires an indented
`ORG $0100` line without a trailing comment. Includes resolve relative to the
source with case-insensitive path components. Copying abi.inc to the current
directory is sufficient only with count.asm there too. Temporary copies under
`build/svc` retain this source-relative include base.

From the repository root, with count.asm there, this recipe writes 111
meaningful bytes. They match the first 111 bytes of the card TAS's 128-byte
record-padded service:

```sh
cp dist/abi.inc .
node --input-type=module -e '
import { writeFileSync } from "node:fs";
import { makeSvc } from "./tools/lib/svc.mjs";
const { file } = await makeSvc("count.asm", { work: "build/svc" });
writeFileSync("COUNT.SVC", file);
'
node tools/tecvol.mjs put svc.img B COUNT.SVC
```

## Beyond the loader's checks

File-layout validation cannot prove hook cleanup. The loader checks
dependencies, declared stack use and records. INIT and REMOVE must restore
external pointers and device state before released pages can be reused.

### The hook as INIT's last act

A late INIT failure can strand a previously installed hook. After an ordinary
failed return the loader scans all 17 BIOS jump targets. A target inside the
provisional pages forces it to retain them without records and clear their
flags, making the service nonremovable. The scan excludes other pointers such
as a service-12 display table. INIT must undo those itself.

Warm boot inside INIT bypasses both its return path and that scan. Although
`0006h` was lowered provisionally, warm boot restores the prior committed
ceiling and abandons installation without REMOVE. A leftover hook can then
point into overwritten memory. Install the hook only after all fallible setup
and return immediately afterwards.

An accepted function-47 call inside INIT follows this warm-boot abandonment
path. Its replacement line still depends on [Chapter
13](13-results-and-command-chains.md)'s flush rules. Rejection returns `FFh`
without warm boot so INIT must handle that result before continuing or
reporting failure.

### A failed INIT

Before returning carry set, INIT must reverse every external change, including
disabling any interrupt source it started. If you started the service at the prompt, the shell then prints
`Cannot run` and the file name. A fatal default-mode card-read error can
terminate it earlier.

FAIL tests rejection without any external setup to reverse. Save its complete
source as `fail.asm`:

```asm
; FAIL.SVC: a service whose INIT returns carry set, so the load fails.
%INCLUDE "ABI.INC"

	ORG	$0100
HDR:	DB	'D',SVCFMT,0,1	; magic, format, no dependencies, removable
	DW	0,0,0,0		; REMOVE, size, extra memory, relocation
	DB	0,0,0		; no stack bytes added
	DW	0		; INIT
	DB	"FAIL    "	; the name SERVICES would print

; Nothing was done, so there is nothing to undo. Returns carry set: not
; installed.
INIT:	SCF
	RET

; Never reached: a failed INIT runs no REMOVE. Returns carry clear.
REMOVE:	OR	A
	RET
```

SCF sets carry and RET returns failure. The loader calls REMOVE only after a
successful INIT. Its BIOS-target scan finds no pointer into FAIL's pages and
releases them.

The following run has a VDP and the Matrix switch on. A separate starter-card
copy holds fail.asm, Chapter 11's area.asm and matching abi.inc on B. AREA
needs no HWLIB. Startup has installed `VDP.SVC`:

```sh
cp dist/starter.img svc2.img
node tools/tecvol.mjs put svc2.img B dist/abi.inc --text
node tools/tecvol.mjs put svc2.img B area.asm --text
node tools/tecvol.mjs put svc2.img B fail.asm --text
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board vdp --card svc2.img B: 'TAS AREA' 'TAS FAIL FAIL.SVC' AREA SERVICES FAIL.SVC AREA. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>B:
B:STORE>TAS AREA
AREA.COM written

B:STORE>TAS FAIL FAIL.SVC
FAIL.SVC written

B:STORE>AREA
46080 bytes

B:STORE>SERVICES
VDP 3
B:STORE>FAIL.SVC
Cannot run
FAIL.SVC
B:STORE>AREA
46080 bytes

B:STORE>
```

The shell reports the rejection. The identical AREA results show that no pages
were kept. A service with real hardware or hooks must undo its own changes
before that failed return.

VDP.SVC and GLCD.SVC return carry set with `A = 2`, TN_ENODV, when their
display does not answer or the Matrix switch is off. From the startup file that
status passes quietly if cleanup releases the pages, leaving a success result
for a following `&`. Another driver for an optional device can use the same
convention. Retained pages, an invalid file and a rejected record always
produce a message. [Chapter 8](08-commands-at-startup.md) gives startup policy
and Chapter 13 explains conditional pieces.

### REMOVE and a hook on a hook

Hooks form a chain in installation order. A later CONOUT hook saves MYCO as
its previous target, then forwards output through MYCO to the ROM routine.
Removal proceeds from the newest, lowest service so the later REMOVE restores
MYCO before COUNT restores the original target. A nonremovable newest service
prevents removal of all older services.

UNLOAD invokes REMOVE from the CCP with no transient program running. The
loader also invokes it when successful INIT is followed by invalid records. An
accepted function 47 during UNLOAD abandons removal's return path and leaves
the service listed. Its new line still requires a successful flush. Rejection
returns to REMOVE. In either case REMOVE remains responsible for restoring
state before terminating or refusing removal.

### Restart vectors

COUNT claims no restart vector. A service can claim only `0038h`, RST 7,
through header flags bit 7. RST 1–6 belong to programs and the debugger, and
the loader refuses a file that sets flags bits 1–6. INIT writes the jump
itself. Before INIT the loader rejects an RST 7 claim when `0038h` already
begins with JP, including an old program's jump into ROM. It does not check
undeclared vector changes.

Cold and warm boot sweep `0008h–003Fh`, as does removal or failure cleanup
that frees pages. RST 1–6 always become seven zeros and RET. At `0038h` a JP
survives only above the TPA ceiling. Its remaining five slot bytes are
cleared. Otherwise `0038h` becomes EI, RETI and zeros. A resident handler
above the ceiling therefore survives program exits.

Before sweeping released pages the loader clears a claimed `0038h` even when
it points into ROM. An unclaimed jump there outside those pages may survive so
your cleanup must restore it. Cold and warm boot disable maskable interrupts. A
handler at `0038h` runs only after a program or service enables them with EI.

### The ROM's addresses

ROM access uses the fixed `C003h` table, the `TEC_SVC` entry and abi.inc names
because internal addresses can move. Format 4 dates from ABI 5, and ABI 6
moved the entry from `C008h` to `TEC_SVC`, so an ABI 5 ROM could load a
format-4 service whose calls it cannot answer. A service that calls the ROM
therefore checks major 6 at INIT, as a transient client does. Calls added in a
later minor version still need their results checked. GLCD needs GLYPH, added
at ABI 5.2.

makeSvc rejects source ROM literals from `$C000–$FFFF` and `0C000h–0FFFFh`
after excluding comments. Decimal, binary and other expressions can evade this
text check so it does not prove interface-only access. Pinned TAS has no
matching check. Separately the loader refuses nested load or removal while
INIT or REMOVE is active. Those routines cannot run ordinary CCP commands but
could attempt a direct internal call.

## Stacks

A hook adds stack use to its caller. Header bytes 12–14 declare the extra
bytes on BDOS, BIOS and CCP stacks respectively. MYCO pushes a two-byte word
and pops it before forwarding output. COUNT declares 2, 2 and 2 because CONOUT
can execute on all three stacks.

The loader sums installed declarations against limits of 8 BDOS bytes, 12 BIOS
bytes and 12 CCP bytes. VDP.SVC and GLCD.SVC each declare 6 on the CCP stack.
With both installed nothing remains and COUNT is rejected. With either one
alone there is room.

CHEAT changes COUNT's BDOS declaration to 9, which exceeds 8 even alone.
These host commands make it from COUNT's source and put it on the card:

```sh
sed 's/DB\t2,2,2\t/DB\t9,2,2\t/' count.asm > cheat.asm
node tools/tecvol.mjs put svc.img B cheat.asm --text
```

The capture includes the build and rejected load:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card svc.img B: 'TAS CHEAT CHEAT.SVC' CHEAT.SVC SERVICES. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS CHEAT CHEAT.SVC
CHEAT.SVC written

B:STORE>CHEAT.SVC
Cannot run
CHEAT.SVC
B:STORE>SERVICES
B:STORE>
```

No other service is installed, so CHEAT's declaration fails the limit on its
own.

Base declarations on calculated stack use. The loader sums declarations
without inspecting the code's stack behaviour and cannot validate a transient
client's private stack. Document the allowance each public routine requires.
Code already on the BDOS stack must not reenter the BDOS. MYCO therefore
cannot print through function 9 inside its output hook. The separate CHARS
client prints the result outside the hook.

Tecos can also call a hook while it writes queued blocks on its private worker
stack. That does not permit BDOS recursion. The hook must still return
normally.

## Publishing a record

CHARS needs a callable address even though COUNT's installation address
varies. COUNT publishes a named registry record for that purpose. The registry
head is in resident workspace and its linked records occupy 13 bytes each
inside service pages:

| Offset | Bytes | Contents |
| ---: | ---: | --- |
| 0 | 2 | The next record, 0 at the last |
| 2 | 8 | The record's name, padded with spaces |
| 10 | 1 | Its interface version |
| 11 | 2 | Its entry table's address |

INIT returns its first record in HL. Multiple records link through their first
words and end with zero. COUNT supplies REC alone. The loader links the final
record to the previous head and publishes the new first record. It validates
the ends of each record and its table address against service pages. Table
contents and routine targets remain the service's responsibility.

The limits are 255 records per service and 256 in the complete registry. FIND
visits at most 256 records. Rejected records cause REMOVE after successful
INIT. The typed load fails with a message but pages may remain. Carry set from REMOVE retains the service
without the proposed records. Successful cleanup still undergoes the
BIOS-target scan, which can retain nonremovable pages. REMOVE must work before
publication as well as after it.

A name and interface version identify a table's layout. COUNT version 1 places
a JP to GETCNT at offset zero, returning the count in HL. A compatible later
version can append entries. FIND accepts any version at or above the client's
minimum, so changing an existing entry's meaning would break clients that
still pass the version check.

A *client* is a program or service calling a published routine. FIND takes
`C = TN_FIND`, service 13, DE pointing to the eight-byte padded name and B
holding the minimum version. Carry clear returns the table in HL and registry
generation in A. CHARS uses HWLIB.ASM to print the count.
Before lookup CHKHW validates the signature and major version. A COM file may
be running on another system where `BF40h` is unrelated memory. After COUNT is
unloaded the captured CHARS run reports `no COUNT record`.

To check which services provide a routine, look up each record by name.
FINDS does that for the two display drivers and COUNT:

```asm
; FINDS: look up three records by name and print each table's address.
BDOS	EQU	$0005
%INCLUDE "ABI.INC"

	ORG	$0100
	CALL	CHKHW		; the numbers below hold only on ABI 6
	JP	NZ,NOTHW
	LD	HL,NAMES
	LD	B,3		; three names
NEXT:	PUSH	BC		; the count, across the calls
	PUSH	HL		; the name
	LD	B,8
SHOW:	LD	E,(HL)		; print the eight bytes
	LD	C,2
	PUSH	BC
	PUSH	HL
	CALL	BDOS
	POP	HL
	POP	BC
	INC	HL
	DJNZ	SHOW
	POP	DE		; DE = the name, HL = the next one
	PUSH	HL
	LD	B,1		; any version
	LD	C,TN_FIND
	CALL	TEC_SVC
	LD	DE,NONE
	JR	C,ABSENT	; carry: no such record
	LD	A,H		; the table's address, high byte first
	LD	DE,TABL
	CALL	LABHEX		; LABHEX and HEX keep HL
	LD	A,L
	CALL	HEX
	LD	DE,CRLF
ABSENT:	CALL	SAY
	POP	HL
	POP	BC
	DJNZ	NEXT
	RET

NAMES:	DB	"VDP     GLCD    COUNT   "
TABL:	DB	"table $"
NONE:	DB	"absent"	; and on into the line end
CRLF:	DB	13,10,"$"
%INCLUDE "HWLIB.ASM"
```

Save FINDS as `finds.asm` and copy it to B with the same `--text` operation:

```sh
node tools/tecvol.mjs put svc.img B finds.asm --text
```

This run has a VDP. Startup installed its driver, which leaves room for COUNT:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card svc.img --board vdp B: 'TAS COUNT COUNT.SVC' 'TAS FINDS' FINDS COUNT.SVC FINDS SERVICES. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>B:
B:STORE>TAS COUNT COUNT.SVC
COUNT.SVC written

B:STORE>TAS FINDS
FINDS.COM written

B:STORE>FINDS
VDP     table B519
GLCD    absent
COUNT   absent

B:STORE>COUNT.SVC

B:STORE>FINDS
VDP     table B519
GLCD    absent
COUNT   table B45F

B:STORE>SERVICES
COUNT 1
VDP 3
B:STORE>
```

VDP stays at `B519` in both lists. After installation, COUNT has a
table at `B45F`. These are table addresses for this run. Look them up
each time because they depend on which services are installed. The VDP record leads to the graphics routines that
[Appendix B](appendix-b-rom-services.md) lists, which require Chapter 12's
claim.

FIND selects the first matching name with a sufficient version. A newer
qualifying record hides the older one until removal. A newer version below the
client's minimum does not hide an older qualifying record.

## Depending on another service

A client can use a table pointer only while the provider remains resident. The
following lifetime rules distinguish transient clients from services:

- A program may keep it until it exits. UNLOAD runs from the CCP after the
  program has ended.
- A service that needs another names the record as a dependency and may keep the
  pointer. The dependency must be installed first so it sits above the dependent
  in memory. UNLOAD removes the lowest service first, so the service that uses
  the table goes before the one that supplies it.
- A service that finds a later-installed provider cannot assume that its pointer
  survives removal. Find the record for each use or validate a cached pointer
  against the registry generation within its wrap limit.

Successful removal increments the byte generation returned by FIND. A
different value proves removal occurred and invalidates a cached pointer. An
equal generation is reliable only within the wrap limit because the byte
repeats after 256 removals. Installation does not increment it. A cache that
must follow the newest provider needs a new lookup after additions too.

A declared dependency stores a minimum version followed by an eight-byte
padded name, nine bytes in all. TAS takes complete entries under a trailing
DEPS label, counts them and writes them after the image. makeSvc instead takes
its `deps` option. Appendix H specifies both forms. NEEDS.SVC declares COUNT
and binds its table once in INIT:

```asm
; NEEDS.SVC: a service that names COUNT's record as a dependency and binds to
; it once, at INIT. Its own entry would use TABLE.
%INCLUDE "ABI.INC"

	ORG	$0100
HDR:	DB	'D',SVCFMT,0,1	; the tool writes the dependency count
	DW	0,0,0,0		; REMOVE, size, extra memory, relocation
	DB	0,0,0		; no stack bytes added
	DW	0		; INIT
	DB	"NEEDS   "

; Find COUNT's table and keep it. Returns HL = 0, no record, carry clear.
; Changes AF, BC and DE.
INIT:	LD	DE,NAME		; the same name and version as the dependency
	LD	B,1
	LD	C,TN_FIND	; the registry's find
	CALL	TEC_SVC
	RET	C		; the loader has checked this already
	LD	(TABLE),HL	; safe to keep: COUNT can't leave first
	LD	HL,0		; no record of its own
	OR	A
	RET

; Nothing to undo. Returns carry clear.
REMOVE:	OR	A		; carry clear: removal goes ahead
	RET

NAME:	DB	"COUNT   "	; the record to find
TABLE:	DW	0		; the table, once found
DEPS:	DB	1,"COUNT   "	; the least version, then the record's name
```

These host commands put NEEDS's source on the card beside COUNT's:

```sh
node tools/tecvol.mjs put svc.img B needs.asm --text
```

Dependencies are checked before relocation or INIT. NEEDS uses the same name
and version for its declaration and FIND call so the record is already
available at entry. Without COUNT the loader rejects it before INIT. The run
shows that failure followed by valid installation and removal order:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card svc.img B: 'TAS COUNT COUNT.SVC' 'TAS NEEDS NEEDS.SVC' NEEDS.SVC COUNT.SVC NEEDS.SVC SERVICES UNLOAD UNLOAD SERVICES. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS COUNT COUNT.SVC
COUNT.SVC written

B:STORE>TAS NEEDS NEEDS.SVC
NEEDS.SVC written

B:STORE>NEEDS.SVC
Cannot run
NEEDS.SVC
B:STORE>COUNT.SVC

B:STORE>NEEDS.SVC

B:STORE>SERVICES
NEEDS 1
COUNT 1
B:STORE>UNLOAD

B:STORE>UNLOAD

B:STORE>SERVICES
B:STORE>
```

UNLOAD removes the lowest service, NEEDS, before COUNT. COUNT's pages cannot
be freed first so NEEDS may retain its table pointer for its own resident
lifetime.
