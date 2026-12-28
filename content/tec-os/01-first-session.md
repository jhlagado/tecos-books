---
title: First session
parent: Tecos
nav_order: 1
nav_group: "Using the machine"
---

# 1. First session

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

[Using Tecos](../using/index.md) is the first lesson on the machine. It
starts at the prompt and ends with a program you can switch off and find
again tomorrow. This chapter gives the facts underneath that lesson that
the rest of this book relies on.

## The first prompt

Power on with the Tecos ROM fitted and a starter card in the socket.
The ROM starts its own console, mounts the card's volumes and loads
`C:SHELL.COM`. The shell runs the card's startup file, prints a greeting
and waits for a command. On a board with a VDP and the Matrix switch on,
the screen looks like this.

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs --board vdp --screen. The VDP's 40-column screen; empty bottom rows omitted. -->
```text
Tecos 0.1 HELP CMDR
B:STORE C:SYSTEM
46080 bytes free  CD
A:WORK>
```

A *volume* is a disk's worth of files. A: holds WORK and B: holds STORE.
Both are empty on a new card. C: always holds SYSTEM, with the shell and
the programs. The prompt `A:WORK>` names the *current drive* and its
volume. A file name without a drive letter means the current drive.

Nine more volumes hold the examples and the source of the programs.
`CD` lists them all. `CD ASM` puts the assembly examples on the current
drive. [Drives and user areas](05-drives-and-user-areas.md) explains the
rules.

## Where a program comes from

The commands `DIR`, `COPY`, `DEL` and the others in
[Appendix J](appendix-j-command-reference.md) are part of the shell.
Anything else you type is a file. Tecos looks for it on the current drive
and then on SYSTEM, so `TED`, `TAS`, `BASIC`, `LIVE` and `CMDR` work from
any volume.

This run assembles the supplied SAMPLE program and starts it. It uses the
serial terminal so that the whole exchange stays visible.

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs 'CD ASM' 'TAS SAMPLE' SAMPLE 'DIR SAMPLE.*'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP CMDR
B:STORE C:SYSTEM
47062 bytes free  CD
A:WORK>CD ASM
A:ASM>TAS SAMPLE
SAMPLE.COM written

A:ASM>SAMPLE
Hello from Tecos.
Screen: 0 by 0
Back to the prompt.

A:ASM>DIR SAMPLE.*
SAMPLE.ASM      4480
SAMPLE.TBG      2048
SAMPLE.COM       384
3 files, 6912 bytes
1900544 free on A:ASM
A:ASM>
```

TAS wrote `SAMPLE.COM`, the program, and `SAMPLE.TBG`, the symbol file
that LIVE reads. `TAS` was found on SYSTEM and `SAMPLE` on the current
drive.

## What is safe to switch off

A finished command has closed its files. Tecos can still hold recently
written blocks in memory for a moment, and it writes them while it waits
at the prompt. Wait for the prompt, and if you have seen `Write pending`,
wait for `Cache clear` as well.

An editor's text is separate. TED, BASIC and LIVE hold your changes in
memory until you save them. Save and leave the program before you switch
off, reset or take the card out.
[Chapter 19](19-cache-and-persistence.md) follows a write from the
program to the card.

## Where to go next

| Task | Book |
| --- | --- |
| The first lesson on the machine | [Using Tecos](../using/index.md) |
| Commands, patterns, chains and scripts | [At the Tecos prompt](../shell/index.md) |
| Two file panes and function keys | [Working in Commander](../commander/index.md) |
| The machine in a browser | [Workbench and the SD card](../workbench/index.md) |
| A MON-3 program under Tecos | [Drives and user areas](05-drives-and-user-areas.md) |
