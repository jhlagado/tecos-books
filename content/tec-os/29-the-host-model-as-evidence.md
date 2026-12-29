---
title: The host model as evidence
parent: Tecos
nav_order: 29
nav_group: "Inside Tecos"
---

# 29. The host model as evidence

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A capture of `HELLO.COM written` shows what TAS printed. To check
that the program reached the card, read it back from the card image.
To check where the message appeared, inspect the display or the serial
output. The host model records these separately. A physical board
needs its own test.

## A shared machine

Tests, the web page and capture tool share `host/machine.mjs`, so many
workflows exercise the same machine wrapper. It imports the Debug80
TEC-1G runtime and byte-string helper without Node dependencies. The test
wrapper supplies Node file access while the browser supplies storage and
controls.

The caller supplies a ROM and its matching symbol map. `symbolsFromD8`
converts names to uppercase address entries used for input-loop detection
and memory watches. Those observations follow labels rather than fixed
ROM offsets. They still require the map for that ROM. Successful symbol
lookup cannot validate an unrelated map.
[Chapter 27](27-build-the-rom-and-media.md) explains paired artifact
preparation.

Record the options you pass to the machine constructor. The transcript
alone won’t identify all the hardware you selected.

| Option | Meaning |
| --- | --- |
| `sdImage` | A mutable array of card bytes or no card |
| `highCapacity` | Block addressing when true, standard-card byte addressing when false |
| `tms`, `matrix` | A VDP and an enabled matrix keyboard |
| `glcd` | False makes graphics-LCD reads return FFh, as an absent controller whose busy flag never clears |
| `rtc`, `clock` | Presence of the DS1302 and an optional starting time |
| `ramFill` | The initial RAM byte |
| `windowRam` | False makes reads at 8000h–BFFFh float high and discards writes there |
| `ram96`, `mains`, `expands` | Optional documented MAIN/EXPAND decoding with one or two regions of each kind |
| `onSdWrite` | A callback for card writes |

The runtime implements CPU, latch decoding, overlay, expansion banks,
keypad, serial timing, LCDs and VDP. Machine selects RAM at `0000h–BFFFh`,
ROM at `C000h–FFFFh` and entry zero, then loads the 16 KiB ROM. Optional
`ram96` uses a separate MAIN/EXPAND mapping. A result must identify its
mapping to make that assumption reproducible.

To inspect the digits and LEDs, read the display state before the next
timed update clears it. The runtime
normally clears queued LED and digit scans during timed updates. Machine
sets `updateMs` to Infinity and callers read display state directly.
Other model-versus-board timing differences
remain.

## Card bytes and time

Card persistence is observable through the supplied byte array. Machine
attaches `SdSpi` at `FDh` instead of the runtime's automatic SD device.
Successful writes alter that array. `swapCard` replaces the device with
another image or an empty socket but leaves ROM driver state and cached
blocks intact. [Chapter 6](06-cards-on-the-pc.md) explains
reset after PC-side card changes.

Tecos's SD range tests assert separate limits.
In byte-addressed mode the ROM rejects volumes beyond its last addressable
block, `7FFFFFh`. Access beyond the model image returns the card's parameter
error in R1 and the ROM reports SD error 5 without transferring data.
High-capacity mode uses block numbers directly. These tests do not measure a
real card's capacity.
[Chapter 18](18-card-blocks-and-volumes.md) follows the ROM checks.

Clock-dependent tests need a separate time assumption. Machine attaches
DS1302 at `FCh` with automatic RTC attachment disabled. Without `clock`,
it uses host time. A supplied date instead advances through emulated
cycles at 4 MHz. Writes establish a new cycle-based starting value too.
Pausing or slowing host execution therefore does not advance a supplied
clock merely through elapsed wall time.

The ordinary test starts at 1 January 2026, 12:00. Capture starts at
1 November 2026, 12:00. Reproduction must preserve the selected clock.
T-states count Z80 cycles: at 4 MHz each is a quarter microsecond and
four million make an emulated second. Host wall duration measures
something different.

