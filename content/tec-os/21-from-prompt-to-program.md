---
title: From prompt to program
parent: Tecos
nav_order: 21
nav_group: "Inside Tecos"
---

# 21. From prompt to program

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

At `B:STORE>` you can run TAS from SYSTEM and return to B: when it
finishes. Two programs share that work. `SHELL.COM` reads command lines and runs built-in
commands. The console command processor in ROM, or CCP, loads the shell and every
other program. Program execution begins at `0100h` after page zero is ready.
[Appendix J](appendix-j-command-reference.md) gives the exact grammar.

## The shell and the ROM

The shell is an ordinary transient program. It occupies the program area while
you type a command, and the program you start replaces it. No part of it stays
resident. Whenever a program ends, the ROM loads `SHELL.COM` again from the SYSTEM
volume. The new copy reads `BE4Ch–BEFFh` in the workspace to find the result
of the previous operation and the next command to run. [Chapter 22](22-chains-across-warm-boot.md)
follows that exchange.

The shell handles these words itself: CD, CLS, CON, COPY, DEL, DIR, ECHO, EXIT,
MOVE, PAUSE, SERVICES, TYPE, UNLOAD and WELCOME. It also runs `.CMD` scripts. A
line such as `B:` selects a drive. Anything else goes to the ROM as a program
name.

The ROM keeps a smaller prompt for recovery. It accepts a drive or a program
name, with `!` between them, and has no built-in commands. It appears when a
keypad key is held through reset, when EXIT ends the shell or when the shell
cannot be loaded.

## Entry from boot

The drive must survive the program's exit. Page-zero byte `0004h` holds it in
bits 0–3. Bits 4–7 are CP/M's user number, which the CCP keeps zero. Cold boot
writes zero for A. Warm boot preserves the byte and passes it to `CCPENT` in `C`.

`CCPENT` establishes its stack then validates the saved drive. A drive past C or
with no mounted volume falls back to A. Repeating an invalid selection would
otherwise cause `Select` and another warm boot. `BOOTDRV` holds the chosen drive
during disk reset.

The CCP restores disk state before anything else runs. Function 13 runs with
`WRFLAG` set to retain unchanged allocation vectors. Function 14 then reselects a
saved drive other than A. If either fails, the CCP waits at `Disk reset failed`
and `Enter retries` instead of loading a program. [Chapter
20](20-a-file-through-the-bdos.md) explains vector reuse.

`CCPRDY` checks the newest service for a request to unload it when
the program ends, then continues at `STARTED`.

## Loading the shell

`MAINLOOP` resets the stack, starts a new page for the pager and stores the
current drive at `0004h`. Bit 0 of `STPOS` says whether the shell is selected.
Cold boot sets it, and EXIT clears it.

With the shell selected, `shLoad` loads `SHELL.COM` from SYSTEM and enters it with
an empty tail. `SHCNT` counts loads in a row that neither take a line nor run a
command. After three the ROM stops, so a damaged shell cannot restart for ever.
It then prints `Cannot run SHELL.COM` and tries `CMDR.COM`, Commander, from the
same volume. If that also fails it prints `Repair SYSTEM from B` and the drive's
name, and leaves its own prompt.

The recovery prompt prints the drive, its volume label and `>`, giving
`A:WORK>`. It reads a line with function 10 and offers the command history. Text
is folded to upper case and cut at each `!`.

## The parsed command

A drive selection is handled before any file lookup. The shell recognises a
letter A to P followed by a colon and only spaces after it. It selects the drive
with function 14, stores it at `0004h` and exits, so warm boot logs the drive in.
Naming a drive with no volume gives `No such drive`.

The shell looks for the piece's first word in its own table. When it has no match
it leaves the piece's address in `SHRUN`, sets the run bit in `CHPOS` and warm
boots. `STARTED` finds that bit and calls `runPiece`.

`runPiece` starts an output line and saves the word's beginning in `CMDSTRT`.
`CMDPARSE` fills `CMDFCB` and leaves its delimiter in `ARGSTRT`. The parser starts with a 36-byte FCB. It sets the drive byte to zero,
fills the eleven name and type positions with spaces and clears the
remaining 24 bytes.

