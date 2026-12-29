---
title: Choose a console
parent: Tecos
nav_order: 7
nav_group: "Using the machine"
---

# 7. Choose a console

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

The console is the display that shows command output together with the
keyboard that supplies input. Tecos uses one console at a time. Type `con`
to see which one you’re using. When you change consoles, look for the
reply on the new display and use its keyboard for the next command.

[Workbench and the SD card](../workbench/index.md) shows the same choices
in the browser.

## The four displays

| Console | Keys from | Text size | Driver |
| --- | --- | --- | --- |
| LCD | Matrix keyboard | 20 × 4 | In the ROM |
| VDP | Matrix keyboard | 40, 80 or 32 × 24 | `C:VDP.SVC` |
| GLCD | Matrix keyboard | 21 × 8 | `C:GLCD.SVC` |
| Serial | Serial terminal | The pager assumes 80 × 24. INFO reports 0 × 0. | In the ROM |

With the Matrix switch on, the ROM starts on the character LCD. The shell
runs `VDP.SVC` and then `GLCD.SVC` during startup. If a VDP answers,
it takes the console at 40 columns, even with a graphics LCD fitted. With only a
graphics LCD, the console moves there. With neither, the character
LCD stays in use. With the Matrix switch off, Tecos
uses the serial terminal.

The VDP here is a TMS9918A-compatible card such as the PICO9918. Both
drivers are resident services and take program space while they are
loaded. [Appendix C](appendix-c-memory-map.md#the-cpu-s-address-space) gives
the sizes.

## Moving the console

| Command | Console |
| --- | --- |
| `CON` | Report the console in use |
| `CON LCD` | Character LCD |
| `CON VDP` | VDP at its present width |
| `CON VDP 80`, `CON VDP 40`, `CON VDP 32` | VDP at that width |
| `CON GLCD` | Graphics LCD |
| `CON TTY` | Serial terminal |

After `con tty`, use the serial terminal to select your display again.
If you have no terminal, switch Matrix on and reset the board.

The shell loads `VDP.SVC` or `GLCD.SVC` from SYSTEM when you first ask
for one. This run starts on the VDP, moves to the graphics LCD and back,
and lists the services.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --board both CON 'CON GLCD' 'CON VDP 80' SERVICES. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
46080 bytes free
A:WORK>CON
CON: VDP
A:WORK>CON GLCD
CON: GLCD
A:WORK>CON VDP 80
CON: VDP
A:WORK>SERVICES
GLCD 4
VDP 3
A:WORK>
```

`SERVICES` lists the newest driver first. In this run GLCD occupies
four pages and VDP three. At 256 bytes a page that’s 1,792 bytes. `UNLOAD` removes
the newest one. If it is driving the console, the console falls back to
another display.

CP/M programs know the console by four older names, which `CON` also
accepts. `TTY` is serial. `CRT` is the VDP. `UC1` is the graphics LCD or
the character LCD. `BAT` reads the serial port and prints nothing. A name
may end in a colon. [Chapter 17](17-console-paths.md) explains how these
names are stored.

## A display that is missing

On a serial-only board both drivers refuse to load. `CON` says so and the
console stays where it was.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs CON 'CON VDP' 'CON GLCD' 'CON VDP 50' CON. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>CON
CON: TTY
A:WORK>CON VDP
VDP unavailable

A:WORK>CON GLCD
GLCD unavailable

A:WORK>CON VDP 50
VDP unavailable

A:WORK>CON
CON: TTY
A:WORK>
```

In the startup file the same missing display passes without a message, so
one startup file can serve several boards.

## A silent console

After `con bat`, the console is silent. On the serial terminal, type
`con tty` and press Enter even though you can’t see the command.
Here `dir` produces no visible output between the two console changes.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --serial '@start CON BAT' '@start DIR' 'CON TTY'. Complete serial transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>CON BAT
CON: TTY
A:WORK>
```

Reset also restores a visible console, but it discards writes that have
not reached the card.

## The serial terminal

Set the terminal to 4800 baud, 8 data bits, no parity and 2 stop bits.
The board must run at 4 MHz because the ROM times each bit in software.
Programs that position the cursor need a terminal that understands ANSI
sequences.

The board has no receive buffer. The ROM catches a character only while
it is polling the line, which it does while waiting for a key and briefly
during output. Pasted text can lose characters. To delete or replace a file on a
serial terminal, press Y and then Enter at the two prompts. A late
repeat of one key can’t confirm the operation.

## The matrix keyboard

Hold Shift, Ctrl or Fn with another key. Fn with a digit gives a function
key, `Fn+1` to `Fn+9` for F1 to F9 and `Fn+0` for F10. Fn with an arrow
gives Page Up, Page Down, Home or End. Caps toggles Caps Lock and its
lamp.

Four characters have no key of their own. Fn gives `}` with the key after
Z, `]` with period, `` ` `` with the quote key and `~` with backslash.

A key is sent once when you press it. Holding it does not repeat it. A
quick press while a program is busy with something else can be missed.

## Text on a display

The LCD, GLCD and VDP share one terminal in the ROM. It draws a character
at the cursor and moves on. A character in the last column leaves the
cursor just past the edge, and the next printable character starts the
new row. Supported ANSI sequences move the cursor, clear parts of the
screen, insert and delete text and select reverse video. The LCD has no
reverse video, so reversed text looks like the rest.
[Chapter 17](17-console-paths.md) lists the sequences.
