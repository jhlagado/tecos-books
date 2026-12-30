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
| Run a BASIC example | `cd basic` then `basic times`, then press `Fn+5` | [Tecos BASIC](../basic/index.md) |
| Compile `TRIAL.BAS` after saving it on `B:STORE` | `basc b:trial` | [Build TRIAL.COM](../basc/compiling-a-listing-into-a-command.md) |
| Open the LIVE example | `cd asm` then `live hello` | [Editing and debugging with LIVE](../live/index.md) |
| List the volumes | `vol` | [Managing volumes with VOL](../vol/index.md) |
| Copy the files on `A:` into a ZIP archive on `B:` | `zip b:work.zip a:` | [ZIP and UNZIP](#copying-a-volume) |
| Send TIMES.BAS to a PC after unpacking it | `xfer send times.bas` | [XFER](#one-file-over-the-serial-line) |

## Archives and serial transfers

### Copying a volume

Use a fresh starter card for this exercise. Type `dir` and `dir b:` to check that WORK and STORE are empty. You’ll pack the supplied BASIC files into one archive on STORE and unpack them on WORK.

```text
cd a:basic
dir
zip b:lessons.zip a:
cd a:work
unzip b:lessons.zip a:
dir
```

On the board display, look for `Unzip complete`. On serial, wait for the prompt. Check that every file in the first listing appears in the second.

Repeat the UNZIP command. UNZIP checks all the names before extracting anything. If a file already exists, you’ll see `File already exists` on the board display. On serial, use `dir` again to check the files. Keep the originals and choose an empty destination for the next copy.

ZIP includes complete 128-byte CP/M records. A PC may show extra padding at the end of an extracted file. Keep the original byte count if you need the exact length.

### One file over the serial line

Use the matrix keyboard and character LCD on a 4 MHz board. Connect the [serial terminal](../tec-os/appendix-g-tec-1g.md) on the PC at 4800 baud, eight data bits, no parity, two stop bits and no flow control. Select XMODEM-CRC with 128-byte blocks and disable text conversion. XMODEM-1K won’t work.

1. At `A:WORK>` type `xfer send times.bas`. When the LCD indicates it’s ready, choose **Receive** in the PC terminal and save to a new file. Wait for `Transfer complete`.
2. Type `xfer receive back.bas`. Use a new name. At `Ready to receive`, choose **Send** in the terminal and select the file you just saved.
3. Wait for completion, then type `type back.bas`. Compare the lines with `type times.bas`. XFER also transfers whole records.

Press Esc to cancel. If the transfer stops partway through, check for a temporary file such as `XFER0.$$$` before trying again. Keep your original until you’ve checked the copy.

## Building a Tecos ROM

The starter card includes the source code for the ROM. Type `cd a:tecos-src`
and then `type readme.txt`. The first example shows you how to change one
word with TED. Type `build` to assemble the ROM. After about three minutes
you’ll find `TECOS.ROM` on the same volume.

You can [try the new ROM in Workbench](../tec-os/build-the-rom-and-media.md#try-the-change-in-workbench).
Building the file leaves the ROM chip in your TEC-1G unchanged.

Tecos is free software. You can change it and share it with its source
code under the GNU GPL, version 3 or later.