An initial letter and colon set the drive byte to 1 through 16 for A to P. The
parser fills up to eight name bytes and three type bytes after a dot. Zero, space,
equals and dot end a field. A star fills the remaining positions with question
marks. `VALIDCHR` checks the reserved characters. An overlong field is refused.
Appendix J gives the complete exclusion list and accepted command forms.

`UNAMBIG` rejects a blank name or any question mark in the eleven positions. The
type then chooses a loader:

| Type | Action |
| --- | --- |
| None | Try `.COM`, then `.SVC`, then `.MN3`. The shell then tries `.CMD` |
| `COM` | Load at `0100h` and run |
| `SVC` | Install the service, or enter one already resident |
| `MN3` | Load a MON-3 program at `4000h` under the resident MON3 service |
| Any other | Refuse |

The shell opens an explicit `.CMD` name before asking the ROM. A file that is
found but cannot load stops the search, so a damaged `.COM` never falls through to
another type. A name with a drive or a type is always a file, so `C:DIR` looks for
a program called DIR.

A refusal is recorded in `CHPOS` with the reason: no file of that name, a file
that cannot run, or a missing MON3 service. The ROM also sets the return code to
`FF00h`. The next copy of the shell reports it. A missing name gives `NAME not found` and an
unusable file gives `Cannot run` with its name. At the recovery prompt the ROM
prints `NAME?` itself.

## Program lookup and capacity

A plain program name can reach tools on SYSTEM. The CCP first opens the file on
the named or current drive. Only when that file is absent, no drive was named and
the current drive is not SYSTEM does it try SYSTEM. `openCmd` changes the FCB's
drive byte for that second attempt. The file needs no system attribute.

An explicit drive suppresses the second attempt. In this starter-card capture,
plain TAS finds SYSTEM's tool and prints its usage line. `B:TAS` searches B alone:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs B: TAS B:TAS. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS
usage: TAS INPUT.ASM [OUTPUT.TYP]

B:STORE>B:TAS
B:TAS not found

B:STORE>
```

Service lookup follows the same rule.

After open, loading proceeds through ordinary record reads. `LOADCOM` starts at
`0100h`. Before every function 20 call, `READSRC` sets DMA with function 26.
Success advances the destination 128 bytes. EOF or the page in `0007h` ends the
loop. That byte is the high byte of the entry word at `0006h`.

An exact fit must be distinguished from an oversized file without writing into
resident memory. At the ceiling, `LOADLIM` reads a further record into workspace
`LOADBUF`. If the read reaches EOF, the file fits. If it returns another record
or an error, the loader rejects the file.
`LOADOK` stores the rounded end in `LOADTOP` then closes.

In default BDOS error mode, a failed card read instead prints `Bad Sector` and
warm-boots before the loader can return.

Resident services reduce this load ceiling. Without installed services, the
starter's entry at `B8D6h` gives ceiling `B800h`: 46,848 bytes from `0100h`, 214
below the TPA byte limit. The shell takes nothing from it. Each installed service
moves the entry word and load ceiling to its first page.

Save the ARGS listing below as `build/args.asm`. These commands use
TAS on the PC to assemble it, as for HELLO in Chapter 27. They also
put two test programs on B:. Both start with `RET` followed by zeros.
FITS fills all 46,848 bytes. BIG has one extra byte, so it needs one
more 128-byte record.

```sh
node -e 'const b = n => { const x = Buffer.alloc(n); x[0] = 0xC9; return x; };
require("fs").writeFileSync("build/fits.com", b(46848));
require("fs").writeFileSync("build/big.com", b(46849));'
node --input-type=module -e '
import { writeFileSync } from "node:fs";
import { assembleProgram } from "./tools/lib/assemble.mjs";
const [src, out] = process.argv.slice(1);
writeFileSync(out, (await assembleProgram(src)).bytes);
' build/args.asm build/args.com
cp dist/starter.img build/ccp.img
node tools/tecvol.mjs put build/ccp.img B build/args.com
node tools/tecvol.mjs put build/ccp.img B build/fits.com
node tools/tecvol.mjs put build/ccp.img B build/big.com
```

FITS returned to the prompt and BIG was refused:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card build/ccp.img B: FITS BIG. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>FITS

B:STORE>BIG
Cannot run
BIG
B:STORE>
```

