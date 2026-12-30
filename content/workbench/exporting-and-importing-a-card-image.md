---
title: Exporting and importing a card image
parent: Workbench
nav_order: 2
nav_group: Getting started
---

# 2. Exporting and importing a card image

In the [first lesson](cards-displays-and-the-keyboard.md) you found a file on the starter card. This time you'll put a note on a duplicate, export the whole card as an image file and import it back into Workbench. The note gives you something to look for when you open the imported card.

## A practice card

Open **Cards** and find the card you used in the first lesson. Open the three-dot menu on its row and choose **Duplicate**. On the duplicate's row, choose **Rename…** and give it an unused name such as **Practice**. Choose **Save**. Leave the starter card in the library.

In a text editor on your computer, save a plain text file named `PRACTICE.TXT` with the line `This note is saved on the practice card.` Open **Practice** by clicking its name, select **A: WORK** and leave **Text** set to **text or binary, by file**. Choose **Upload…**, pick `PRACTICE.TXT` and confirm that it appears in the **WORK** file list. You can complete this whole exercise from **Cards** and **Card** while the emulator stays on the starter card.

## An export and an import

On the **Practice** card page, choose **Export image**. Keep the downloaded `Practice.img` on your computer. The image holds the card's volumes and their files together, including your note on **WORK** and the supplied assembly files on **ASM**. The download gives you a copy you can keep outside the browser's card library.

Return to **Cards**, choose **Import image…** and select the downloaded image. Look for **Practice 2**. If that name is taken, Workbench uses the first available number. Make a note of the new name before you open either copy. Open the new entry. On **A: WORK**, tick the box beside `PRACTICE.TXT`, choose **Download** and open the downloaded note in your text editor. Check that it contains the line you saved. On **ASM**, find `SAMPLE.ASM` to see that the other volume came across too.

## Two independent copies

Delete the note from the imported copy and check the original.

1. Return to **Cards** and check that **Practice** still holds `PRACTICE.TXT` on **A: WORK**.
2. Open the imported card. Check the name at the top of the page before you continue. In this example it’s **Practice 2**.
3. Select **A: WORK**, tick only `PRACTICE.TXT` and choose **Delete…**. Check that the question names `PRACTICE.TXT` and choose **Delete**.
4. Return to **Cards** and open each practice card in turn. The note is gone from **Practice 2** and still there on **Practice**.

The exported `Practice.img` on your computer still contains the note. You can import it again to recover the card as it was when you exported it.

## The ROM file

The card image contains the files on the card. The program that starts the TEC-1G comes separately in a ROM file. For a physical board, [install Tecos on a TEC-1G](../workbench/rom-and-starter-card-downloads.md) using **Tecos ROM (.bin)** and **Starter card (.img)** on **Cards**. You can also choose **Card → Download Tecos ROM** to save `tecos.bin` on your computer. You can do this without opening a card. The download always gives you the supplied ROM, even if you used **Load ROM…** to try your own build. A fresh starter card includes the matching assembly source on [TECOS-SRC](../tec-os/build-the-rom-and-media.md).

Next, [check what survives a power cycle](power-cycles-and-saved-cards.md).
