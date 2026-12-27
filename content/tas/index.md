---
title: TAS
has_children: true
nav_exclude: true
---

# Assembling with TAS

TAS is the one-pass Z80 assembler for Tecos on the TEC-1G. It runs directly on the machine from the prompt and turns Z80 assembly source into runnable `.COM` programs, flat binaries for MON 3 or other origins, relocatable `.SVC` drivers and Intel `.HEX` files, together with `.TBG` symbol files for `LIVE`.

This manual is written for a Z80 programmer who can edit and save text files with TED or Commander. Every chapter starts from a complete runnable program, makes one predictable change and checks the resulting bytes or output on the machine. The final chapter rebuilds `TAS.COM` itself from `TAS-SRC` and proves byte-for-byte identity with the shipped assembler.

## Chapters

1. [What did TAS make?](01-what-did-tas-make.md)
2. [Where does a label point?](02-where-does-a-label-point.md)
3. [Rebuild TAS on the machine](03-rebuild-tas-on-the-machine.md)
4. [Directives, operators, limits and errors](04-reference.md)