## Page zero before entry

The loaded program receives both parsed names and the original argument tail.
`PREPPAGE` fills argument FCBs at `005Ch` and `006Ch`, ignoring parse errors. It
copies the tail to `0081h`, places its length at `0080h` and appends zero. Function
26 resets DMA to `0080h`. The initial space belongs to the tail. Spaces before a
separator have already been removed and letters are already upper case.

These default buffers overlap. The FCBs begin sixteen bytes apart, so parsing the
second overwrites the first's last twenty bytes. Tail storage at `0080h` also
occupies the second FCB's final sixteen bytes. Drive and eleven name and type
bytes remain intact in both. [Chapter 10](10-read-and-write-a-file.md) explains the
complete FCB and DMA contracts.

ARGS prints those drive and name fields, then the tail between brackets. This
complete listing is the `build/args.asm` used in the capacity-card recipe above:

```asm
; ARGS: prints the two FCBs and the command tail that the CCP leaves in
; page zero: each FCB's drive byte as a digit and its eleven name bytes,
; then the tail between brackets.
BDOS    EQU     $0005

        ORG     $0100
        LD      HL,$005C        ; the first FCB
        CALL    SHOWFCB
        LD      HL,$006C        ; the second
        CALL    SHOWFCB
        LD      A,'['
        CALL    PUT
        LD      HL,$0080        ; the tail's length, then its characters
        LD      B,(HL)
TAIL:   LD      A,B
        OR      A
        JR      Z,TEND
        INC     HL
        LD      A,(HL)
        CALL    PUT
        DEC     B
        JR      TAIL
TEND:   LD      A,']'
        JP      PUT

SHOWFCB:LD      A,(HL)          ; the drive: 0 for the current one
        ADD     A,'0'
        CALL    PUT
        LD      A,' '
        CALL    PUT
        LD      B,11            ; the name and type, as stored
NAME:   INC     HL
        LD      A,(HL)
        CALL    PUT
        DJNZ    NAME
        LD      A,13
        CALL    PUT
        LD      A,10

; Print A by function 2, keeping B and HL.
PUT:    PUSH    HL
        PUSH    BC
        LD      E,A
        LD      C,2
        CALL    BDOS
        POP     BC
        POP     HL
        RET
```

