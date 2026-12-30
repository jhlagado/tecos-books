---
title: The host model as evidence
parent: Tecos
nav_order: 29
nav_group: "Operating system internals"
---

# 29. The host model as evidence

Use the emulator to find out where a program pauses, which display
receives its output and what it writes to memory. Start with the
[TYPE exercise](#a-complete-pagination-fixture) to see how two long
lines fill most of a graphics LCD. Then compare the screen with the
serial output from the same command.

## A shared machine

The command-line emulator and the local web page both use
`host/machine.mjs` to run the Debug80 TEC-1G model. On the PC you
can read and write image files directly. The web page uses browser
storage.

Use the ROM and its symbol map from the same [build](build-the-rom-and-media.md).
The model uses addresses from the map to recognise input loops and
watch memory writes. A different build can have all the same labels
at different addresses.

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
blocks intact. [Chapter 6](cards-on-the-pc.md) explains
reset after PC-side card changes.

In byte-addressed mode the ROM rejects volumes beyond its last addressable
block, `7FFFFFh`. Access beyond the model image returns the card's parameter
error in R1 and the ROM reports SD error 5 without transferring data.
High-capacity mode uses block numbers directly.
[Chapter 18](card-blocks-and-volumes.md) follows the ROM checks.

For a program that reads the time, choose how the clock advances. The model attaches
DS1302 at `FCh` with automatic RTC attachment disabled. Without `clock`,
it uses host time. A supplied date instead advances through emulated
cycles at 4 MHz. Writes establish a new cycle-based starting value too.
Pausing or slowing host execution therefore does not advance a supplied
clock merely through elapsed wall time.

The capture tool starts at noon on 1 November 2026. At 4 MHz,
four million Z80 cycles make one second on the emulated clock,
however long the PC takes to execute them.

## Console bytes, serial bytes and screens

Console and serial records observe different points in output. `step`
samples register C on entry to ROM BCONOUT, executes an instruction and
adds its cycles. Those samples form `output`. Emulated serial-line
decoding forms `serial`. Hooks before BCONOUT and drawing that bypasses
it are outside the console-byte record.

The distinction is visible on a board with a GLCD and no VDP. The matrix
keyboard is on, so the ROM starts on the character LCD. Type `CON GLCD` to move the console
to the graphics display, then `WELCOME` to repeat the greeting. Console bytes include
output for both. The greeting clears the screen, so this transcript starts
there:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --board glcd 'CON GLCD' WELCOME CON. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
45824 bytes RAM free
A:WORK>CON
CON: GLCD
A:WORK>
```

The empty capture below is intentional. Neither display uses the serial
port, so `--serial` records no bytes.

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --board glcd 'CON GLCD' WELCOME --serial CON. Complete serial transcript. -->
```text
```

With `--screen`, the same run gives these rows of text on the GLCD.

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --board glcd 'CON GLCD' WELCOME --screen CON. Full screen; trailing empty rows omitted. -->
```text
Tecos 0.1
For help, type HELP.
45824 bytes RAM free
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
patterns and returning `?` for unknown cells. If you change the font,
compare the pixels as well as the decoded text. Two different glyphs
can represent the same character.

## Write watches

Memory watches expose attempted operations that real RAM does not report.
Machine records `rom-write` for CPU writes to `C000h–FFFFh` and
`overlay-write` below `0800h` while overlay is active. `violations` stores
address and program counter before the memory hook processes the write.
Look up the program counter in the ROM map to find the instruction
that tried to write. A write to ROM leaves the byte unchanged.

A second watch covers EXPAND 1 after cold boot's clear. Writes to
`8000h–BCFFh` are permitted for the cache's recognised writers. Writes to
the free pages `BD00h–BFFFh` are reported. The model locates
the clear's end from MEMINIT's first LDIR. Symbols identify permitted
writers: SD block loops, cold-boot cache initialisation and MVCOPY called
from the cache.

Inspect `expand1Writes` on the machine that ran your program. Each entry
gives the address written to and the program counter at the time of
the write. Find the instruction that contains that address in the listing.
For example, a three-byte instruction at `0105h` can leave a recorded
program counter of `0107h`.

A CPU write to `BF80h` with EXPAND 1 selected changes the
byte and appears in the list. A setup call to `Machine.write` bypasses
the watch.

## Commands and stopping conditions

A capture shows only what happened before the run stopped. `runUntil`
stops on a predicate or fails at its cycle limit, including an early CPU
halt. `expect` checks output only after it grows then permits bounded
settling for the final display character.
A program can print a line that looks like a prompt. Before sending
another command, check that the machine is waiting for input.
`waitingForInput` checks whether the CPU has reached a polling loop.
`ready` also checks that startup has finished and the CCP or shell is
reading a line. The capture tool checks both the machine state and
the end of the output.

`type` sends serial characters only when the ROM is waiting, completing
reception before sending the next. With a video console it uses matrix keys,
holding a key and its modifier until the keyboard scan consumes it, then
releasing it. `enqueueInput` and `pumpInput` provide a nonblocking queue for
the page and capture tool. Unsupported queued matrix characters can fall
back to serial.
This pacing differs from a physical terminal sending characters as typed.

Use `@key` for a single key at a pause or `@reset` to restart the machine.
The SHA-256 printed on the error stream identifies the card at the start
of the run. Read back a changed file to check what you saved.

Reset and RAM export preserve different state. `reset` restarts CPU
and latches while retaining RAM and card. `ramImage` copies mapped
`0000h–BFFFh` plus a selected EXPAND 1 window into 64 KiB. `loadRam`
restores that layout. Neither captures all optional MAIN regions, device
registers, CPU registers or pending input.

<a id="a-complete-pagination-fixture"></a>

## Page breaks in TYPE

To check where `TYPE` pauses, use a file with two lines wider than
the screen. You’ll need the host tools and starter image from Chapter 6.

```sh
printf 'The graphics LCD has 8 rows of 21 characters.\nA line wider than that goes on in the next row.\nThree\nFour\nFive\nSix\nSeven\nEight\nNine\nTen\n' > lines.txt
cp dist/starter.img long.img
node tools/tecvol.mjs put long.img A lines.txt --text
```

Run the command below to see the eight rows of the graphics LCD.

```sh
node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT'
```

Replace `--screen` with `--serial` and repeat the command. With the GLCD
selected you’ll see no listing on the serial line. On screen, look for
the pause after `Four`.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164: node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT'. Full screen; trailing empty rows omitted. -->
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
Append `'@key x'` to the capture command to send that key at the pause.

<!-- Tecos 9657e636, ROM b5edbc11, starter 164: node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT' '@key x'. Full screen; trailing empty rows omitted. -->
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

<!-- Tecos 9657e636, ROM b5edbc11, starter 164: node tools/capture.mjs --card long.img --board glcd --screen 'TYPE LINES.TXT' '@key q'. Full screen; trailing empty rows omitted. -->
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
`[Press a key]` at each pause instead of the block.

<a id="fixtures-assertions-and-pinned-inputs"></a>

## Choosing a card image

Use the starter image when you need the same files and drives as on
the machine. The `standardCard` helper makes an empty SYSTEM on A:
and WORK on B:. A command that finds a program on the starter can
therefore fail on that card.

When a program changes a file, read it back before resetting. The
`volume` helper allows setup writes even to a read-only volume. To
check write protection, issue the command through Tecos itself.

[Chapter 27](build-the-rom-and-media.md) explains how to prepare TAS.
For the public [Workbench](https://workbench.tec-os.org/), see
[Appendix I](appendix-i-web-page.md).

## The browser as another caller

When comparing a browser session with a PC run, start with the same
card contents. The local web page builds its initial card from the
recipe for `starter.img`. A saved browser card can already contain
changes from a previous session.

Check the speed shown in the browser before comparing times. The
target is 4 MHz, but a busy PC can run the model more slowly. The
clock chip follows the PC’s clock.

Click the video display to type on the matrix keyboard or the serial
terminal to send serial input. For an exact comparison of control
characters, use the serial bytes from the PC run. The browser hides
escape sequences and applies backspaces.

Wait for the Tecos prompt and check for `Write pending` before exporting.
The browser tries to save a changed image every two seconds. If you
see an unsaved notice, keep the page open and export a copy before
you leave. A browser save can only include blocks Tecos has already
written to the image.

At power-on the emulator sets up the display in `STARTUP.CMD`. For a VDP
it adds `CON VDP` with the selected width. For a GLCD it adds `CON GLCD`.
The LCD needs no line.
[Appendix I](appendix-i-web-page.md) explains what happens to your own file.

Import resets the machine. Save and close your work first and resolve
any pending writes as in [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).

## From a model result to a board observation

The runtime sends overlay writes to underlying RAM and permits latch readback.
The board documentation instead selects ROM under the overlay and describes the
latch as write-only. The
ordinary decode uses latch bits 3–6. The `ram96` mapping is a separate
configuration that follows the board documentation. Tecos avoids overlay writes
and latch reads, so the paths it uses hold on both.

Use [Chapter 28](diagnose-the-machine.md) to check your board.
Load the diagnostic with MON-3 and compare the card’s response times
with the immediate replies you get in the emulator.

![Model and physical-board results require separate runs. Each result applies to its recorded setup and the paths actually exercised.](/images/tec-os/evidence-scopes.svg)
