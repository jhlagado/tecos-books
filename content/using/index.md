---
title: Using Tecos
has_children: true
nav_exclude: true
---

# Using Tecos

In three lessons you’ll copy a BASIC program, run it, change it and save your version. Then you’ll switch the machine off and recover the program from a backup. Chapter 4 is a reference for the commands and keys.

## The machine for these lessons

On a physical TEC-1G, follow the [installation guide](../workbench/04-install-tecos.md) first if you need a ROM or a starter card.

You can do all three lessons in [Workbench](https://workbench.tec-os.org/) in your browser. If you’ve just made a starter card from the library instructions, keep it in **Emulator**. Otherwise, save any work, go to **Cards** and choose **New starter card**. Workbench starts the machine with the new card and the matrix keyboard already enabled. Note the card name at the top of **Emulator** so you can find it again.

The **Emulator** view shows the running machine. **Power cycle** restarts it with the same card. Save any changes before restarting. Click the display showing `A:WORK>`. If the prompt is on a larger screen, type `con lcd` and press `Enter`. Click the four-line LCD. The [Workbench keyboard lesson](../workbench/01-which-machine-am-i-using.md) shows how to get the keys back if you click elsewhere.

On a physical TEC-1G, insert a fresh starter card, turn the Matrix switch on and switch on the machine. Use the 20-column, four-line LCD and the matrix keyboard.

## The keys

Press `Enter` after each command. Tecos accepts upper and lower case and displays file names in upper case. Hold `Ctrl` while you press a letter or an arrow. In the BASIC editor, `Ctrl+Right` moves to the end of a line and `Ctrl+Left` to its start.

In Workbench, press the function key in the first column. On a phone, tap it on the keypad beside the displays. On the TEC-1G matrix keyboard, hold `Fn` and press the digit in the second column.

| Workbench | Matrix keyboard | In BASIC |
| --- | --- | --- |
| `F1` | `Fn+1` | Help |
| `F5` | `Fn+5` | Run |
| `F10` | `Fn+0` | Quit |

<a id="chapters"></a>

## First steps

1. [Drives, volumes and the prompt](01-where-will-the-next-edit-go.md)
2. [A program of your own](02-a-program-of-your-own.md)
3. [Tomorrow's session](03-tomorrows-session.md)
4. [First-session reference](04-reference.md)

## Cards, commands and files

[Workbench and the SD card](../workbench/index.md) covers the keyboard, displays and saved cards. It also includes [installation on a TEC-1G](../workbench/04-install-tecos.md).

Use [HELP](../help/index.md) to look up a command on the machine. In [At the Tecos prompt](../shell/index.md) you’ll give commands to copy and move files. In [Working in Commander](../commander/index.md) you’ll do the same jobs by choosing files in two panels.

Once you’ve made a spare card, follow [Managing volumes with VOL](../vol/index.md) to create, rename and remove volumes on that copy.
