---
title: G. The TEC-1G as Tecos uses it
parent: Tecos
nav_order: 107
nav_group: "Reference"
---

# Appendix G. The TEC-1G as Tecos uses it

<!-- Tecos 414d3e41, starter 135, Debug80 0.3.3 and TEC-1G documentation f67f3ca5. Source check, 28 December 2026. -->

Before switching on, check for a 32 KiB RAM chip in U9 and select
FAST with the 4 MHz oscillator. The hex-keypad non-maskable interrupt (NMI)
jumper stays off. Enable the Matrix switch when using the matrix keyboard. Chapter 28
describes the board diagnostics, a program that MON-3 loads, and the serial
log that records what a particular board did.

## The ports

The table lists the ports used by Tecos and the example programs.
Individual drivers define any additional ports. The descriptions come
from the source. Where the model and board documentation differ,
check the signals on your board before relying on the model.

| Port | Direction | Device | Tecos's use |
| --- | --- | --- | --- |
| `00h` | in | Hex-keypad encoder | Read and discarded during serial waits |
| `01h` | out | Digit select, serial and speaker | Bits 0–5 select the six digits, bit 6 sends serial data and bit 7 drives the speaker |
| `02h` | out | Seven-segment patterns | No ROM service. Programs assemble in `DIGTONE.INC` |
| `03h` | in | System input | Bit 0 enables Matrix input, bit 6 supplies keypad status and bit 7 receives serial data |
| `04h` | in, out | 20 × 4 LCD commands and status | Initialisation, row selection and the busy flag |
| `84h` | in, out | 20 × 4 LCD data | Read and write character data |
| `05h`, `06h`, `F8h`, `F9h` | out | RGB expander | DEMO selects rows and writes colour patterns |
| `07h` | in, out | ST7920 commands and status | `GLCD.SVC` reads the busy flag and writes commands |
| `87h` | out | ST7920 data | `GLCD.SVC` writes display data |
| `BEh`, `BFh` | in, out | PICO9918 data and control | ROM probe, warm boot, `VDP.SVC` and `VIDEO` |
| `FCh` | in, out | DS1302 clock | No ROM use. Programs assemble in `RTC.INC` |
| `FDh` | in, out | SD card adaptor | The SD card driver |
| `FEh` | in | Matrix keyboard | Tecos scans the matrix. `KEYS` is a separate MON-3 diagnostic |
| `FFh` | out | System latch | Boot overlay, RAM banks and Caps lamp |

Reading `00h` does not supply a Tecos keypad character. In the Debug80 model
that read starts the next queued serial input byte. On the board it reads the
keypad encoder and the ROM discards the value. It is a model input trigger,
not a hardware serial buffer.

Cold boot probes the PICO9918 by writing and reading two patterns at
video memory address `3FFFh`. The ROM records a successful response.
With Matrix enabled, the ROM starts on the 20 × 4 LCD. On starter 135,
`STARTUP.CMD` tries `VDP.SVC` first. A detected VDP takes the console
at 40 columns. Otherwise `GLCD.SVC` tries the graphics LCD. If neither
display is available, the console stays on the character LCD.

With Matrix off, Tecos uses serial and refuses display driver registration.
A program can still claim a detected VDP through `VIDEO`. At warm boot,
if the probe succeeded and no VDP driver is installed, the ROM writes
`80h` to register 1 to blank the display and disable interrupts.
With the driver installed, the ROM calls its interrupt-clear entry.

## Port 01h and the serial line

A write to port `01h` affects serial output as well as the digits and
speaker. Bit 6 must stay high while serial is idle. Clearing it resembles
the start of another serial character. `DIGTONE.INC`'s `DigScan` keeps the
bit high during and after each digit's lit interval. Its `PlayTone` keeps it
high while toggling speaker bit 7. The ROM's digit and speaker services are
retired. Programs assemble in that include file to preserve the shared
serial bit.

The CPU generates the serial bits itself. It sends through `01h` bit 6 and
receives through `03h` bit 7. The connection uses 4800 baud, eight data bits, no
parity and two stop bits. The delay counts assume a 4 MHz clock so the board
requires FAST with the 4 MHz oscillator.

Serial reception depends on the CPU polling for the start bit and sampling
the bits that follow. There is no hardware receive buffer, so a program
busy elsewhere can miss a byte. The model's input queue does not establish
that a board can receive an uninterrupted paste. Chapter 17 explains the
polling and the separate one-byte software reserves.

