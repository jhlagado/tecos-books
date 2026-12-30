---
title: Using Tecos
has_children: true
nav_exclude: true
---

# Using Tecos

Tecos is a disk operating system for the TEC-1G, a computer built around the Z80 microprocessor. With Tecos you can write a program on the TEC-1G, save it on an SD card and come back to it the next day. You can do all of this with the computer’s own keyboard and display.

The TEC-1G monitor lets you enter machine code on the hexadecimal keypad and examine the contents of memory. With Tecos you can use a full keyboard to write a program as text. You can keep the original on the card while you try a change, then run either version without having to enter it again.

## Tecos and CP/M

In the 1970s and 1980s many Z80 computers ran a disk operating system called CP/M. People used it to run word processors, keep records and develop software. They commonly kept their programs and files on floppy disks.

Tecos follows CP/M 2.2 conventions. It can run CP/M 2.2 programs that fit in the available memory and use the standard operating system calls. A program that writes directly to another computer’s screen or disk hardware may need changes.

On the TEC-1G a single SD card takes the place of a collection of disks. Tecos divides the card into named **volumes**. Each volume has its own **directory**, a list of the files it holds. You can keep your work on one volume, the programs you use on another and backup copies on a third.

## The programs on the starter card

The **starter card** comes with Tecos programs, examples and their source files. The first program you’ll use is the **shell**. You type a command and press `Enter`. For instance, `dir` lists the files on the volume you’re using and `help` opens a guide to the commands.

You can use the TED text editor to create a file or change one you’ve saved. Commander is a file manager. You can choose a file in one panel and copy it to the volume in the other. On a video display you can see both panels side by side. On the four-line display you switch between them.

You can also make your own commands. You’ll write a short Z80 program in TED, use the TAS assembler to turn it into machine code and run it from the shell. The [assembly language book](../ted/index.md) shows how to step through a program with the LIVE debugger.

<a id="the-machine-for-these-lessons"></a>
<a id="chapters"></a>

## Getting started

To run Tecos on a standard TEC-1G, replace the MON-3 ROM with the Tecos ROM, fit an extra 32 KiB of RAM in U9 and prepare a microSD card. [Installing Tecos](install.md) takes you through each step. If your machine already displays `A:WORK>`, go straight to [Finding help](../help/index.md).

The four-line LCD and matrix keyboard are enough to get started. If you have a graphics LCD or a video display, you can [change consoles](console.md) as you work.

You’ll use the shell to explore the starter card, edit files and run programs. Once you know how the drives work, you can [manage the volumes](../vol/index.md) and try [Commander](../commander/index.md) to work with files in two panels.
