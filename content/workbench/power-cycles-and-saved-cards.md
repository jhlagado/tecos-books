---
title: Power cycles and saved cards
parent: Workbench
nav_order: 3
nav_group: Getting started
---

# 3. Power cycles and saved cards

In **Emulator**, **Reset** restarts the machine with its working memory (RAM) and card intact. **Power cycle** clears RAM and starts Tecos again with the same card. In this lesson you'll check a saved note and see how Workbench prepares the card for the display you last used.

## The saved note

Open **Cards** and duplicate **Practice** from the [image lesson](exporting-and-importing-a-card-image.md). Use the copy that still has `PRACTICE.TXT` on **A: WORK**. Give the duplicate an unused name such as **Power practice**, open it and choose **Run in emulator**. Check the card name in **Emulator** before continuing.

Click the display with the prompt. If the prompt is on a larger display, enter `con lcd` first. Type `type a:note.txt` and press `Enter`. On a four-line LCD, press `Space` if the listing pauses. Check the line against the note you saved. Choose **Power cycle**, wait for the new prompt and read the note again. When Workbench shows **Saved**, reload the page, check that the same practice card is in the emulator and read the note once more.

## The startup display

When Tecos starts, it runs the commands in `C:STARTUP.CMD`. A `con` command moves the prompt straight away. Workbench records your choice in the startup file when you choose **Power cycle**. For the LCD, the default display, it leaves out the `con` command.

1. Enter `con vdp 40` and wait for the prompt on the 40-column video display. Choose **Power cycle**. You’ve just started on the VDP, so expect `CON VDP 40` followed by `WELCOME`. Enter `type c:startup.cmd` to check.
2. Enter `con lcd`. Wait for the prompt on the LCD and choose **Power cycle**. Check that Tecos starts on the LCD.
3. Enter `con vdp 40` so you can read the file on the wider display. Leave the machine running. The last start was on the LCD, so you should still find `WELCOME` alone. Enter `type c:startup.cmd` to check.

Return to the four-line display with `con lcd`. Keep **Power practice** for experiments. To return to your programs, open **Cards** and select the card you used for the opening lessons.

## Keyboard and display problems

| What you see | What to do |
| --- | --- |
| The page scrolls when you press an arrow key | Click inside the display. On a wide screen, check for **Keys: TEC-1G**. |
| Only a display name and the **console** badge appear | Click the name to open the display. |
| The prompt stays on another display | Click inside the console and type `con lcd`, `con glcd` or `con vdp 40`. Press `Enter`. |
| The phone keyboard is missing | Tap inside the display. Use the touch keypad for function keys and arrows. |