## Port 03h and the switches

Tecos reads these three input bits:

| Bit | Meaning | When read | Effect |
| ---: | --- | --- | --- |
| 0 | Matrix switch | Once at cold boot into `CONDEV` | Enables matrix scanning, the LCD console and display driver registration |
| 6 | Keypad status | Once after listing the mounted drives | Zero bypasses the shell and `STARTUP.CMD` |
| 7 | Serial receive line | During serial status and input calls | Supplies the incoming bits |

`CONINIT` records the Matrix switch setting without testing for a
keyboard response. The keypad sample and serial input are separate reads.

The [board port list](https://github.com/MarkJelic/TEC-1G/blob/f67f3ca5e5ca769a2f0dbad156c9da68532234ab/Documentation/ioports.md)
and Debug80 both give zero for a pressed key on bit 6. The
[functional description](https://github.com/MarkJelic/TEC-1G/blob/f67f3ca5e5ca769a2f0dbad156c9da68532234ab/Documentation/Functional%20Description.md)
says the keypad encoder drives KDA high on a press. The level at
the CPU input still needs a board measurement.

The port list assigns bit 3 to EXPAND and bit 4 to active-low CART.
Debug80 uses bit 3 for cartridge presence and bit 4 for raw key state.
Tecos reads neither bit to choose its console.

## The system latch

The board documents describe `FFh` as write-only. Tecos keeps its last value
at `0040h`, named `LATCHV`, and constructs later writes from that copy.

| Bit | Value | Name | Tecos's use |
| ---: | ---: | --- | --- |
| 0 | `01h` | SHADOW | Set at cold boot to remove the boot overlay and not cleared afterwards |
| 1 | `02h` | PROTECT | Not set by Tecos. A program setting it protects `4000h–7FFFh` against writes |
| 2 | `04h` | EXPAND | Selects EXPAND 1 in the `8000h–BFFFh` bank window for access to the block cache |
| 3–6 | `08h`, `10h`, `20h`, `40h` | FF-D3 to FF-D6 | Expansion outputs unused by Tecos |
| 7 | `80h` | CAPS | Toggled by matrix Caps Lock, with the Caps lamp |

At reset the latch is `00h`. With SHADOW low the first 2 KiB of ROM also
appear at `0000h–07FFh`. The Z80 starts at `0000h` and executes the overlaid
copy of the ROM jump at `C000h`, whose target is `RSTENT`. At reset that entry
continues to `COLD`,
which writes `01h` to remove the overlay. Chapter 16 distinguishes this from a program reaching
the reset entry while EXPAND 1 is selected.

The latch shadow must be updated whenever a program writes the latch.
Otherwise a later Tecos write uses an obsolete value from `0040h`.
Cold boot tests and clears EXPAND 1. During normal operation Tecos uses
it only for the cache. Cache accesses restore the recorded value afterwards
and perform no stack operation while that bank hides the
resident EXPAND 0 stacks. Chapter 15 explains the memory boundary.

On the board, bit 2 selects the U9 half. Debug80 also decodes bits
3–6 as a bank selector and allows a program to read `FFh` back.
A probe in Debug80 0.3.3 checked all 16 selector values across nine
writable expansion windows and classic RAM. The probe confirmed
isolation and restoration in the emulator. On the board, use the
latch copy at `0040h` and leave bits 3–6 alone.

## U9 and the RAM

The board's fixed RAM provides `0000h–7FFFh`. A 32 KiB chip in U9 supplies
two 16 KiB halves behind `8000h–BFFFh`, called EXPAND 0 and EXPAND 1.
Tecos needs both, for 64 KiB of physical RAM in total. If U9 is empty,
fit a 62256 or equivalent and follow the board’s
[EXPAND jumper diagram](https://github.com/MarkJelic/TEC-1G/blob/f67f3ca5e5ca769a2f0dbad156c9da68532234ab/Documentation/Assembly/Jumpers+Switches.md#expand-jumpers)
for a 32 KiB chip.

Before printing the banner, cold boot checks both ends of the visible window
with complementary patterns and checks for the separate half behind it. Failure
prints `Tecos needs 64K RAM` on serial and stops. The serial failure path uses
the boot stack in fixed RAM and does not require the resident workspace in U9.
Chapters 11 and 15 give the
program and resident layouts once this check succeeds.

## The hex keypad and its NMI

For the startup bypass, leave the NMI jumper off and hold a keypad
key through reset until the prompt appears. Keep holding it while the
drives scroll past. Tecos samples bit 6 once, after the listing. A low
bit selects the ROM prompt and skips the shell and startup file.
This works in Debug80. Check the signal on the board before relying
on the bypass. Chapter 8 gives the recovery procedure.

With the keypad NMI jumper fitted, a press raises a non-maskable interrupt. The
CPU pushes its return address and enters `0066h`, inside the default file
control block (FCB) at `005Ch–007Fh`. Tecos installs no NMI handler there. The
bytes can be file metadata rather than instructions so a press can crash the
machine. The supported Tecos setup leaves the jumper off. The board
diagnostics run under MON-3 and use the keypad through MON-3. Their keypad
instructions must not be applied to an ordinary Tecos session.

## The 20 × 4 LCD

The HD44780 character LCD uses `04h` for commands and status and `84h` for
data. Cold boot sends four initialisation commands:

| Command | Effect |
| --- | --- |
| `38h` | Eight-bit interface with two-line addressing |
| `0Ch` | Display on, cursor off |
| `06h` | Advance the address after each character |
| `01h` | Clear the display |

Before a command or character `LCDWAIT` reads the busy flag, bit 7 of port
`04h`, at most 256 times. The write follows readiness or expiry of that limit so
a missing LCD cannot hold this wait indefinitely. The four
row address commands are `80h`, `C0h`, `94h` and `D4h`.

Cold boot initialises the LCD even when the console is serial.
With Matrix enabled, the LCD starts as a scrolling console. The
banner and mounted drives go to the current console.

The `LCD` service writes 20 raw bytes to the row you select.
If the LCD is the console, later output can scroll that text away.
A clear erases it.

## The 8 × 8 LEDs

DEMO drives the LEDs directly. It selects a row on `05h` and writes
red, green and blue column patterns to `06h`, `F8h` and `F9h`.
Debug80 models this arrangement. It matches the
[RGB expander](https://github.com/MarkJelic/TEC-1G/blob/f67f3ca5e5ca769a2f0dbad156c9da68532234ab/Expander/8x8/readme.md).
The base board’s port list assigns `05h` and `06h` to the X and Y
axes of a single-colour matrix. Check which display is fitted before
comparing its pattern with the emulator. Chapter 12 describes DEMO.

## The DS1302 clock

The clock add-on uses port `FCh`:

| Bit | Use |
| ---: | --- |
| 0 | Data read from the chip |
| 4 | Chip enable |
| 5 | Read direction |
| 6 | Clock |
| 7 | Data sent to the chip |

The ROM has no clock code. `RTC.INC`, on the card, holds it. The command
and data bytes travel least significant bit first. `RTCHAS`
reads the seconds register and treats a value below `60h` as a responding
clock. An empty port returning `FFh` fails that check. This is the library's
presence test, not validation of every BCD digit or the date.

Cold boot does not test the clock. Bit 3 of `B` after `INFO` now
indicates that the character LCD is the console. It used to indicate
a clock. The retired `RTC` service returns `TN_EBAD`.
`RTC.INC`'s `RtcClock` tests on each valid call and transfers seven BCD
fields: seconds, minutes, hours, date, month, weekday and year.

## The SD card adaptor

The SD adaptor uses port `FDh`:

| Bit | Use |
| ---: | --- |
| 0 | Data sent to the card |
| 1 | Clock |
| 2 | Chip select, low to select |
| 7 | Data read from the card |

Output data changes while the clock is low and the card samples it on a
rising edge. Idle output is `05h`: chip select high, data high and clock low.

High-capacity cards take a block number as the command address.
Standard-capacity cards take a 32-bit byte address. Their last addressable
512-byte block is `7FFFFFh`. A volume including `800000h` or a later block fails mount
validation with `27h`. A direct transfer beyond the bound returns driver
error 9 before sending a command.

Every card wait has a finite limit. A missing or unsuitable response returns
one of the driver codes in Appendix D. Chapter 18 follows initialisation,
block transfers and the container checks.

For cache transfers the block loop selects EXPAND 1 and restores the recorded
latch afterwards. It uses no stack while the bank is visible.
The retained `57a8c38` host-model
measurement of Tecos's `SDREAD` is 219,232 T-states a block, about 55 ms
at 4 MHz, as [Chapter 18](18-card-blocks-and-volumes.md) explains.
On the board, use SD2 to check initialisation, SD3 to check how close
read waits come to their limits and SD6 to measure read speed. Record the board, diagnostic
image and timing method with the results.
