---
title: Power cycles and saved cards
parent: Workbench
nav_order: 3
nav_group: Getting started
---

# 3. Power cycles and saved cards

**Power cycle** clears the emulated machine's RAM and starts Tecos again with the same card. In this lesson you'll check a saved note and see how Workbench prepares the card for the display you last used.

## The saved note

Open **Cards** and duplicate **Practice** from the [image lesson](02-what-travels-in-an-image.md). Use the copy that still has `NOTE.TXT` on **A: WORK**. Give the duplicate an unused name such as **Power practice**, open it and choose **Run in emulator**. Check the card name in **Emulator** before continuing.

Click the display with the prompt. Type `type a:note.txt` and press `Enter`. On a four-line LCD, press `Space` if the listing pauses. Check the line against the note you saved. Choose **Power cycle**, wait for the new prompt and read the note again. When Workbench shows **Saved**, reload the page, check that the same practice card is in the emulator and read the note once more.

## The next display

Type `con vdp 40` and press `Enter` to use the 40-column display. Choose **Power cycle**. At the new prompt on the VDP, type `type c:startup.cmd` and press `Enter`. Tecos runs the commands in this file at startup. Look for `CON VDP 40` and `WELCOME`.

Enter `con lcd` and choose **Power cycle** again. Check for the prompt on the LCD. Workbench leaves out the display command when you start on the LCD because that’s the default.

To read the file on a wider screen, enter `con vdp 40`. Before another power cycle, enter `type c:startup.cmd`. You should see `WELCOME` without `CON VDP 40`. Changing displays moves the prompt immediately. Workbench updates the file at the next power cycle.

If you have a disposable copy with `C:STARTUP.CMD` already marked read-only, repeat the display change and power cycle on that copy. Open the **Serial** panel to read the Workbench notice and check the file again. Workbench leaves the protected file as it was, so the startup commands already on the card still apply.

## Installed tools

If you have a locally rebuilt `TED.COM`, upload it to **C: SYSTEM** on a disposable copy before running that copy. Set **Text** to **binary, as it is** and download the installed file as a baseline. After a power cycle and a page reload, download it in the same mode and compare the two files byte for byte. The same build should still be there. A tool you removed from the copy should still be absent. Workbench prepares the startup display without refreshing installed tools from the starter.

To try a newer release, choose **New starter card** in **Cards**. It adds a separate card, so you can keep the practice card and choose which files to copy across.

_Checked with starter 135 in Chromium at desktop and phone sizes, 28 December 2026. The installed tools check used a modified copy of TED._
