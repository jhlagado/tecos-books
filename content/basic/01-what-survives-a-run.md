---
title: Running and saving a first program
parent: BASIC
nav_order: 1
nav_group: A program worth saving
---

# 1. Running and saving a first program

`F5` runs the program you’re editing. You can try a change before you save it. Press `Ctrl+S` to keep the change on the card.

Start at `A:WORK>` on a fresh card and open a blank listing:

```text
basic
```

On the 20 × 4 LCD, the top row shows `Untitled` and the three rows below it are your editing window. (On wider displays the top row also fits `F1 Help`, `F5 Run` and `F9 Build`.)

## A first result

Type this three-line program, pressing `Enter` after the first two lines:

```text
10 DEF FNH(X)=SQR(X^2+9)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

Each line starts with a number, and BASIC runs them in ascending order. On the 20-column LCD, line `10` is wider than the screen, so the row scrolls sideways as you type while keeping the whole line intact in memory.

Line `10` defines a function called `FNH(X)`. In the expression `SQR(X^2+9)`, `X^2` squares `X`, `+9` adds 9 (3 squared) and `SQR` takes the square root, giving the hypotenuse of a right triangle with sides `X` and 3. Line `20` prints `SIDE?` and reads a number into `A`. Line `30` passes `A` to `FNH` and prints the result.

Work out what the program should print when you enter `4`, then press `F5` (`Fn+5` on the matrix keyboard). The screen clears to `SIDE?`. Type `4` and press `Enter`.

Because 4 squared plus 9 is 25, you should see `5` above `[Edit]`. `[Edit]` means the run has finished and BASIC is waiting for you to read the output. Press `Space` to return to the listing.

## An experiment in memory

Look at the top row now: `*Untitled`. The leading `*` marks unsaved changes in memory.

Change `9` to `20` on line `10` so you can tell the edited version apart:

1. Move the cursor to line `10` and press `Ctrl+Right` to jump to the end of the line.
2. Press `Left` once to step inside the closing bracket `)`.
3. Press `Backspace` to remove `9` and type `20`.

The listing now reads:

```text
10 DEF FNH(X)=SQR(X^2+20)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

Work out the new result for `4`, then press `F5`, enter `4` and check the screen. With 16 plus 20 equal to 36, `6` prints above `[Edit]`. Press any key to return to the listing. The top row still reads `*Untitled`, because the edit lives only in memory. Switching off now would lose it.

## A file on the card

Whenever you want to check a shortcut on the LCD, press `F1` (`Fn+1`) to open the scrollable key list (`Up` and `Down` scroll, `Esc` returns to the listing).

Press `Ctrl+S` to save. Because the listing has no name yet, the top row asks `File:`. Type `tri.bas` and press `Enter`. Inside BASIC's `File:` and `Open:` prompts you include the `.BAS` extension.

BASIC converts the name to upper case, writes the listing as a plain text file on `A:WORK` and briefly displays `Saved TRI.BAS` on the top row. On the next key press, the temporary message clears and the top row shows `TRI.BAS` with no `*`.

Press `Ctrl+Q` or `F10` (`Fn+0`) to quit. With no unsaved changes, BASIC returns straight to `A:WORK>`. Check the card with `dir`:

```text
dir
```

`TRI.BAS` appears at `128` bytes because Tecos counts file sizes in whole 128-byte records. Now reopen it from the prompt:

```text
basic tri
```

At the Tecos prompt `basic` adds `.BAS` automatically when you omit the extension. Line `10` still holds `20`, read back from the card. Press `F5`, enter `4` and confirm `6` above `[Edit]`, then press a key to return to the listing.

## Exercise

Change `20` in line `10` to `48` without saving. Predict the result for `4`, then press `F5` and enter `4`. With 16 plus 48 equal to 64, you should see `8` above `[Edit]`. Return to the listing and notice the `*` beside `TRI.BAS`.

Now test leaving with an unsaved edit: press `F10` (`Fn+0`). BASIC asks `Save? Enter/N/Esc` on the bottom row. Press `Esc` first to see that it keeps you in the editor with `*TRI.BAS` intact. Press `F10` again and press `N` to discard the edit and return to `A:WORK>`.

Reopen `basic tri` and run it with `4`. You should see `6` again, because the card kept your saved version. Press `Space` at `[Edit]` and quit with `F10` or `Ctrl+Q` so `TRI.BAS` stays ready on `WORK` for [Chapter 2](02-how-do-i-recover-my-work.md).

_Checked against Tecos starter 164 (source) and starter 134 (emulated four-line LCD and matrix keyboard), 29 December 2026._
