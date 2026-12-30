---
title: Programs on the BASIC volume
parent: BASIC
nav_order: 5
folio: 4
nav_group: Examples
---

# 4. Programs on the BASIC volume {#_5-two-programs-for-the-vdp}

At `A:WORK>` type `cd basic` and then `dir *.bas`. The starter card has six listings. Open one with `basic` followed by its name. Press `Fn+5` to run it and `Ctrl+Q` to leave the editor. If you’ve changed an example and want to keep the original, answer `N` when asked to save.

## HELLO

Type `basic hello` and press `Fn+5`. The text between the quotation marks on line 10 appears on the screen. Return to the editor, change the greeting and run it again. Leave the quotation marks in place.

## TIMES

To keep your changes, start at `A:WORK>` on a fresh card and work on a copy.

```text
cd b:basic
copy b:times.bas a:
cd b:store
basic times
```

Press `Fn+5`, enter your name and choose `3`. The table runs from 3 to 36. On the LCD the total and average scroll off the screen as the program finishes. Press `Space` at `[Edit]`.

Use `Ctrl+F` to find `200`. Press `Ctrl+Right` and then `Enter` to insert a line between the average and the farewell. Type `205 input "MORE"; a$`. Run the program again with 3. It now waits at `MORE?` with the total 234 and average 19.5 on screen. Press `Enter` to finish.

To print six rows, change `12` to `6` in the loop on line 140. Change the divisor on line 200 to 6 as well. Otherwise the program will add six products and divide the sum by twelve. Run it again with 3 and check for 63 and 10.5.

![The total and average for twelve rows and six rows.](/images/sessions/using-times.svg)

Save with `Ctrl+S` and quit with `Ctrl+Q`. Type `cd basic` to return to the other examples.

## CAVERNS

Read [the guide to Caverns](basic-language-reference.md#caverns) before copying the game. Leave the room descriptions beside the program on the BASIC volume.

## SEAM

For Seam, Bounce and Life use the video display and matrix keyboard. In Workbench, type `con vdp 40` and click the video display. At `A:BASIC>` type `basic seam` and press `Fn+5`. Press `Space` on the title screen to start.

Dig out the gems to open the door before your air runs out. Move with the arrow keys or W, A, S and D. During play, `Space` lights a stick of dynamite. Press Q to quit.

## BOUNCE

Type `basic bounce` and press `Fn+5`. Tap A and D to move left and right, W and S to move up and down. Try the arrow keys too. Press Q to finish and look for your score. Hold `Ctrl+C` if you need to interrupt the game.

Press `Space` at `[Edit]`. In the numbered version, find the keyboard test at line 640. In the newer version, look near the end of the main loop for these two lines.

```basic
  Ch$=inkey$
  if Ch$="" then continue do
```

The balls keep moving even when you leave the keyboard alone. Each time round the loop, the program moves the balls before it reads the keyboard. If there’s no key waiting, `inkey$` gives an empty string. The [continue do statement](loops.md#checking-each-price) skips the steering instructions and starts the next frame.

Find the line that prints `THANKS FOR PLAYING. SCORE` after the main loop (line 710 in the numbered version). Change `THANKS FOR PLAYING` to `GAME OVER`. Leave the rest of the line in place. Press `Fn+5` and quit with Q to see your new message and score. Press `Space`, then `Fn+0`. Answer N if asked to save so you keep the original listing.

## LIFE

Type `basic life` and press `Fn+5`. Watch the generation count as the pattern changes. Press R to start a fresh field. The count starts again. Press Q to quit.

Press `Space`. In the numbered version, find the keyboard test at line 360. In the newer version, look near the end of the listing. Both R and Q execute `exit do`, yet only Q ends the program. There are two loops, one inside the other. The outer loop sets up a new field. The inner loop draws one generation after another.

Follow the two paths from `Ch$=inkey$`. R leaves the inner loop. Q also sets `Quit%` to 1 before leaving it. Just below the first `loop`, the line `if Quit% then exit do` checks that value. A 1 takes you out of the outer loop too.

Find `NEW FIELD` in the message near the start of the program (line 190 in the numbered version) and change it to `NEW BOARD`. Press `Fn+5` again. The message changes, but R still starts a fresh field. Quit as before without saving.
