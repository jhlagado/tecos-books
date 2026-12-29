---
title: The tools
aside: false
sidebar: false
---

# The tools

Open [Workbench](https://workbench.tec-os.org/) with a new starter card.
At the `A:WORK>` prompt you can save files on `A:WORK` and keep a second
copy on `B:STORE`. The programs listed below are on `C:SYSTEM`.

Start each example at `A:WORK>`. Press `Enter` after each command.
If you used `cd` to switch to an example volume, quit the program and
type `cd work` to return to your files.

| Task | Command | Guide |
| --- | --- | --- |
| Find a command | `help` or `help copy` | [Finding help](../help/index.md) |
| Browse files in two panels | `cmdr` | [Working in Commander](../commander/index.md) |
| Edit a text file | `ted notes.txt` | [Editing with TED](../ted/index.md) |
| Assemble a program | `cd asm` then `tas sample` | [Assembling with TAS](../tas/index.md) |
| Run a BASIC example | `cd basic` then `basic times`, then press `F5` | [BASIC on the TEC-1G](../basic/index.md) |
| Compile `TRIAL.BAS` after saving it on `B:STORE` | `basc b:trial` | [Build TRIAL.COM](../basc/01-which-version-did-i-build.md) |
| Open the LIVE example | `cd asm` then `live hello` | [Using LIVE](../live/index.md) |
| List the volumes | `vol` | [Managing volumes with VOL](../vol/index.md) |
| Copy the files on `A:` into a ZIP archive on `B:` | `zip b:work.zip a:` | `help zip` |

## Building a Tecos ROM

The starter card includes the source code for the ROM. Type `cd a:tecos-src`
and then `type readme.txt`. The first example shows you how to change one
word with TED. Type `build` to assemble the ROM. After about three minutes
you’ll find `TECOS.ROM` on the same volume.

You can [try the new ROM in Workbench](../tec-os/27-build-the-rom-and-media.md#try-the-change-in-workbench).
Building the file leaves the ROM chip in your TEC-1G unchanged.

Tecos is free software. You can change it and share it with its source
code under the GNU GPL, version 3 or later.
