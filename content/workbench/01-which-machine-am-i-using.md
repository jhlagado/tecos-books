---
title: Cards, displays and the keyboard
parent: Workbench
nav_order: 1
nav_group: Getting started
---

# 1. Cards, displays and the keyboard

Open [Workbench](https://workbench.tec-os.org/). You'll use three views of the same setup. **Cards** lists the SD card images saved in this browser. A **Card** page shows the volumes and files on one image. **Emulator** shows the running TEC-1G and names the card it is using.

## A fresh starter card

On a first visit, Workbench makes a starter card for you. Go straight to the card selector in **Emulator**.

If you already have cards, save any work in the running program and return to the Tecos prompt. Open **Cards** and choose **New starter card**. Workbench adds a separate card with the current set of programs and opens it in **Emulator**. The earlier cards stay in **Cards** with their own files. If the emulator asks about unsaved changes on the previous card, choose **Keep it in** and finish saving before switching.

Read the name on the card selector at the top of **Emulator**. It might be **Starter card 2** if you already had a **Starter card**. Use that name to find the same card in **Cards**. Select the card by name, choose the **ASM** volume and find `SAMPLE.ASM`. You can check the file list here without running any Tecos commands. Return to the running machine with **Go to the emulator**.

## The console and the keyboard

Find the Tecos prompt on the LCD, GLCD or VDP. Where a display has a folding header, the **console** badge marks the one Tecos is using. Click the display with the prompt. On a wide screen the keyboard indicator should read **Keys: TEC-1G**. On a phone, tap the display to bring up the phone keyboard. The touch keypad beside the displays supplies extra keys, including arrows, function keys, **Ctrl** and **Shift**.

Clicking any display sends your keystrokes to the TEC-1G. The prompt stays where it was until you change the console. To choose where Tecos prints, type `con lcd` and press `Enter`, then look for the prompt on the four-line LCD. Type `dir c:zip.com` and press `Enter` to confirm `ZIP.COM` on the **SYSTEM** volume. You can then try `con vdp` to move the console to the VDP and `con glcd` to use the GLCD, pressing `Enter` after each command.

Next, [export a copy of the card and bring it back](02-what-travels-in-an-image.md).

_Checked with starter 135 in Chromium at desktop and phone sizes, 28 December 2026. The phone check used emulated touch and text entry._
