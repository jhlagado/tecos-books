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

If you’ve just recovered `TIMES.BAS`, keep that card open and go straight to the selector.

If you want a separate practice card, save any work in the running program and return to the Tecos prompt. Open **Cards** and choose **New starter card**. Workbench adds a separate card with the current set of programs and opens it in **Emulator**. The earlier cards stay in **Cards** with their own files. If the emulator asks about unsaved changes on the previous card, choose **Keep it in** and finish saving before switching.

Read the name on the card selector at the top of **Emulator**. It might be **Starter card 2** if you already had a **Starter card**. Use that name to find the same card in **Cards**. Select the card by name, choose the **ASM** volume and find `SAMPLE.ASM`. You can check the file list here without running any Tecos commands. Return to the running machine with **Go to the emulator**.

## The console and the keyboard

The **console** is the display where Tecos prints the prompt and your commands. Look for `A:WORK>` on one of three displays. The **LCD** shows four lines of 20 characters. The **GLCD** is a small graphics screen. The **VDP** is the larger video display where the prompt first appears. If you see only a display’s name and the **console** badge, click the name to open it.

Click inside the display. On a wide screen, check for **Keys: TEC-1G**. If you see **Keys: page** after using a menu, click inside the display again before typing. On a phone, tap the display to bring up the keyboard. The touch keypad supplies extra keys, including arrows, function keys, **Ctrl** and **Shift**.

Clicking a display sends keystrokes to the machine. To move the prompt, type `con lcd` and press `Enter`. Look for `A:WORK>` on the four-line LCD. Type `dir c:zip.com` and press `Enter` to check for `ZIP.COM` on the **SYSTEM** volume.

Try `con vdp` to move the prompt to the video display, then `con glcd` to move it to the graphics screen. Finish with `con lcd`. Press `Enter` after each command.

Next, [export a copy of the card and bring it back](02-what-travels-in-an-image.md).
