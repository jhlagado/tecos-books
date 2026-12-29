---
title: What survives a run?
parent: BASIC
nav_order: 1
nav_group: A program worth saving
---

# 1. What survives a run?

In BASIC you can type a program, run it at once and return straight to the listing to change it. Because the program runs from memory, a working run proves nothing about the storage card. In this chapter you enter a short triangle program, run it before saving, change one number to test a prediction, save it to `WORK` and check that it comes back from the card.

Start at `A:WORK>` on a fresh card.

## A first result

Start BASIC with no file name to open a blank listing.

```text
basic
```

On the 20 × 4 LCD, the top row shows `Untitled` with a leading space and the lower three rows hold the editing window. On wider displays the top row also shows as many key hints (`F1`, `F5`, `F9`, `^Q`) as fit the width. Whenever you want to check any shortcut on the LCD, press `F1` (`Fn+1`) to open the scrollable key list (`Up` and `Down` scroll, `Esc` returns to the listing).

Type this three-line program, pressing `Enter` after the first two lines.

```text
10 DEF FNH(X)=SQR(X^2+9)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

Each line begins with a line number, and BASIC runs the lines in ascending order. Line `10` defines a one-line function `FNH(X)` that finds the hypotenuse of a right triangle whose other side has length 3, since 3 squared is 9. Line `20` prints `SIDE?` and waits for a number in `A`. Line `30` calls `FNH(A)` and prints the result.

On the 20-column LCD, line `10` is wider than the screen. The row scrolls sideways as you type past the right edge, and the whole line remains intact in memory.

Before you run the program, predict the answer for `4`. Four squared is 16, adding 9 gives 25 and the square root of 25 is `5`.

Press `F5` (`Fn+5`). The screen clears to the program's output and prints `SIDE?`. Type `4` and press `Enter`. Check that `5` appears above `[Edit]`. That marker means the program has finished and BASIC is waiting for you to read the output. Press `Space` to return to the listing.

## An experiment

Look at the top row now. A `*` sits in front of `Untitled`. That asterisk marks unsaved changes in memory. Pressing `F5` ran the program straight from memory and wrote nothing to the card.

Make one change whose effect you can check. Move the cursor to line `10`, press `Ctrl+Right` to reach the end of the line, press `Left` once to step inside the closing bracket, press `Backspace` to remove `9` and type `20`. Check the changed listing.

```text
10 DEF FNH(X)=SQR(X^2+20)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

Predict the answer for `4` before you run it. Four squared is 16, adding 20 gives 36 and the square root of 36 is `6`.

Press `F5`, type `4` and press `Enter`. Check that `6` prints above `[Edit]`, then press a key to return to the listing. The top row still reads `*Untitled`. The new version is still in memory. Switching off now would lose it.

## A file on the card

Press `Ctrl+S` to save the program. Because the listing has no name yet, the top row asks `File:`. Type `tri.bas` and press `Enter`.

Inside BASIC's `File:` and `Open:` prompts, include the `.BAS` type. BASIC converts the name to upper case, saves the listing as a plain text file on `A:WORK`, reports `Saved` and removes the `*`. The top row now reads `TRI.BAS`.

Press `Ctrl+Q` (or `F10`, which is `Fn+0`) to quit to the prompt. Because the listing has no unsaved changes, BASIC exits straight to `A:WORK>`. Check the volume with `dir`.

```text
dir
```

`TRI.BAS` is listed on `WORK` at 128 bytes. Tecos counts file sizes in whole 128-byte records, so a short text file appears as `128`. On a fresh card the one-file listing fits on the LCD without a pause.

Reopen the saved file from the prompt.

```text
basic tri
```

At the Tecos prompt you can omit `.BAS`, because `basic` adds it when no file type is given. Line `10` holds `20`, read back from the card. Press `F5`, enter `4` and confirm that `6` still prints above `[Edit]`. Press a key to return to the listing.

## Exercise

Change `20` in line `10` to `48`, and do not save it. Predict the answer for `4`, then press `F5` and enter `4`.

Four squared is 16 and adding 48 gives 64, so you should see `8` above `[Edit]`. Return to the listing and notice the `*` beside `TRI.BAS`.

Now press `F10` (`Fn+0`). Because there are unsaved changes, the bottom row asks `Save? Enter/N/Esc`. Press `Esc` first to confirm that it keeps you in the editor with `*TRI.BAS` intact. Press `F10` again and press `N` to discard the unsaved change and return to `A:WORK>`.

Open `basic tri` once more and run it with `4`. You should see `6`, because the card kept the saved version. Press `Space` at `[Edit]` and quit with `F10` or `Ctrl+Q` so `TRI.BAS` stays saved on `WORK` for [Chapter 2](02-how-do-i-recover-my-work.md).

_Checked against Tecos starter 162 (source) and starter 134 (emulated four-line LCD and matrix keyboard), 29 December 2026._
