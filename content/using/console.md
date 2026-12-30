---
title: Choosing a console
parent: Using Tecos
nav_order: 3
folio: 3
---

# 3. Choosing a console

You’ve already used the TEC-1G’s matrix keyboard to type `help` and the four-line LCD to read the list of commands. Together, the keyboard and display form the **console**.

The program that displays the `A:WORK>` prompt and carries out your commands is the **shell**. The line where you type a command is the **command line**. You can use the same shell on a larger screen and see more of the results of each command at once.

## The four-line LCD

With the Matrix switch on and a fresh starter card, Tecos starts on the built-in LCD. Each of its four rows holds 20 characters. A short command fits easily, but even a modest list of files takes several screens.

Try finding `HELP.COM`, the program you ran in the last chapter. Tecos keeps its programs on a part of the SD card called SYSTEM. You can refer to it by the drive letter `C:`. The `dir` command lists the files on a drive. At the prompt, type `dir c:` and press `Enter`.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board lcd 'dir c:' '@key  ' $'@key \033' con -->
```text
BASC.RTL       14848
CMDR.COM       12544
CMDR.EXT         128
CMDR.MNU         256
```

Each line gives the filename and the size of the file in bytes. When the block blinks in the bottom right corner, press any key to continue.

```text
CMDRHELP.HLP     768
GLCD.SVC        1024
HELP.COM         768
HEX.COM         1024
```

There’s `HELP.COM` on the third line. Press `Esc` at this pause to stop the listing.

<a id="the-display-at-startup"></a>

## The console command

Type `con` to find out which console you’re using. On the four-line LCD you’ll see `CON: LCD`. To select another console, add its name after `con`. Choose the section below that matches your equipment.

If you have only the built-in LCD, you can continue with [The starter card](01-where-will-the-next-edit-go.md). The commands are the same whichever display you use.

## The graphics LCD

The optional graphics LCD (GLCD) has eight rows of 21 characters. You keep using the matrix keyboard. Type `con glcd` and look for `CON: GLCD` and the next prompt on the graphics LCD.

Try `dir c:` again. The two screens you saw earlier now fit on one.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board glcd 'con glcd' con 'dir c:' -->
```text
BASC.RTL       14848
CMDR.COM       12544
CMDR.EXT         128
CMDR.MNU         256
CMDRHELP.HLP     768
GLCD.SVC        1024
HELP.COM         768
HEX.COM         1024
```

Press `Esc` to return to the prompt. You can leave the graphics LCD selected while you explore the card.

## The serial terminal

If you have a laptop handy, you can use its keyboard and screen as the console. Connect it to the TEC-1G’s serial port and run a terminal program on the laptop. A separate serial terminal works the same way. Tecos calls this console `TTY`.

With the TEC-1G running at 4 MHz, set the terminal to 4800 baud, eight data bits, no parity and two stop bits. Type `con tty` on the matrix keyboard. The next prompt appears on the terminal.

Now use the terminal keyboard. Type `con` to check for `CON: TTY`, then try `dir c:`. You have more room for the listing, though you may notice a delay as the text arrives over the serial line.

You can work at the shell prompt and run the TAS assembler this way. The TED editor needs a terminal that understands ANSI cursor commands. Some programs, including the Commander file manager, need a display connected directly to the TEC-1G.

Type `con lcd` on the terminal to return to the built-in LCD and matrix keyboard. To start on the terminal next time, switch **Matrix** off before switching on the TEC-1G. If you lose contact with the terminal, switch **Matrix** on and reset the TEC-1G.

## A video display

A video display processor (VDP) lets you connect a monitor to the TEC-1G. Tecos supports boards compatible with the TMS9918A. You use the matrix keyboard and have 24 rows of text to work with.

I recommend starting with `con vdp 40`. Look for `CON: VDP` on the monitor. Type `dir c:` again. This time you can see all the way down to `TED.COM` before the first pause. Press `Esc` to stop.

If you only need the filenames, add `/w` to the command. Type `dir /w c:`. At 40 columns the whole list fits in nine rows.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board vdp 'con vdp 40' 'dir /w c:' -->
```text
BASC.COM BASC.RTL BASIC.COM CMDR.COM
CMDR.EXT CMDR.MNU CMDRHELP.HLP GLCD.SVC
HELP.COM HELP.TXT HEX.COM LIVE.HLP
LIVE.SVC LIVEX.COM LIVE_DBG.SVC
LIVE_DSK.SVC LIVE_ED.SVC LIVE_OV1.SVC
LIVE_OV2.SVC LIVE_OV3.SVC LIVE_OV4.SVC
LIVE_SAV.SVC MON3.SVC SHELL.COM
STARTUP.CMD TAS.COM TED.COM UNZIP.COM
VDP.SVC VOL.COM XFER.COM ZIP.COM
```

Try `con vdp 32` for larger characters. If your board supports 80 columns, try `con vdp 80` and repeat `dir /w c:`. The same list takes just five rows. Use `con vdp 40` to return to 40 columns.

## Keeping your choice

When you leave a program, the shell prompt returns to the console you chose. You can keep using it throughout [the tour of the starter card](01-where-will-the-next-edit-go.md).

If Tecos reports `GLCD unavailable` or `VDP unavailable`, type `con` to check which console is still in use. With the matrix keyboard enabled, you can return to the four-line LCD at any time from the prompt with `con lcd`.

On a fresh starter card, a reset takes you back to the LCD if the Matrix switch is on. Later you can [save your choice of display](../shell/04-chains-scripts-and-recovery.md#the-startup-script) so Tecos selects it each time you switch on.
