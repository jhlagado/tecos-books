---
title: Using Tecos
has_children: true
nav_exclude: true
---

# Using Tecos

Tecos is a disk operating system for the TEC-1G, a computer built around the Z80 microprocessor. With Tecos you can write a program on the TEC-1G, save it on an SD card and come back to it the next day. You can do all of this with the computer’s own keyboard and display.

## From the keypad to the keyboard

The monitor is the program that comes with a standard TEC-1G. You can use it to enter a short program on the hexadecimal keypad, examine the contents of memory and run the program. Entering the bytes of each instruction by hand is a good way to learn how the Z80 works.

Suppose you want to change a game you wrote last week. You want to read the program as you wrote it, comments and all. You also want to keep the working version in case the change doesn’t turn out as you hoped.

A disk operating system lets you give each version a name and keep it on disk as a **file**. When you open the file in an editor, Tecos reads it into the computer’s working memory (RAM). You make your changes there. When you save the file, Tecos writes the new version to the SD card. You can then switch off the machine and the file will still be there.

## Tecos and CP/M

In the 1970s and 1980s many Z80 computers ran a disk operating system called CP/M. People used it to run word processors, keep records and develop software. They commonly kept their programs and files on floppy disks.

Tecos follows CP/M 2.2 conventions. It can run CP/M 2.2 programs that fit in the available memory and use the standard operating system calls. A program that writes directly to another computer’s screen or disk hardware may need changes.

On the TEC-1G a single SD card takes the place of a collection of disks. Tecos divides the card into named **volumes**. Each volume has its own **directory**, a list of the files it holds. You can keep your work on one volume, the programs you use on another and backup copies on a third.

## The programs on the starter card

The **starter card** comes with Tecos programs, examples and their source files. The first program you’ll use is the **shell**. You type a command and press `Enter`. For instance, `dir` lists the files on the volume you’re using and `help` opens a guide to the commands.

You can use the TED text editor to create a file or change one you’ve saved. Commander is a file manager. You can choose a file in one panel and copy it to the volume in the other. On a video display you can see both panels side by side. On the four-line display you switch between them.

If you’d like to try programming, the [BASIC interpreter](../basic/index.md) lets you run a program as you write it. Once it works, the BASC compiler can turn it into a command you can run from the shell. For Z80 assembly language, [TAS](../tas/index.md) translates your instructions into machine code. The [LIVE debugger](../live/index.md) lets you step through a program and see how each instruction changes the registers.

## The machine for these lessons

Tecos starts from a read-only memory chip (ROM). You’ll need a TEC-1G with this chip, a starter card, a matrix keyboard and a display. The [installation guide](install.md) explains how to prepare the ROM and card.

With the power off, insert the card and turn on the Matrix keyboard switch. Switch on the TEC-1G. The computer starts Tecos from ROM and loads the shell from the card. When you see `A:WORK>`, the shell is ready for your first command.

## The keys

Press `Enter` after each command. You can type commands in either case. When a listing pauses with a blinking block in the corner, press `Space` for another screen or `Esc` to stop.

On the TEC-1G matrix keyboard, hold `Fn` and press a digit for a function key. For example, `Fn+1` gives you `F1` and `Fn+0` gives you `F10`.

<a id="chapters"></a>

## First steps

1. [The starter card](01-where-will-the-next-edit-go.md). Find the examples, the system programs and the source volumes.
2. [Commands and files](files.md). Create a note in TED, read it at the prompt, copy it and rename it.
3. [Commander](panels.md). View and edit the note, then use the two panels to make a backup.
4. [A program of your own](02-a-program-of-your-own.md). Save a few shell commands in a file and run them by typing one word.
5. [Saving and recovering files](03-tomorrows-session.md). Restart the machine and restore a working file from the backup.

The [quick reference](04-reference.md) lists the commands and keys used in these lessons.

## Further reading

[HELP](../help/index.md) explains how to look up a command while you work.

The longer [shell](../shell/index.md) and [Commander](../commander/index.md) exercises cover groups of files, command scripts and recovery after a mistake. [Managing volumes](../vol/index.md) shows how to set aside space on a card for a new project.
