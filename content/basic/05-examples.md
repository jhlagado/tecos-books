---
title: Two programs for the VDP
parent: BASIC
nav_order: 5
folio: 4
nav_group: Examples
---

# 4. Two programs for the VDP {#_5-two-programs-for-the-vdp}

Both programs draw on the video display. In [Workbench](../workbench/01-which-machine-am-i-using.md), choose the VDP and enable the matrix keyboard. At the Tecos prompt type `cd basic` and press `Enter`.

Check the first line of each listing. If it begins with a line number, your card has the earlier version. The keys and the changes to the messages below work in both versions. The explanations of `do` and `loop` refer to the newer listings.

## BOUNCE

Type `basic bounce` and press `F5`. Tap A and D to move left and right, W and S to move up and down. Try the arrow keys too. Press Q to finish and look for your score. Hold `Ctrl+C` if you need to interrupt the game.

Press `Space` at `[Edit]`. In the numbered version, find the keyboard test at line 640. In the newer version, look near the end of the main loop for these two lines.

```basic
  Ch$=inkey$
  if Ch$="" then continue do
```

The balls keep moving even when you leave the keyboard alone. Each time round the loop, the program moves the balls before it reads the keyboard. If there’s no key waiting, `inkey$` gives an empty string. The [continue do statement](loops.md#checking-each-price) skips the steering instructions and starts the next frame.

Find the line that prints `THANKS FOR PLAYING. SCORE` after the main loop (line 710 in the numbered version). Change `THANKS FOR PLAYING` to `GAME OVER`. Leave the rest of the line in place. Press `F5` and quit with Q to see your new message and score. Press `Space`, then `F10`. Answer N if asked to save so you keep the original listing.

## LIFE

Type `basic life` and press `F5`. Watch the generation count as the pattern changes. Press R to start a fresh field. The count starts again. Press Q to quit.

Press `Space`. In the numbered version, find the keyboard test at line 360. In the newer version, look near the end of the listing. Both R and Q execute `exit do`, yet only Q ends the program. There are two loops, one inside the other. The outer loop sets up a new field. The inner loop draws one generation after another.

Follow the two paths from `Ch$=inkey$`. R leaves the inner loop. Q also sets `Quit%` to 1 before leaving it. Just below the first `loop`, the line `if Quit% then exit do` checks that value. A 1 takes you out of the outer loop too.

Find `NEW FIELD` in the message near the start of the program (line 190 in the numbered version) and change it to `NEW BOARD`. Press `F5` again. The message changes, but R still starts a fresh field. Quit as before without saving.