## Console bytes, serial bytes and screens

Console and serial records observe different points in output. `step`
samples register C on entry to ROM BCONOUT, executes an instruction and
adds its cycles. Those samples form `output`. Emulated serial-line
decoding forms `serial`. Hooks before BCONOUT and drawing that bypasses
it are outside the console-byte record.

The distinction is visible on a board with a GLCD and no VDP. The matrix
keyboard is on, so the ROM starts on the character LCD. `GLCD.SVC` in the startup
file then moves the console to the graphics display. Console bytes include
output for both. The greeting clears the screen, so this transcript starts
there:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board glcd CON. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
45824 bytes free
A:WORK>CON
CON: GLCD
A:WORK>
```

The empty capture below is intentional. Neither display uses the serial
port, so `--serial` records no bytes.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board glcd --serial CON. Complete serial transcript. -->
```text
```

With `--screen`, the same run gives these rows of text on the GLCD.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board glcd --screen CON. Full screen; trailing empty rows omitted. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
45824 bytes free
A:WORK>CON
CON: GLCD
A:WORK>
```

A decoded VDP screen is a character observation. `screen` reads the
name table using the display registers' layout for 80, 40 or 32 columns.
Masking bit 7 presents reversed cells as plain characters. `cell` returns
the raw name-table byte. Neither establishes glyph pixels or reverse-video
appearance by itself. `lcdScreen` reads the character LCD's four rows and
`lcdCursor` the position and form of its cursor.

GLCD text decoding has a different dependency. `glcdScreen` compares
six-by-eight pixel cells with supplied `Machine.font`, accepting inverted
patterns and returning `?` for unknown cells. Test and capture callers
use the repository font parser. Matching decoded
strings alone cannot qualify another font, display default or editor
layout.

## Write watches

Memory watches expose attempted operations that real RAM does not report.
Machine records `rom-write` for CPU writes to `C000h–FFFFh` and
`overlay-write` below `0800h` while overlay is active. `violations` stores
address and program counter before the memory hook processes the write.
Such a report establishes an attempted
write, not a changed ROM byte.

Ordinary tests assert no violations and the
diagnostic test makes the same assertion. It covers only the paths a test
actually runs.

A second watch covers EXPAND 1 after cold boot's clear. Writes to
`8000h–BCFFh` are permitted for the cache's recognised writers. Writes to
the free pages `BD00h–BFFFh` are reported. The model locates
the clear's end from MEMINIT's first LDIR. Symbols identify permitted
writers: SD block loops, cold-boot cache initialisation and MVCOPY called
from the cache.

Unexpected EXPAND writes accumulate in per-machine `expand1Writes`.
The first sixteen also enter process-wide `EXPAND1_WRITES`. The Node
wrapper asserts the shared list empty after each file and optional
`TEST_TRACE` connects entries with test names.
Only callers using that wrapper receive its after-file assertion.

A deliberate `BF80h` write under EXPAND 1 tests the watch itself.
A test checks the report then removes its intentional
shared-list entry. The underlying write still happens: the watch adds
observation rather than protection. Setup
through `Machine.write` or force-write helpers bypasses this CPU watch.

## Commands and stopping conditions

Execution control also limits what a capture demonstrates. `runUntil`
stops on a predicate or fails at its cycle limit, including an early CPU
halt. `expect` checks output only after it grows then permits bounded
settling for the final display character.
A matched output pattern is a stopping condition. Other required state
changes still need their own observation.

Prompt recognition combines state with text. `waitingForInput` locates
named polling ranges and `ready` also checks startup completion and line input
by the CCP or `SHELL.COM`. Capture uses that state plus a prompt suffix,
treating full screens and retry prompts separately. Prompt-like program output can confuse a
suffix-only wait. Persisted results or specific state must distinguish
completion from similar-looking output.

