---
title: Choosing a console
parent: Using Tecos
nav_order: 4
folio: 4
---

# 4. Choosing a console

The keyboard and display together form the **console**. The standard TEC-1G console consists of the matrix keyboard and the built-in LCD. Its four rows each hold 20 characters.

The command `dir c:` opens the same directory on any of the TEC-1G displays. On the LCD, three directory rows fit above the key reminder. The arrow keys give access to the entire list. A larger display makes it easier to compare several filenames at once. A wider one also shows more of each line of a program.

| Display | Characters per line | List rows visible in `dir` |
| --- | ---: | ---: |
| Built-in LCD | 20 | 3 |
| Graphics LCD | 21 | 7 |
| Video monitor | 32, 40 or 80 | 23 |

On all three displays, `Esc` closes the directory and returns to the shell. The LCD needs no further setup.

## Editing a command

A long command scrolls horizontally as it is typed. The prompt
stays in place. `Left` and `Right` move the cursor. Typing inserts text at the
cursor. `Backspace` removes the character to its left. `Esc` clears the line.

`Up` recalls the last command. Press `Up` again for an earlier command or `Down`
for a later one. `Enter` runs the whole command, including any text beyond
the edge of the display.

<a id="the-four-line-lcd"></a>
<a id="the-display-at-startup"></a>

## The console command

The `con` command identifies the current console. For example, `CON: LCD` means that the built-in LCD and matrix keyboard are in use.

To switch consoles, add the name of the new console after `con`. The next prompt appears on the chosen display. The matrix keyboard remains in use with all three displays. The command `con lcd` returns to the built-in LCD.

If Tecos reports `GLCD unavailable` or `VDP unavailable`, the current console stays in use. Enter `con` to check the setting.

## The graphics LCD

The optional graphics LCD (GLCD) has eight rows.

After the command `con glcd`, the message `CON: GLCD` and the next prompt appear on the graphics LCD. With `dir c:`, the volume heading and six file rows fit above the key reminder. `Esc` returns to the prompt on the graphics LCD.

<!-- Starter 211, Tecos 80e6b09b. node tools/capture.mjs --board glcd --screen 'con glcd' '@start dir c:' -->
```text
 Volume: C:SYSTEM
>BASC.RTL      14848
 CMDR.COM      12416
 CMDRHELP.HLP    768
 GLCD.SVC       1024
 HELP.COM        768
 HEX.COM        1024
Fn+1 Help   Esc Exit
```

## A video display

A video display processor (VDP) connects the TEC-1G to a video monitor. Tecos supports VDP boards compatible with the TMS9918A. The matrix keyboard remains in use.

The command `con vdp 40` selects a screen 40 columns wide and 24 lines high. The monitor displays `CON: VDP` followed by the shell prompt. The first screen of `dir c:` has room for the volume heading and 22 files.

`Down` moves through the rest of the list. The last two lines give the number of files, their total size and the free space on SYSTEM. Press `Esc` to close the directory.

The command `con vdp 32` selects larger characters. Boards with an 80-column mode also accept `con vdp 80`. All three modes display 24 lines.

## The serial terminal

A serial terminal provides a larger screen and a keyboard of its own. A laptop running a terminal program can serve the same purpose. Both connect to the TEC-1G through its serial port. Tecos calls this console `TTY`.

For a TEC-1G running at 4 MHz, set the terminal to 4800 baud, eight data bits, no parity and two stop bits.

To switch from the LCD to a connected terminal, enter `con tty` on the matrix keyboard. The next prompt appears on the terminal. Enter `con` on the terminal keyboard to confirm the setting. Tecos replies `CON: TTY`.

A serial terminal is well suited to shell commands and long directory listings. On `TTY`, the directory, volume list and file contents appear as plain text. The prompt returns automatically. A terminal with a scrollback buffer can display earlier lines.

A full-screen program often needs to change text in several places at once. ANSI cursor commands let the program position the cursor anywhere on the screen, but each command and each character still has to travel over the serial line. At 4800 baud, redrawing a full screen can take several seconds.

Some full-screen programs require direct access to a display on the TEC-1G. They refuse to run on `TTY` and return to the shell prompt.

With the **Matrix** switch on, enter `con lcd` on the terminal to return to the built-in LCD and matrix keyboard, or `con glcd` for a graphics LCD. Start the program again from the matrix keyboard.

If the serial connection fails, switch **Matrix** on and reset the TEC-1G.

<a id="keeping-your-choice"></a>

## The console at startup

When a program ends, the shell prompt returns to the same console.

On a fresh starter card, the position of the **Matrix** switch determines which console Tecos uses at power-up or reset. With the switch on, Tecos starts on the built-in LCD. With it off, Tecos starts on the serial terminal.

For regular use with a graphics LCD or video monitor, a [console command in the startup file](../shell/commands-scripts-and-recovery.md#the-startup-script) selects the larger display automatically.
