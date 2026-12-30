---
title: Installing Tecos
parent: Using Tecos
nav_order: 1
folio: 1
---

# 1. Installing Tecos

The standard TEC-1G has a Z80 processor, 32 KiB of RAM and the MON-3 ROM. For Tecos you’ll add another 32 KiB of RAM, replace the MON-3 ROM with the Tecos ROM and fit a microSD card containing the system programs.

You can use the four-line LCD and the matrix keyboard for everything in this chapter. The graphics LCD (GLCD) and video display processor (VDP) are optional. You can also use a [serial terminal](console.md#the-serial-terminal).

## Before you start

You’ll need a GPIO board with a microSD socket, a spare microSD card and a computer with a card reader. If you’re preparing the ROM yourself, you’ll also need a compatible ROM or EEPROM and a programmer that supports it. Keep the MON-3 ROM and your usual card so you can restore the original setup.

Open the [download page](https://workbench.tec-os.org/#/) on your computer. Choose **Tecos ROM (.bin)** to download `tecos.bin` (16,384 bytes). Choose **Starter card (.img)** to download `starter.img`. Keep both downloads on your computer.

## The board and the ROM

Switch off and disconnect power, including any backup supply. Photograph the original chip orientation, jumpers and switches. Check the [TEC-1G jumper photographs](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/Assembly/Jumpers%2BSwitches.md) against your board revision before moving anything.

Find the three memory sockets on the board. The [TEC-1G memory map](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/memmap.md) shows how the Z80 uses them.

| Socket | Memory | Installation |
| --- | --- | --- |
| U8 | 32 KiB of RAM | Leave the existing RAM in place. |
| U9 (EXPAND) | 32 KiB of extra RAM | Fit a 62256 or equivalent and set the [EXPAND jumpers](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/Assembly/Jumpers%2BSwitches.md#expand-jumpers) for 32 KiB. |
| U7 | 16 KiB of ROM at `C000h` to `FFFFh` | Replace the MON-3 ROM with the Tecos ROM. |

Tecos needs all 64 KiB of RAM. The Z80 sees one 16 KiB half of U9 at a time, at `8000h` to `BFFFh`. Tecos switches between the two halves as it runs.

If your Tecos ROM is already programmed, check the orientation of pin 1 and the jumper settings for that device, fit it in U7 and go to [Writing the starter card](#writing-the-starter-card).

## Programming the Tecos ROM

Check that the pin connections and supply voltage of the spare ROM match the U7 configuration. Select the exact part number in your programmer.

### Choosing the programmer offset

The Z80 reads the Tecos ROM starting at `C000h`. The programmer counts from the start of the chip. **Don’t load the binary at offset `C000h`.**

| Selected part of U7 | First byte in the programmer | Last byte |
| --- | --- | --- |
| Whole compatible 16 KiB device | `0000h` | `3FFFh` |
| Lower half of a 32 KiB device (A14 low) | `0000h` | `3FFFh` |
| Upper half of a 32 KiB device (A14 high) | `4000h` | `7FFFh` |

At RESET the first 2 KiB of the selected ROM also appear at `0000h`. The Z80 sees the jump to [Tecos cold boot](../tec-os/16-reset-and-boot.md) there. The EXPAND setting for U9 controls RAM separately.

1. Select the exact device in the programmer. Read it and save a full copy before erasing or writing anything. Keep the original monitor chip aside.
2. Load `tecos.bin` as raw binary at the offset for the bank you’ll select. Check the range in the buffer. If programming erases the whole chip, prepare and check the entire image first, including any half you need to retain.
3. Follow the device and programmer instructions for erasing and programming. Run **Verify** against the buffer. Stop if any byte differs.
4. With power disconnected, fit the verified chip in U7. Match pin 1 to the board guide and check every pin. Set the ROM jumpers for that device and select the programmed bank.

The monitor photographs show one configuration. Switch direction, A15 wiring on larger devices, adapters and programming voltages depend on the board and chip. If you can’t establish the bank or pin connections from your schematic and device data sheet, leave the monitor fitted until you can.

## Writing the starter card

The file `starter.img` contains the volume layout and all the files on the starter card. Write the image directly to the card. You don’t need to format the card first. Copying `starter.img` into a folder would leave Tecos unable to find the volumes.

**Writing the image erases the destination card.** Back up anything you want to keep. Disconnect other removable drives before inserting the spare card and check its capacity.

Use either of these programs on your computer.

- In [balenaEtcher](https://etcher.balena.io/), choose **Flash from file**, open `starter.img` and choose **Select target**.
- In [Raspberry Pi Imager](https://www.raspberrypi.com/documentation/computers/imager.html#write-an-image-file-from-your-computer), open the **OS** list, select **Use custom** at the bottom and open `starter.img`. Go to **Storage**.

Select the spare card. Check the device and capacity again before you start writing. If you’re unsure, remove the card and check which device disappears. Reinsert it and select it again.

Start the write and wait for verification to finish. Decline any offer to format or initialise the card. Eject it safely and insert it in the GPIO board with the TEC-1G switched off.

## First start

Check the [board settings](../tec-os/appendix-g-tec-1g.md) before reconnecting power. Select **FAST** with the 4 MHz oscillator, leave the keypad NMI jumper off and switch **Matrix** on for the matrix keyboard.

Switch on the TEC-1G without pressing the hexadecimal keypad. The Z80 starts Tecos from the ROM. Tecos loads the shell from the SD card. On a machine with the four-line LCD, look for the prompt `A:WORK>` on the bottom row. If you have a VDP, look on the video display first. With a GLCD and no VDP, the prompt appears on the GLCD.

When you see `A:WORK>`, Tecos is running and ready for a command. To follow the examples on the four-line LCD, type `con lcd` on the matrix keyboard and press `Enter`. You can now [look up a command](../help/index.md).

## Startup problems

- **Blank LCD.** Check any attached VDP or GLCD and the serial output. Switch off before checking Matrix, U7 seating, pin 1 and the bank selection. If MON-3 starts, check which ROM bank you selected.
- **`Tecos needs 64K RAM` on serial.** Disconnect power and check U9 and the EXPAND jumpers.
- **`No volume mounted`.** Record the error number. Check the card at `R retry>` and press `R`. At `Disk reset failed`, press Enter to retry. If it still fails, check the image and reader using the [board diagnostics](../tec-os/28-diagnose-the-machine.md).
- **No response.** Record the last message and press RESET. To restore the monitor, disconnect power first, refit the original chip and restore the photographed settings.
