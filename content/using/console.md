---
title: Choosing a console
parent: Using Tecos
nav_order: 3
folio: 3
---

# 3. Choosing a console

Tecos has a text-based interface. Commands are entered on a keyboard and the results appear on a display. Together, the keyboard and display form the **console**.

The **shell** is the program that reads and carries out commands. It displays a prompt such as `A:WORK>` at the start of the **command line**. Pressing `Enter` submits the line to the shell.

The standard TEC-1G console consists of the matrix keyboard and the built-in four-line LCD. Four lines are enough for short commands and replies. A larger display makes it easier to scan a long list of files or edit several lines of a program.

## Editing a command

On the LCD, GLCD and VDP, a long command scrolls across one line. The prompt
stays in place. Left and Right move the cursor. Typing inserts text at the
cursor. Backspace removes the character to its left. Esc clears the line.

Up recalls the last command. Press Up again for an earlier command or Down
for a later one. Enter runs the whole command, including any text beyond
the edge of the display.

## The four-line LCD

The built-in LCD has four lines of 20 characters. Each entry in a directory listing takes one line.

Tecos keeps its programs in an area of the SD card called SYSTEM, available as drive `C:`. The command `dir c:` lists the files on that drive. Each line gives a filename and the size of the file in bytes.

<!-- Tecos starter 203, ROM c7b7aa88. node tools/capture.mjs --board lcd --screen '@start dir c:' -->
```text
>BASC.RTL      14848
 CMDR.COM      12416
 CMDR.EXT        128
Enter OK    Esc back
```

The bottom row is a reminder of two keys. The `>` marks the selected file. `Up` and `Down` move the selection and scroll the list. After five presses of `Down`, the LCD shows these files.

<!-- Tecos starter 203, ROM c7b7aa88. node tools/capture.mjs --board lcd --screen '@start dir c:' '@arrow DDDDD' -->
```text
 CMDR.MNU        256
 CMDRHELP.HLP    768
>GLCD.SVC       1024
Enter OK    Esc back
```

`Enter` opens the selected file. `Esc` closes the list and returns to the prompt. [Drives and file names](../shell/drives-and-file-names.md#files-on-a-drive) explains the other keys.

<a id="the-display-at-startup"></a>

## The console command

The `con` command identifies the current console. For example, `CON: LCD` means that the built-in LCD and matrix keyboard are in use.

A console name after `con` selects a different console. The command `con glcd` switches the display to the graphics LCD and leaves the matrix keyboard in use. The command `con tty` transfers both keyboard input and screen output to a serial terminal. The shell accepts the same commands on every console.

If Tecos reports `GLCD unavailable` or `VDP unavailable`, the current console stays in use. Enter `con` to check the setting.

## The graphics LCD

The optional graphics LCD (GLCD) displays eight lines of 21 characters. A directory listing shows seven files at a time.

After `con glcd`, the message `CON: GLCD` and the next prompt appear on the graphics LCD. The first screen of `dir c:` now includes `HELP.COM`.

<!-- Tecos starter 203, ROM c7b7aa88. node tools/capture.mjs --board glcd --screen 'con glcd' '@start dir c:' -->
```text
>BASC.RTL      14848
 CMDR.COM      12416
 CMDR.EXT        128
 CMDR.MNU        256
 CMDRHELP.HLP    768
 GLCD.SVC       1024
 HELP.COM        768
Enter OK    Esc back
```

## The serial terminal

A serial terminal provides a larger screen and a keyboard of its own. A laptop running a terminal program can serve the same purpose. Both connect to the TEC-1G through its serial port. Tecos calls this console `TTY`.

For a TEC-1G running at 4 MHz, set the terminal to 4800 baud, eight data bits, no parity and two stop bits.

To switch from the LCD to a connected terminal, enter `con tty` on the matrix keyboard. The next prompt appears on the terminal. Enter `con` on the terminal keyboard to confirm the setting. Tecos replies `CON: TTY`.

A serial terminal is well suited to shell commands and long directory listings. The command `dir` prints the whole list as plain text without stopping. A full-screen program often needs to change text in several places at once. ANSI cursor commands let the program position the cursor anywhere on the screen, but each command and each character still has to travel over the serial line. At 4800 baud, redrawing a full screen can take several seconds.

Some full-screen programs require direct access to a display on the TEC-1G. They refuse to run on `TTY` and return to the shell prompt.

With the **Matrix** switch on, enter `con lcd` on the terminal to return to the built-in LCD and matrix keyboard, or `con glcd` for a graphics LCD. Start the program again from the matrix keyboard.

If the serial connection fails, switch **Matrix** on and reset the TEC-1G.

## A video display

A video display processor (VDP) connects the TEC-1G to a video monitor. Tecos supports VDP boards compatible with the TMS9918A. The matrix keyboard remains in use.

The command `con vdp 40` selects a screen 40 columns wide and 24 lines high. The monitor displays `CON: VDP` followed by the shell prompt. The first screen of `dir c:` lists 23 files, from `BASC.RTL` to `TAS.COM`.

`Down` moves through the rest of the list. The last two lines give the number of files, their total size and the free space on SYSTEM.

The command `con vdp 32` selects larger characters. Boards with an 80-column mode also accept `con vdp 80`. All three modes display 24 lines.

<a id="keeping-your-choice"></a>

## The console at startup

When a program ends, the shell prompt returns to the same console.

On a fresh starter card, the position of the **Matrix** switch determines which console Tecos uses at power-up or reset. With the switch on, Tecos starts on the built-in LCD. With it off, Tecos starts on the serial terminal.

For regular use with a graphics LCD or video monitor, a [console command in the startup file](../shell/commands-scripts-and-recovery.md#the-startup-script) selects the larger display automatically.
