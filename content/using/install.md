---
title: Installing Tecos
parent: Using Tecos
nav_order: 1
folio: 1
---

# 1. Installing Tecos

A standard TEC-1G running Tecos needs another 32 KB of RAM in the EXPAND socket (U9), the Tecos ROM in place of MON-3 (U7), a matrix keyboard and a microSD card for the GPIO board. Leave the original 32 KB of RAM in U8. The built-in four-line LCD is sufficient.

## Downloads

1. On a computer with a card reader, open the [Workbench download page](https://workbench.tec-os.org/#/). Look for **Downloads** near the top of the page.
2. Choose **Tecos ROM (.bin)** to save [`tecos.bin`](https://workbench.tec-os.org/roms/tecos.bin) (16,384 bytes). This is the file for the EEPROM programmer.
3. Choose **Starter card (.img)** and wait for Workbench to prepare `starter.img`. This file contains the complete image for the microSD card.

## Programming the Tecos ROM

Use a spare EEPROM compatible with U7 to preserve the original MON-3 ROM.

Select the exact part number in the programmer. For a 16 KB device, load the file as a binary at offset `0000h`. The address `C000h` is where the Z80 reads the ROM. **Don’t use it as the programmer offset.**

For a 32 KB device, load the file at `0000h` for the lower half or `4000h` for the upper half. Select the same half on the board with A14.

Program the EEPROM and run the programmer’s **Verify** command.

## Writing the starter card

Insert a spare microSD card in the card reader.

**Writing the image erases the card.** Back up the contents first. Choose either of these programs to write the image.

- In [balenaEtcher](https://etcher.balena.io/), choose **Flash from file**, open `starter.img` and choose **Select target**.
- In [Raspberry Pi Imager](https://www.raspberrypi.com/documentation/computers/imager.html#write-an-image-file-from-your-computer), choose **Use custom** from the **OS** list, open `starter.img` and go to **Storage**.

Select the microSD card and check its capacity before writing. Wait for verification to finish. If the computer offers to format the card, decline and eject it safely.

## First start

Disconnect power from the TEC-1G, including any backup supply.

1. Fit a 32 KB RAM device such as a 62256 in U9. Check the [EXPAND settings](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/Assembly/Jumpers%2BSwitches.md#expand-jumpers). If they’re already set for 32 KB, leave them as they are.
2. Replace MON-3 with the Tecos ROM in U7. Match [pin 1](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/Assembly/Jumpers%2BSwitches.md#eprom---pin-1) to the socket marking.
3. Insert the microSD card in the GPIO board. Connect the matrix keyboard and turn on the **Matrix** switch in the CONFIG switch bank.

Switch on the TEC-1G. Look for `A:WORK>` on the four-line LCD. This is the shell prompt. The shell is ready to accept a command.

Type `help` and press `Enter` to open the [list of commands](../help/index.md). If the prompt doesn’t appear, check the [board settings](../tec-os/appendix-g-tec-1g.md) and [startup diagnostics](../tec-os/diagnose-the-machine.md).