The output routine preserves the registers needed to traverse those buffers.
`PUT` saves BC and HL around function 2. `SHOWFCB` prints eleven name and type
bytes and `TAIL` follows the length at `0080h`:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card build/ccp.img B: 'args one.txt a:*.c' 'ARGS X Y ! ARGS'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>args one.txt a:*.c
0 ONE     TXT
1 ????????C
[ ONE.TXT A:*.C]
B:STORE>ARGS X Y ! ARGS
0 X
0 Y
[ X Y]
B:STORE>ARGS
0
0
[]
B:STORE>
```

Drive zero in the first FCB selects the current drive. The second uses 1 for A.
`*.C` expands its name field to eight question marks. The shell removes the space
before `!` from the `ARGS X Y` piece. With no arguments, both names are blank and
the tail has zero length.

## The jump and return

Before entry, the CCP records the load drive at `0050h` from `CMDFCB`. Zero means a
plain name found on the current drive. Explicit `B:ARGS` gives 2. A plain name
found on the starter's SYSTEM gives 3 because the second attempt set the drive
byte.

The initial stack supplies the return route. `CMDRUN` sets SP to `CSTKTOP`, pushes
`0000h` and jumps to `0100h`. The 56-byte CCP stack leaves 54 bytes below that
return word, with a guard below. CP/M 2.2's eight levels provide sixteen bytes.
[Chapter 15](15-state-and-memory.md) gives measured use.

Programs start with HL = `0100h` and A = `FFh` for a startup line or zero
otherwise. These are implementation values. CP/M 2.2 guarantees no entry register.
A resident service can intercept program launches through the launch
vector described in [Appendix B](appendix-b-rom-services.md).

A top-level RET uses the pushed address to reach warm boot at `0000h`. A jump there
or function 0 has the same destination. Warm boot writes the cache, then the CCP
loads the shell again. If a write fails the rest of the command line is dropped.

## Built-in commands

Built-ins use the same BDOS calls as any program. They live in `SHELL.COM`'s source
files, under `programs` in the Tecos repository:

| Commands | File |
| --- | --- |
| ECHO, EXIT, PAUSE, WELCOME, line reading and splitting | `shellrun.asm` |
| Scripts | `shellscr.asm` |
| CD | `shellvol.asm` |
| CON, UNLOAD | `shellcon.asm` |
| SERVICES, TYPE and file-name parsing | `shellcmd.asm` |
| COPY, MOVE, DEL | `shellops.asm` |
| DIR | `shelldir.asm`, with its table in `shelltab.asm` and `/W` in `shelldw.asm` |

DIR reads the directory twice. The first pass builds a table of names and sizes in
the program area. A file with several extents then appears once with its full size.
DEL, COPY and MOVE take their list from the same table before changing anything, so
no directory search is open while files change. CP/M requires that.

COPY and MOVE write to a temporary name and rename the finished file. An existing
target is renamed first and removed last, so a failure leaves one complete file.
DEL and a replacement ask before they start. [Appendix
J](appendix-j-command-reference.md) gives the questions and their keys.

TYPE and DIR print through the ROM's pager, service 19. On serial it stops at
`[more]` after 23 rows. On a display it uses every row and marks the wait in the
bottom-right cell. `^C` there stops the listing and drops the rest of the line. Esc
or Q stops only the listing. Any other key continues.

CON writes the console field of IOBYTE and reports the display the BIOS then
selected. `CON VDP` and `CON GLCD` load the driver from SYSTEM if it is absent. A
width after VDP goes to the driver's own width routine, found through its registry
record. This capture shows accepted and refused forms:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board vdp 'CON VDP 40' 'CON VDP80' 'CON VDP 50' 'CON TTY 80' 'CON CRT: 32'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>CON VDP 40
CON: VDP
A:WORK>CON VDP80
CON display [width]

A:WORK>CON VDP 50
CON display [width]

A:WORK>CON TTY 80
CON display [width]

A:WORK>CON CRT: 32
CON: VDP
A:WORK>
```

In the three rejected commands, `VDP80` lacks a space, 50 is not a
supported width and TTY takes no width. `CRT:` is another name for the
VDP, so the last command selects 32 columns.

UNLOAD removes the newest service through the ROM. A service that refuses gives
`Cannot unload`. SERVICES walks upwards from the lowest resident page and prints
each name and page count. [Chapter 25](25-loading-and-removing-services.md) explains
the registry checks.

## Code and working storage

The CCP uses the same CP/M interface as programs. Its code stays in ROM:

| File | Work |
| --- | --- |
| `ccp.asm` | Boot entry, shell loading, recovery prompt and file lookup |
| `ccpload.asm` | Reading a program into the TPA with its size check |
| `ccpdir.asm` | The volume labels shown in the prompt |
| `ccpcmd.asm` | File-name parsing and page-zero preparation |
| `ccpterm.asm` | The pager |

On starter 135's ROM these occupy `DA56h–E007h`, 1,458 bytes, immediately below the
BDOS.

Their RAM state spans `BC4Bh–BDBDh`. `CMDFCB` comes first, then the drives' labels
for the prompt and the command history. `CPMINIT` clears from `CCPCLR` at `BCF3h`
through the BDOS state. The command line, the open script and the shell's position
lie above that span and survive. [Appendix C](appendix-c-memory-map.md) gives the
locations for lookup.
