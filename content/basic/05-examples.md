---
title: Two programs for the VDP
parent: BASIC
nav_order: 5
nav_group: Examples
---

# 5. Two programs for the VDP

Use a starter card with a VDP and matrix keyboard. In [Workbench](../workbench/01-which-machine-am-i-using.md), choose the VDP display. Type `cd basic` and press Enter. Both programs draw directly on the video display.

## BOUNCE

Type `basic bounce` and press `F5`. Tap A and D to move left and right, W and S to move up and down. Try the arrow keys too. Press Q to finish and look for your score. Hold `Ctrl+C` if you need to interrupt the game.

Press Space at `[Edit]`. Find line 640. Each time through the loop, `INKEY$` reads a character. Line 645 checks for either case of Q. Compare that with the [held key example](04-language.md#holding-a-key).

Change the words `THANKS FOR PLAYING` in line 710 to `GAME OVER`. Leave the quotation marks, score label and semicolon in place. Run again and quit with Q to see your new message. Press Space, then `F10`. Answer N if asked to save, so you leave the supplied listing intact.

## LIFE

Type `basic life` and press `F5`. Watch the pattern change from one generation to the next. Press R for a fresh field and Q to quit.

Return to the listing. In line 190 change `NEW FIELD` to `NEW BOARD`. Run it again. The legend changes, but R still starts a fresh field. Find the read of `INKEY$` at line 360 and follow the tests below it. Quit as before without saving.
