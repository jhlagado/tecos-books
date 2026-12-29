---
title: Startup and displays
parent: Tecos
nav_order: 26
nav_group: "Inside Tecos"
---

# 26. Startup and displays

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A program in `STARTUP.CMD` can return through warm boot. The next copy
of the shell must continue where the previous one left off. Cold boot
selects the shell and sets one event bit to start the file. `SHELL.COM` then reads `STARTUP.CMD` from the SYSTEM volume with
the same code that runs any script. [Chapter 8](08-commands-at-startup.md) explains
preparing the file.

## The ROM's part

Cold boot writes `80h` to the shell state byte, then samples port `03h`. Bit 6 is low
while a key on the hexadecimal keypad is held. In that case boot continues with no
shell selected and no startup, so the recovery prompt appears. Otherwise the ROM sets
the state's bit 0, which selects the shell, and event bit 3.

Hold the key through the banner until the prompt appears. The bypass is the way back
when a startup line starts something that never returns.

The event bit is used once. The shell clears it as soon as it takes the first line, so
a program that crashes during startup does not start the file again on the next warm
boot. A disk error while the script is being read also ends it.

If the disk cannot be reset at boot, the CCP waits at `Disk reset failed` and
`Enter retries`. The event bit stays set. When the retry succeeds, startup runs once.

`R` at the cold-boot diagnostic prompt starts the card again and passes through the
same selection, so startup follows a successful mount.

## Reading the file

The shell opens `STARTUP.CMD` on SYSTEM's drive, which the ROM recorded at boot. A
card with no such file goes straight to the prompt and no message appears. The shell
keeps the FCB, the record offset and the script state in the handoff area described in
[Chapter 22](22-chains-across-warm-boot.md), so the next copy of the shell can
continue after each program.

Records are read with function 33 into the default buffer at `0080h`. Each new shell
reads the current record again because the program it ran has used that memory. The
script FCB also carries the line number between reads.

CR, LF or CR LF ends a line. Zero, `^Z` or the end of the file ends the script. Empty
lines and lines that begin with `;` are passed over but still counted. A line keeps
its first 127 characters. A file is read to its end, however many records it has.

Startup lines are quiet. The shell does not echo them, so only the commands' own
output appears. If any command fails, the shell prints the line number, skips the
rest of that line and the rest of the file and returns to the prompt.

```sh
printf '; Three lines\nECHO Starting\nNOSUCH\nECHO Not reached\n' > startup.cmd
cp dist/starter.img stop.img
node tools/tecvol.mjs put stop.img C startup.cmd --text --force
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card stop.img. Complete captured console transcript. -->
```text
Tecos 0.1 for TEC-1G
A: WORK
B: STORE
C: SYSTEM


Starting

NOSUCH not found

Line 3 failed
A:WORK>
```

`Starting` comes from line 2. The comment counts as line 1, so
`NOSUCH` fails on line 3 and `Not reached` never appears.

To run the file again without a reset, type `c:startup.cmd`. This time the shell runs it as an ordinary script and echoes each
command. Scripts do not nest. A startup line
that names another `.CMD` file gives `Script already open`.

## Startup origin

The origin byte is `FFh` while a startup line runs and zero otherwise. A program also
receives it in A at entry. Three places test it:

- The shell does not echo a startup piece
- `SVCFAIL` in the ROM ignores one kind of failed service. If the driver's INIT
  returned `TN_ENODV`, no device, the line succeeds in silence
- `DRVR`, the service that registers a display, refuses a second display with
  `TN_ENODV`

All other failures are reported as they are for a typed command. CON in the shell
also passes quietly when a startup line names a VDP or graphics LCD that is not
fitted.

A quiet result leaves the return code at zero. On a board with no graphics LCD, the
startup line `GLCD.SVC &CD` runs CD. The same line typed at the prompt reports the
driver and skips CD.

## Loading display drivers

The starter's startup file names both drivers and then WELCOME:

```text
VDP.SVC
GLCD.SVC
WELCOME
```

With the matrix keyboard enabled, the board begins on the 20 × 4 LCD, which the ROM
drives itself. With it disabled, the console is serial and both drivers pass quietly.

`VDP.SVC` needs a VDP that answered the ROM's cold-boot probe. `GLCD.SVC` needs the
panel's busy flag to clear. If the device is absent, its driver returns `TN_ENODV`. If the
check succeeds, the driver tries to register its table of display
routines through service 12. [Chapter
17](17-console-paths.md#display-registration-and-claims) describes the table.

The first driver to register successfully takes the console. When the second
driver tries to register from a startup line, the ROM sees that another display's
table is in use and refuses. The second driver is then not resident. With both
displays fitted the starter therefore uses the VDP. Put `GLCD.SVC` first to use the
graphics LCD instead.

After a typed installation the ROM checks whether the new service holds a display
table. If the LCD is the console it moves to the new display. If the VDP is already
the console, `GLCD.SVC` stays loaded without changing the screen and `CON GLCD`
selects it later.

## Device flags

`CONDEV` at `BFE7h` records what was found and what is in use:

| Bit | Name | Meaning |
| --- | --- | --- |
| 0 | `CDMTX` | The Matrix switch is on, so the matrix keyboard is read |
| 1 | `CDTMS` | A VDP answered at cold boot |
| 2 | `CDGLC` | The graphics LCD is the console |
| 3 | `CDLCD` | The 20 × 4 LCD is the console |
| 5 | `CDLCW` | CON LCD has chosen the 20 × 4 LCD for UC1 |
| 6 | `CDVDC` | The VDP is the console |

A program's claim on the VDP is kept separately. INFO, service 0, combines the two and
returns the flags in B, with the claim as bit 4. [Appendix
B](appendix-b-rom-services.md) gives the complete result.
