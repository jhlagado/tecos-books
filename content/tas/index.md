---
title: TAS
has_children: true
nav_exclude: true
---

# Assembling with TAS

At the Tecos prompt, `tas sample` turns `SAMPLE.ASM` into a program you can run by typing `sample`. TAS reads the Z80 source in one pass. Alongside the `.COM` program it writes a `.TBG` file so you can follow the instructions by name in LIVE.

You can also choose a flat binary for MON 3 or another starting address, a relocatable `.SVC` driver or an Intel `.HEX` file.

This manual is written for a Z80 programmer who can edit and save text files with TED or Commander. The first two chapters trace a change in a program through to the bytes TAS writes. In Chapter 3 you rebuild TAS, compare it with the shipped assembler and try a change you can reverse. Chapter 4 collects the language rules and error messages.

## Chapters

1. [Program files, HEX output and bytes](01-what-did-tas-make.md)
2. [Labels, branches and build switches](02-where-does-a-label-point.md)
3. [Rebuild TAS on the machine](03-rebuild-tas-on-the-machine.md)
4. [Directives, operators, limits and errors](04-reference.md)
