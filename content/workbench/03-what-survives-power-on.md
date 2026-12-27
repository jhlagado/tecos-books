---
title: What survives a power cycle?
parent: Workbench
nav_order: 3
nav_group: Getting started
---

# 3. What survives a power cycle?

**Power cycle** clears the emulated machine's RAM and starts Tecos again with the same card. In this lesson you'll check a saved note and see how Workbench prepares the card for the display you last used.

## The saved note

Open **Cards** and duplicate **Practice** from the [image lesson](02-what-travels-in-an-image.md). Use the copy that still has `NOTE.TXT` on **A: WORK**. Give the duplicate an unused name such as **Power practice**, open it and choose **Run in emulator**. Check the card name in **Emulator** before continuing.

Click the display with the prompt. Type `type a:note.txt` and press `Enter`. On a four-line LCD, press `Space` if the listing pauses. Check the line against the note you saved. Choose **Power cycle**, wait for the new prompt and read the note again. When Workbench shows **Saved**, reload the page, check that the same practice card is in the emulator and read the note once more.

## The next display

At the prompt, type `con vdp 40`. Choose **Power cycle** and see where the new prompt appears. At that prompt, type `type c:startup.cmd` and look for `CON VDP 40` and `WELCOME`.

Now type `con lcd` and power-cycle again. The new prompt should appear on the LCD. Type `con vdp 40` to give yourself more room to read and, before another power cycle, type `type c:startup.cmd` again. Look for `WELCOME` again and check that the VDP line has gone. Workbench removes the display command for an LCD start because the LCD is the default. Switching to the VDP at the prompt lets you read the file there. Workbench prepares the startup file for the new display on the next power cycle.

If you have a disposable copy with `C:STARTUP.CMD` already marked read-only, repeat the display change and power cycle on that copy. Open the **Serial** panel to read the Workbench notice and check the file again. Workbench leaves the protected file as it was, so the startup commands already on the card still apply.

## Installed tools

If you have a locally rebuilt `TED.COM`, upload it to **C: SYSTEM** on a disposable copy before running that copy. Set **Text** to **binary, as it is** and download the installed file as a baseline. After a power cycle and a page reload, download it in the same mode and compare the two files byte for byte. The same build should still be there. A tool you removed from the copy should still be absent. Workbench prepares the startup display without refreshing installed tools from the starter.

To try a newer release, choose **New starter card** in **Cards**. It adds a separate card, so you can keep the practice card and choose which files to copy across.

_Checked in desktop Chromium with Workbench c562e12 and starter 128. The persistence check used a modified copy of TED. A local rebuild and physical card remain untested._