`type` sends serial characters only when the ROM is waiting, completing
reception before sending the next. With a video console it uses matrix keys,
holding a key and its modifier until the keyboard scan consumes it, then
releasing it. `enqueueInput` and `pumpInput` provide a nonblocking queue for
the page and capture tool. Unsupported queued matrix characters can fall
back to serial.
This pacing differs from a physical terminal sending characters as typed.

Capture accepts command lines, control-key notation and `@key`, `@press`,
`@start`, `@run`, `@reset`, `@fn` and `@arrow`. Source defines each wait and cycle bound.
It prints the starting card's SHA-256 to stderr, identifying input bytes
rather than the card after execution. A reproducible
sequence also needs ROM, matching symbols, runtime and application inputs.

Reset and RAM export preserve different state. `reset` restarts CPU
and latches while retaining RAM and card. `ramImage` copies mapped
`0000h–BFFFh` plus a selected EXPAND 1 window into 64 KiB. `loadRam`
restores that layout. Neither captures all optional MAIN regions, device
registers, CPU registers or pending input.

## A complete pagination fixture

To check where `TYPE` pauses, use a file with two lines wider than
the screen. You’ll need the host tools and starter image from Chapter 6.

```sh
printf 'The graphics LCD has 8 rows of 21 characters.\nA line wider than that goes on in the next row.\nThree\nFour\nFive\nSix\nSeven\nEight\nNine\nTen\n' > lines.txt
cp dist/starter.img long.img
node tools/tecvol.mjs put long.img A lines.txt --text
```

GLCD has eight rows of 21 characters. A listing uses all eight and then
waits with a block in the last cell:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT'. Full screen; trailing empty rows omitted. -->
```text
The graphics LCD has
8 rows of 21 characte
rs.
A line wider than tha
t goes on in the next
 row.
Three
Four
```

Each of the first two file lines wraps across three rows. Counting starts at
the listing's first row, so the command has scrolled away before the pause.
Press `x` to continue. The next page should start with `Five`.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT' '@key x'. Full screen; trailing empty rows omitted. -->
```text
Five
Six
Seven
Eight
Nine
Ten

A:WORK>
```

At the pause, Ctrl-C, Esc or case-insensitive Q stops output. Ctrl-C
also cancels later command pieces. Esc and Q preserve them, following
Chapter 13. Run `type lines.txt` again and press `q` at the first pause.
This time the prompt follows `Four`.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT' '@key q'. Full screen; trailing empty rows omitted. -->
```text
8 rows of 21 characte
rs.
A line wider than tha
t goes on in the next
 row.
Three
Four
A:WORK>
```

The ROM's pager defines the dimensions and stop paths. A serial console shows
`[more]` at each pause instead of the block.

## Fixtures, assertions and pinned inputs

The package command runs every top-level `test/*.test.mjs` file with Node, three
at a time. A test file describes checks that still require an actual run.

`romFor` reads `build/tecos/tecos.rom` and its D8 map. `boot` prepares the
card for the requested display and waits for the first prompt with the fixed
test clock. `withDisplay` adds the display driver and a STARTUP.CMD line for it
and keeps a STARTUP.CMD that already names one.

Program fixtures also depend on their assembly inputs. `program` runs
TAS through `assembleProgram` for `test/programs/NAME.asm`, where `NAME` is
a placeholder for the requested program name, and caches
bytes and symbols in `build/test-programs`. The key includes origin,
the first sixteen hash digits of TAS.COM and a recursive source/include
digest. Editing an included file produces a different key. It omits other assembler
and runtime dependencies, so the key is not a complete artifact identity.
`service` uses makeSvc,
whose writer Chapter 14 explains.

Fixture population can bypass runtime protections. `standardCard`
creates empty SYSTEM on A and WORK on B, optionally adding volumes.
It is distinct from populated starter. `volume` deliberately supplies
`readOnly: false` to CpmVolume for setup.
The same library serves tecvol and the page. Ordinary reads reject block
references above DSM and writes/erase enforce attributes unless forced.
Privileged
setup therefore cannot establish a protected operation through the ROM.

