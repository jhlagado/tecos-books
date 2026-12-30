---
title: Choosing a console
parent: Using Tecos
nav_order: 4
folio: 4
---

# 4. Choosing a console

The keyboard you type on and the display where you see the reply form the **console**. You can change consoles at the shell prompt without losing your place on the card.

## The display at startup

With the Matrix switch on and a fresh starter card, the prompt appears on the four-line LCD, even if you have a larger display connected. For each of the larger displays, Tecos needs a small program called a **driver**. The driver translates requests such as “put this character on the screen” into instructions for that display. The first time you select the display, Tecos loads its driver from SYSTEM. It stays in memory so that every program you run can use it. Tecos calls a program that stays available this way a **service**.

When you return to the shell from a program, you keep the console you chose. A reset or a power cycle brings the prompt back to the LCD. You can [set your preferred display](../shell/04-chains-scripts-and-recovery.md#the-startup-script) by saving the command in a file that Tecos reads at startup.

## The four-line LCD

Type `con` and press `Enter`. If you’re using the character LCD, Tecos replies `CON: LCD`. To return to this display from another console, type `con lcd` on the keyboard you’re using now. Look for the next prompt on the LCD.

Try the short directory listing you used earlier.

```text
dir /w c:*.com
```

The LCD has room for 20 characters on each of four rows. The first four rows take up the whole screen. When the block blinks in the corner, press a key to see the remaining three rows and the prompt.

If this is your only display, you can carry on with [Programs and services](services.md). You can use the matrix keyboard with all three displays.

## The graphics LCD

If you have a GLCD, type `con glcd`. Look for the prompt on the graphics display. Enter `dir /w c:*.com` again.

The GLCD has 21 columns and eight rows. You can now see the names of all the system programs at once. When you edit a file in TED, the extra rows let you read more of the text above and below the cursor.

<!-- Tecos 7c234ee6, starter 190. node tools/capture.mjs --board glcd 'con lcd' 'con glcd' 'dir /w c:*.com' -->
```text
BASC.COM BASIC.COM
CMDR.COM HELP.COM
HEX.COM LIVEX.COM
SHELL.COM TAS.COM
TED.COM UNZIP.COM
VOL.COM XFER.COM
ZIP.COM
```

## A video display

For writing programs or managing files, I recommend a VDP if you have one. A TMS9918A-compatible video display processor gives you 24 rows of text. At 40 columns you can read longer lines in TED and see both file panels in Commander.

```text
con vdp 40
dir /w c:*.com
```

Look at the video display for the second command. The same directory now takes four rows.

<!-- Tecos 7c234ee6, starter 190. node tools/capture.mjs --board both con 'con lcd' con 'con glcd' con 'con vdp 40' 'dir /w c:*.com' -->
```text
BASC.COM BASIC.COM CMDR.COM HELP.COM
HEX.COM LIVEX.COM SHELL.COM TAS.COM
TED.COM UNZIP.COM VOL.COM XFER.COM
ZIP.COM
```

Try `con vdp 32` for larger characters. If your VDP supports 80 columns, `con vdp 80` gives you twice the width of the 40-column screen. Use `con vdp 40` to return to the usual setting.

If Tecos reports `GLCD unavailable` or `VDP unavailable`, type `con` to check which display is still in use. Check that the display is fitted and that `dir c:*.svc` lists its driver, `GLCD.SVC` or `VDP.SVC`.

## The serial terminal

You can also use the TEC-1G’s serial interface to enter commands and read the replies on a terminal. Tecos calls this console `TTY`. Set the terminal to 4800 baud, eight data bits, no parity and two stop bits. The TEC-1G must be running at 4 MHz.

To start on the terminal, switch **Matrix** off before switching on the TEC-1G. If you already have a prompt on the LCD and a terminal connected, type `con tty` on the matrix keyboard instead.

The next prompt appears on the terminal. **Use the terminal keyboard now.** Type `con` there and check for `CON: TTY`. Try `dir /w c:*.com` again.

You can use the shell and run TAS from the terminal. TED needs a terminal that understands ANSI cursor commands. Commander needs the LCD, GLCD or VDP. On a terminal you can use the shell commands `dir`, `copy` and `move` to manage files.

If you started with the matrix keyboard enabled, type `con lcd` on the terminal to return to the LCD and matrix keyboard. If you lose contact with the terminal, switch **Matrix** on and reset the TEC-1G.
