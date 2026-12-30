---
title: The starter card
parent: Using Tecos
nav_order: 3
folio: 3
---

# 3. The starter card

The starter card has twelve volumes. Three are available as soon as you switch on. You’ll start on WORK, look through the examples on ASM and find the programs on SYSTEM.

## The prompt

With the matrix keyboard enabled, a fresh starter card opens with this greeting on the four-line LCD.

```text
Tecos 0.1
For help, type HELP.
47062 bytes free
A:WORK>
```

The amount of free memory depends on the display and other devices in use. The last line is the **prompt**. Tecos uses drive letters as short names for the volumes you’re working with. At `A:WORK>`, drive A refers to the volume called WORK. The shell uses this drive unless you specify another one. Type `dir` and press `Enter`. Leave out the prompt.

<a id="an-empty-work-area"></a>

![The WORK prompt before and after DIR on the four-line LCD.](/images/sessions/work-dir.svg)

The line `0 files, 0 B` tells you that WORK contains no files. The free space below it is room for files on WORK. The figure you saw at startup was the space in memory for running a program.

## Three drives

You can use three volumes at once, one on each drive. Giving a volume a drive letter is called **mounting** it.

| Drive at startup | Volume | Contents |
| --- | --- | --- |
| `A:` | WORK | Space for your own files |
| `B:` | STORE | A second empty volume for copies or another project |
| `C:` | SYSTEM | The shell, editors and other programs |

Type `b:`. The prompt changes to `B:STORE>`. Type `a:` to return to WORK. Changing the current drive leaves all three volumes in place.

## The other volumes

Type `cd` on its own. On the four-line LCD the list fills three screens. Press `Space` to see the second screen and press it again to see the last one.

![Three screens from the CD command on the four-line LCD.](/images/sessions/using-cd.svg)

The letters beside WORK, STORE and SYSTEM show which drives hold them. The size beside each name is the capacity of that volume. One MiB is 1,048,576 bytes.

On the four-line LCD, `BASIC-SRC` scrolls off the top as the prompt returns. You can check it separately with `vol basic-src`. Here are all nine volumes you can put on A or B in place of WORK or STORE.

| Volume | Contents |
| --- | --- |
| ASM | Z80 assembly examples, including `SAMPLE.ASM` and the ready-to-run `HELLO.COM` |
| BASIC | BASIC programs and the room descriptions for Caverns |
| CMDR-SRC | Source for Commander, the file manager |
| TED-SRC | Source for TED, the text editor |
| TAS-SRC | Source for TAS, the Z80 assembler |
| BASIC-SRC | Source for the BASIC editor, interpreter and compiler |
| UTIL-SRC | Source for the utilities |
| LIVE-SRC | Source for the LIVE assembly and debugging tools |
| TECOS-SRC | Source for the operating system |

Try `vol asm`. You can see the file count and free space on ASM even though it has no drive letter. Type `vol` to see the whole card. Use [VOL](../vol/index.md) when you need to create, rename or remove a volume.

## The assembly examples

You can look through the examples without leaving WORK. Put the ASM volume on drive B and list the assembly language files.

```text
cd b:asm
dir b:*.asm
```

The first command changes the volume on B. Your files on STORE stay on the card. In the second command the star matches any name, so you see all the files ending in `.ASM`.

Look for `SAMPLE.ASM`. Type `type b:sample.asm` to read it. Press `Esc` when you’ve seen enough. Type `cd b:store` to put STORE back on B.

## The tools on SYSTEM

Drive C always holds SYSTEM. Type `dir /w c:*.com` to see the program names without their sizes. A file ending in `.COM` contains a program you can run by typing its name. For example, `ted` starts `TED.COM`.

The shell handles commands such as `dir` and `type` itself. For other names it looks for a program on the current drive and then on C. That’s how you can start TED from an empty WORK volume.

You’re already running `SHELL.COM`. Here are the main tools you can start from its prompt.

| Command | Use |
| --- | --- |
| `help` | Look up a command or a key |
| `vol` | Inspect the volumes and manage space on the card |
| `cmdr` | Browse files and copy them between two panels |
| `ted` | Write and edit text |
| `hex` | Inspect the bytes in a file |
| `basic` | Edit and run a BASIC program |
| `basc` | Compile a BASIC program into a `.COM` file |
| `tas` | Assemble Z80 source into machine code |
| `livex` | Recover an assembly listing from a saved LIVE project |

Type `dir c:` for the full directory. You’ll also see files that the programs use. For example, `CMDR.EXT` lists the programs Commander opens for different file types. The commands in its menu are in `CMDR.MNU`.

Enter `type c:startup.cmd` to see the commands the shell runs when Tecos starts. The `.SVC` files provide services such as support for the video display. Type `services` to list the services in memory. On a machine with just the character LCD you may go straight back to the prompt.

<a id="commander"></a>

Before you go on, check that `cd a:` shows WORK and `cd b:` shows STORE. If the prompt says `B:STORE>`, type `a:`.
