---
title: Installing Tecos on a TEC-1G
parent: Workbench
nav_order: 4
nav_group: Getting started
---

# 4. Installing Tecos on a TEC-1G

The Z80 starts Tecos from the ROM in U7. Tecos then reads the shell and programs from a microSD card on the GPIO board. Keep your monitor ROM and your usual card intact. Use a spare ROM and a spare card so you can put the machine back as it was.

Open [Cards in Workbench](https://workbench.tec-os.org/#/). Choose **Tecos ROM (.bin)** to download `tecos.bin` (16,384 bytes). Choose **Starter card (.img)** to download `starter.img`. You can also get the binary from **Card → Download Tecos ROM**. Keep both downloads on your computer.

## The board and the ROM

Switch off and disconnect power, including any backup supply. Photograph the original chip orientation, jumpers and switches. Check the [TEC-1G jumper photographs](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/Assembly/Jumpers%2BSwitches.md) against your board revision before moving anything.

You need 32 KiB of RAM in U8 and another 32 KiB in U9. Check the EXPAND jumpers for the U9 chip. On a standard monitor build U9 may be empty. Use a spare ROM or EEPROM whose pinout and supply match the U7 configuration and whose exact part number your programmer supports. Pin count alone won’t tell you this.

### Choosing the programmer offset

The [TEC-1G memory map](https://github.com/MarkJelic/TEC-1G/blob/main/Documentation/memmap.md) places U7 at CPU addresses `C000h` to `FFFFh`. The programmer counts from the start of the chip. **Don’t load the binary at offset `C000h`.**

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

**Writing the image erases the destination card.** Back up the whole card first if you need anything on it. Disconnect other removable drives to reduce the chance of choosing the wrong one.

1. Insert the spare card in the computer. Check which device appeared and note its capacity.
2. In [balenaEtcher](https://etcher.balena.io/), choose **Flash from file** and open `starter.img`. The image contains the entire Tecos volume layout. Copying it into a folder won’t work.
3. Choose **Select target**. Match the reader and capacity to the card you just inserted. If in doubt, remove the card and see which device disappears. Reinsert it and check again before selecting **Flash!**.
4. Wait for writing and validation to finish successfully. Cancel any offer to format or initialise the card. Eject it safely and fit it to the unpowered board.

## First start

Check the [Tecos board settings](../tec-os/appendix-g-tec-1g.md) before reconnecting power. On the starter card, [TECOS-SRC](../tec-os/27-build-the-rom-and-media.md) contains the reset routine `RSTENT` in `BOOT.ASM` and the console selection routine `CONINIT` in `CONSOLE.ASM`.

Set **FAST** with the 4 MHz oscillator and leave the keypad NMI jumper off. With the matrix keyboard and character LCD, switch **Matrix** on. For serial, switch it off and connect a terminal at 4800 baud, eight data bits, no parity and two stop bits. Leave the hex keypad alone at startup.

Switch on. Look for `A:WORK>` on the selected display. Type `cd` and press Enter to list the volumes. Type `dir c:` to see the system programs. You can now follow [Using Tecos](../using/index.md).

- **Blank LCD.** Check any attached VDP or GLCD and the serial output. Switch off before checking Matrix, U7 seating, pin 1 and the bank selection. If MON-3 starts, check which ROM bank you selected.
- **`Tecos needs 64K RAM` on serial.** Disconnect power and check U9 and the EXPAND jumpers.
- **`No volume mounted`.** Record the error number. Check the card at `R retry>` and press `R`. At `Disk reset failed`, press Enter to retry. If it still fails, check the image and reader using the [board diagnostics](../tec-os/28-diagnose-the-machine.md).
- **No response.** Record the last message and press RESET. To restore the monitor, disconnect power first, refit the original chip and restore the photographed settings.
