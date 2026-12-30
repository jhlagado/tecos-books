---
title: TAS
has_children: true
nav_exclude: true
---

# Assembling with TAS

At the Tecos prompt, `tas sample` turns `SAMPLE.ASM` into a program you can run by typing `sample`. TAS reads the Z80 source in one pass. Alongside the `.COM` program it writes a `.TBG` file so you can follow the instructions by name in LIVE.

You can also choose a flat binary for MON 3 or another starting address, a relocatable `.SVC` driver or an Intel `.HEX` file.

If you’ve just finished [editing with TED](../ted/index.md), you’ve already run TAS from the editor. Here you’ll run it from the prompt. The first two chapters trace a change in the source through to the bytes TAS writes. In Chapter 3 you’ll rebuild TAS and compare it with the copy on the starter card. Chapter 4 lists the language rules and error messages.

## Chapters

1. [Program files, HEX output and bytes](program-files-hex-output-and-bytes.md)
2. [Labels, branches and build switches](labels-branches-and-build-switches.md)
3. [Rebuild TAS on the machine](rebuild-tas-on-the-machine.md)
4. [Directives, operators, limits and errors](directives-operators-limits-and-errors.md)
