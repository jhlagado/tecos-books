---
title: The tools
aside: false
sidebar: false
---

# The tools

Open [Workbench](https://workbench.tec-os.org/) with a new starter card.
You start on A:WORK. Your programs can go there. B:STORE is a second
place to keep files and C:SYSTEM holds the tools.

| Task | What to type | Where to read more |
| --- | --- | --- |
| Find a command | `help` or `help copy` | [Finding help](../help/index.md) |
| Browse both drives | `cmdr` | [Working in Commander](../commander/index.md) |
| Edit a text file | `ted notes.txt` | [Editing with TED](../ted/index.md) |
| Assemble a program | `cd asm` then `tas sample` | [Assembling with TAS](../tas/index.md) |
| Run a BASIC example | `cd basic` then `basic times`, then press `F5` | [BASIC on the TEC-1G](../basic/index.md) |
| Compile a saved BASIC listing | `basc b:trial` | [Build TRIAL.COM](../basc/01-which-version-did-i-build.md) |
| Open the LIVE example | `cd asm` then `live hello` | [Using LIVE](../live/index.md) |
| List the volumes | `vol` | [Managing volumes with VOL](../vol/index.md) |
| Pack the files on A into an archive on B | `zip b:work.zip a:` | `help zip` |

To return to your own files after visiting an example volume, leave the
program and type `cd work`.

## Change Tecos itself

The card also holds the sources of the ROM. Type `cd a:tecos-src` and then
`type readme.txt` for a first change to try. You edit one word with TED,
type `build` and wait about three minutes for your own ROM image.

BUILD makes `TECOS.ROM` but does not install it. The ROM in the board stays as
it is until you program a chip on a PC. Tecos is free software under the GNU
GPL, version 3 or later, so you can change it and share it with its sources.
[Build the ROM on the TEC-1G](../tec-os/27-build-the-rom-and-media.md#build-the-rom-on-the-tec-1g)
gives the steps.
