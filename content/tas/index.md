---
title: TAS
has_children: true
nav_exclude: true
---

# Assembling with TAS

TAS is the one-pass Z80 assembler for Tecos on the TEC-1G. It runs directly on the machine from the prompt and turns Z80 assembly source into runnable `.COM` programs, flat binaries for MON 3 or other origins, relocatable `.SVC` drivers and Intel `.HEX` files, together with `.TBG` symbol files for `LIVE`.

This manual is written for a Z80 programmer who can edit and save text files with TED or Commander. The first two chapters trace a change in a program through to the bytes TAS writes. In Chapter 3 you rebuild TAS, compare it with the shipped assembler and try a change you can reverse. Chapter 4 collects the language rules and error messages.

## Chapters

1. [Program files, HEX output and bytes](01-what-did-tas-make.md)
2. [Labels, branches and build switches](02-where-does-a-label-point.md)
3. [Rebuild TAS on the machine](03-rebuild-tas-on-the-machine.md)
4. [Directives, operators, limits and errors](04-reference.md)
