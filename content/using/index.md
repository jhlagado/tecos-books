---
title: Using Tecos
has_children: true
nav_exclude: true
---

# Using Tecos

Tecos is a disk operating system for the TEC-1G, a computer built around the Z80 microprocessor. It provides the tools to write, run and save programs on the TEC-1G itself.

The standard TEC-1G monitor accepts machine code from the hexadecimal keypad. With Tecos, a full keyboard and text editor make it possible to write a program as a series of instructions in a text file. The SD card holds the program between sessions and has room for several versions.

## Tecos and CP/M

In the 1970s and 1980s many Z80 computers ran a disk operating system called CP/M. People used it to run word processors, keep records and develop software. They commonly kept their programs and files on floppy disks.

Tecos follows CP/M 2.2 conventions. It can run CP/M 2.2 programs that fit in the available memory and use the standard operating system calls. A program that writes directly to another computer’s screen or disk hardware may need changes.

On the TEC-1G a single SD card takes the place of a collection of disks. Tecos divides the card into named **volumes**. Each volume has its own **directory**, a list of the files it holds. Separate volumes can hold system programs, work in progress and backup copies.

## The programs on the starter card

The **starter card** contains the Tecos programs, examples and source files. At startup a program called the **shell** displays a prompt and waits for a command. For example, `dir` lists files and `help` opens a guide to the commands.

TED is a text editor for creating and revising files. Commander is a file manager with two panels for browsing and copying files between volumes. A video monitor shows both panels side by side. On the four-line LCD the panels appear one at a time.

The shell can also run new commands written on the TEC-1G. A short Z80 program in this book illustrates the process, from editing the source in TED to assembling it with TAS and running it from the prompt. The [assembly language book](../ted/index.md) covers debugging with LIVE.

<a id="the-machine-for-these-lessons"></a>
<a id="chapters"></a>

## Getting started

[Installing Tecos](install.md) covers the extra RAM, the Tecos ROM and the microSD card. On a machine that displays the `A:WORK>` prompt, Tecos is running and [Help](../help/index.md) is available.

The four-line LCD and matrix keyboard are sufficient for the examples. [Choosing a console](console.md) describes the other displays and the serial terminal.

[The starter card](01-where-will-the-next-edit-go.md) introduces drives and volumes. Later chapters cover [volume management](../vol/index.md) and the [Commander file manager](../commander/index.md).
