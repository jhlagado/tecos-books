---
title: Using Tecos
has_children: true
nav_exclude: true
---

# Using Tecos

Tecos is the operating system for the TEC-1G. It gives you a way to run programs, keep files on an SD card and work on them with a keyboard and screen. The operating system starts from ROM. The programs you use each day come on the starter card.

You can do most of your work on the TEC-1G itself. For example, you can write a letter in TED, make a spare copy in Commander or play Caverns. You can also write and run BASIC programs and assemble Z80 programs. The card includes the source code for Tecos and its tools.

## The machine for these lessons

In [Workbench](https://workbench.tec-os.org/), open **Cards** and choose **New starter card**. Workbench opens the new card in **Emulator**. Make a note of its name so you can find your files again. Each card has its own files. If you used Workbench before, your earlier cards are still in **Cards**.

On a TEC-1G, use the [installation guide](../workbench/04-install-tecos.md) to prepare the ROM and SD card. With the power off, insert the card and turn on the Matrix keyboard switch. Switch on the machine.

Look for `A:WORK>`. In Workbench, click the screen that shows it. You can use the large video display or the four-line LCD. The examples fit both. For the small screen, type `con lcd`, press `Enter` and click the LCD.

## The keys

Press `Enter` after each command. You can type commands in either case. When a listing pauses with a blinking block in the corner, press `Space` for another screen or `Esc` to stop.

On the TEC-1G matrix keyboard, hold `Fn` and press a digit for a function key. For example, `Fn+1` gives you `F1` and `Fn+0` gives you `F10`. In Workbench you can use the function keys on your computer or the keys beside the display.

<a id="chapters"></a>

## First steps

1. [The starter card](01-where-will-the-next-edit-go.md). Find the examples, the system programs and the source volumes.
2. [Commands and files](files.md). Create a note in TED, read it at the prompt, copy it and rename it.
3. [Commander](panels.md). View and edit the note, then use the two panels to make a backup.
4. [A program of your own](02-a-program-of-your-own.md). Save a few shell commands in a file and run them by typing one word.
5. [Saving and recovering files](03-tomorrows-session.md). Restart the machine and restore a working file from the backup.

The [quick reference](04-reference.md) lists the commands and keys used in these lessons.

## Further reading

[Workbench and the SD card](../workbench/index.md) covers displays, keyboards and copies of whole cards. [HELP](../help/index.md) explains how to look up a command while you work.

The longer [shell](../shell/index.md) and [Commander](../commander/index.md) exercises cover groups of files, command scripts and recovery after a mistake. [Managing volumes](../vol/index.md) shows how to set aside space on a card for a new project.
