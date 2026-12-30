---
title: Choosing a console
parent: Using Tecos
nav_order: 3
folio: 3
---

# 3. Choosing a console

The four-line LCD has room for 20 characters on each line. That’s enough to enter a command, but a long list of files soon fills the screen. If you have a larger display, this is a good time to switch to it.

The keyboard you use to enter commands and the display where you read the replies form the **console**. You can keep using the matrix keyboard with any of the three displays below.

## The display at startup

With the Matrix switch on and a fresh starter card, Tecos starts on the four-line LCD. At `A:WORK>`, type `con` and press `Enter`. Tecos replies `CON: LCD`. The command on its own tells you which console you’re using.

To change displays, add the name of the display to the command. Choose the one fitted to your machine.

| Display | Command | Columns | Rows |
| --- | --- | ---: | ---: |
| Four-line LCD | `con lcd` | 20 | 4 |
| Graphics LCD | `con glcd` | 21 | 8 |
| Video display | `con vdp 40` | 40 | 24 |

If the four-line LCD is your only display, you can go straight to [The starter card](01-where-will-the-next-edit-go.md).

## The graphics LCD

Type `con glcd` and press `Enter`. Look for `CON: GLCD` and the next prompt on the graphics LCD. Type `help` to open the same list of topics you saw earlier. You can now see eight topics at a time, from `HELP` to `CLS`. Press `Esc` to return to the prompt.

## A video display

If your TEC-1G has a video display processor (VDP), I recommend starting with `con vdp 40`. Look for `CON: VDP` on the video display. Type `help`. The first 24 topics fit on one screen, from `HELP` to `WELCOME`. Press `Esc` to return to the prompt.

At 40 columns you can read longer lines in the TED editor and see both file panels in Commander. Try `con vdp 32` for larger characters. If your VDP supports 80 columns, try `con vdp 80`. You can return to 40 columns with `con vdp 40`.

## The four-line LCD

To return to the original display, type `con lcd`. If Tecos reports `GLCD unavailable` or `VDP unavailable`, type `con` to check which display is still in use. Check that the display you chose is fitted to the machine.

You can leave your preferred display selected for the rest of the session. When you exit a program, the shell prompt returns to that display. With the original starter card, a reset brings the prompt back to the four-line LCD. Later you can [save your choice](../shell/04-chains-scripts-and-recovery.md#the-startup-script) so Tecos changes displays each time you switch on.

## The serial terminal

You can also use the TEC-1G’s serial interface to enter commands and read the replies on a terminal. Tecos calls this console `TTY`. Set the terminal to 4800 baud, eight data bits, no parity and two stop bits. The TEC-1G must be running at 4 MHz.

To start on the terminal, switch **Matrix** off before switching on the TEC-1G. If you already have a prompt on the LCD and a terminal connected, type `con tty` on the matrix keyboard instead.

The next prompt appears on the terminal. **Use the terminal keyboard now.** Type `con` there and check for `CON: TTY`. Type `help` to read the list of topics on the terminal. Press `Esc` to return to the prompt.

You can use the shell and run TAS from the terminal. TED needs a terminal that understands ANSI cursor commands. Commander needs the LCD, GLCD or VDP. On a terminal you can use the shell commands `dir`, `copy` and `move` to manage files.

If you started with the matrix keyboard enabled, type `con lcd` on the terminal to return to the LCD and matrix keyboard. If you lose contact with the terminal, switch **Matrix** on and reset the TEC-1G.