The TAS that assembles the ROM is the only external input. `test/inputs.json`
records its repository, full commit, path, byte count and SHA-256. Selection
uses an explicit environment override, then `.inputs/`, then a sibling path. A
selected file remains authoritative even if broken or stale. `npm run inputs`
prepares the missing file as described in Chapter 27. A hash mismatch is a
failure and not a reason to try another candidate.

The Tecos repository tests run outside the browser. The public [Workbench](https://workbench.tec-os.org/) has its
own browser tests in its own repository.

## The browser as another caller

The browser is another caller of the shared implementation. After ROM
and media preparation, `npm run web` builds `web/dist` using esbuild.
It bundles Machine and container/file libraries into app.js and aliases
fs to a stub. After clearing old output, it copies the page, style, ROM,
symbols, recipe and distribution files. The page builds its card from the same
recipe as `starter.img`.

Each animation frame targets 4 MHz for the elapsed wall time, capped at 100 ms.
Every 1,024 instructions it checks a 30 ms execution budget and can stop the
frame early. Rendering reads the runtime's display state and shows the VDP
screen, digits, LEDs, LCD, GLCD, latch, window bank and Caps state. A
once-per-second display reports achieved MHz, not an unconditional 4 MHz
execution rate. The page supplies no fixed clock so
its DS1302 follows host time.

Focused video displays route ordinary keys to the matrix queue. The serial
terminal routes them to serial. Unsupported multi-character sequences can use
serial even from a video focus. The page's serial display strips escape
sequences and handles backspace. Its text presents the serial bytes through
those rules rather than implementing a complete terminal.

Saving in the browser takes two steps. First Tecos writes to the
card image in memory. The browser marks that image as changed. Every
two seconds it tries to save the changed image in IndexedDB, in the
`tecos` database under the key `current` in the `cards` store. Failure
retains dirty state and displays an unsaved notice. Even a successfully
stored image excludes bytes still held in the ROM cache.

Power-on prepares a staged copy of STARTUP.CMD for the selected display and
width, publishing the change only after successful preparation. A VDP gets a
`CON VDP` line with its width and a GLCD gets `CON GLCD`. The LCD needs no line.
[Appendix I](appendix-i-web-page.md) gives the rules. This describes the
source and does not establish a browser run.

Import stages every selected file on a card copy. It waits for an older
save, attempts persistence then copies staged bytes into the running
image before reset. Normally failed saving prevents publication. If
storage loading previously disabled saving, import can remain in memory
only. Appendix I explains that recovery state and its notices.
Reset clears
ROM cache and rebuilds free space. Before import, finish the guest's normal Save and close workflow and resolve
pending writes. After `Write pending`, Ctrl-C and the prompt alone do not
prove completion. Await `Cache clear` before the reset. Import does not
perform that guest flush itself. Queue clearance does not repair rejected
metadata, and browser storage remains a separate boundary.

## From a model result to a board observation

The book's transcripts and T-state figures are model evidence. README
also records model-only execution. A source assertion
states a condition to test. A passing run establishes it for the actual
ROM, runtime, inputs and exercised paths. Similar source at another pin
cannot transfer that result to a new artifact or physical board.

The runtime sends overlay writes to underlying RAM and permits latch readback.
The board documentation instead selects ROM under the overlay and describes the
latch as write-only. The
ordinary decode uses latch bits 3–6. The `ram96` mapping is a separate
configuration that follows the board documentation. Tecos avoids overlay writes
and latch reads, so the paths it uses hold on both.

Physical observations require the separate route in
[Chapter 28](28-diagnose-the-machine.md). MON-3 loads the board diagnostic
and each log line records that board's response. Its model-test source checks
diagnostic logic rather than board behaviour. A board log supports
its particular observation, leaving other timings, devices and application
workflows to be checked separately.

![Model and physical-board results require separate runs. Each result applies to its recorded setup and the paths actually exercised.](/images/tec-os/evidence-scopes.svg)
