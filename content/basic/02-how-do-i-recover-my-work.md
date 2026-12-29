---
title: Saving versions and recovering from errors
parent: BASIC
nav_order: 2
nav_group: A program worth saving
---

# 2. Saving versions and recovering from errors

Keep the version of `TRI.BAS` that prints `6` and try your changes in a second file. After a restart, run each file with the same input and compare the answers.

Start at `A:WORK>` with `TRI.BAS` from Chapter 1 saved on `WORK` and `STORE` mounted on `B:`.

## A second version

Check what is already on `STORE` before saving a second version.

```text
dir b:
```

On a fresh card `STORE` is empty, so `TEST.BAS` is free. Open your working copy from `WORK`.

```text
basic tri
```

Press `Ctrl+Shift+S` for Save As. The top row asks `File:`. Type `b:test.bas` and press `Enter`.

The top row changes to `B:TEST.BAS`. From this point `Ctrl+S` saves to `B:TEST.BAS` on `STORE`, leaving `TRI.BAS` on `WORK` untouched.

If you see `Replace? Enter/Esc`, the name on the top row already belongs to a file. Press `Esc` to keep it and repeat Save As with a free name. Use that name throughout the lesson. To replace a file deliberately, release `Enter` and press it again. BASIC ignores keys held down or waiting when the prompt appears.

On line `10`, press `Ctrl+Right` to see `+20)`. Press `Left` once, then `Backspace` twice. Type `33`. Leave the closing bracket in place.

```text
10 def fn H(X)=sqr(X^2+33)
20 input "SIDE";A
30 print fn H(A)
```

Press `F5`. At `SIDE?`, type `4` and press `Enter`. You should see `7` because 16 plus 33 is 49 and the square root of 49 is 7. Press `Space` at `[Edit]`, then `Ctrl+S`. After the save message appears, press `Left` to check that the star beside `B:TEST.BAS` has gone.

Press `Ctrl+O`. At `Open:`, type `tri.bas` and press `Enter`. Without a drive letter you open the file on the current drive, `A:`. Press `Ctrl+Right` on line `10` to check for `+20)`. Run it with `4` and check for `6`.

Press `Space` at `[Edit]`. Press `Ctrl+O` again, type `b:test.bas` and press `Enter`. Check the drive letter before you make the next change.

## A reported error

Move to line `30`, press `Ctrl+Right` to reach its end and type `/0`.

```text
10 def fn H(X)=sqr(X^2+33)
20 input "SIDE";A
30 print fn H(A)/0
```

Press `Up` twice so the cursor rests on line `10`. That makes it easy to see where BASIC puts the cursor after an error.

Press `F5`, type `4` and press `Enter`. Instead of an answer, BASIC prints `?DIVISION BY ZERO ERROR IN 30` above `[Edit]`. Press a key to return to the listing. The cursor is back at the start of line `30`, the exact line named in the report.

Press `Ctrl+Right`, then press `Backspace` twice to remove `/0`. Press `F5`, supply `4` and confirm `7` prints again. Return to the listing.

Now remove just the number from line `30`. Press `Ctrl+Left`, then `Right` twice and `Backspace` twice. Leave the space before `print`. Press `F5` and enter `4`. You still get `7`. BASIC runs the rows in the order you see them, with or without numbers.

Press `Space`, move to the end of the third row and add `/0` again. Run it with `4`. This time the message ends in `ERROR IN ROW 3`. Count from the top of the file, including blank rows and comments.

Press `Space`. At the end of the third row, remove `/0` with two presses of `Backspace`. Press `Ctrl+Left` and type `30` before the space. Run it with `4` to check that you get `7` again. Press `Space` at `[Edit]`.

## A program that keeps running

A program can also run without error and never finish. Move to the end of line `30`, press `Enter` to open a new line and type `40 goto 20`.

```text
10 def fn H(X)=sqr(X^2+33)
20 input "SIDE";A
30 print fn H(A)
40 goto 20
```

Press `F5`. Type `4` and press `Enter`. `7` prints and `SIDE?` returns at once. Type `0` and press `Enter` to see `5.744563`, the square root of 33 to seven digits, and `SIDE?` appears again. Each time line `30` prints an answer, `goto 20` sends the program back for another height.

At the `SIDE?` prompt, hold `Ctrl+C`. BASIC stops the program and prints `Break in 20` above `[Edit]`. Release `Ctrl+C` and press another key such as `Space` or `Enter`. Holding `Ctrl+C` does not dismiss `[Edit]`, so you have time to read the line number before the listing returns. The cursor lands on line `20`.

Check whether you can see the listing before pressing `Ctrl+C`.

- **During a run**, `Ctrl+C` interrupts a loop, `WAIT` or console `INPUT` and prints `Break in` with the current line number or `ROW` and its position in the file.
- **In the editor**, `Ctrl+C` copies the selected lines, or the current line if none is selected, to the shared clipboard `CLIP.TXT` on `SYSTEM`.

On the four-line LCD selected lines look the same as the others. Press `Esc` to clear any selection before cutting a single line.

The next step replaces anything on the shared clipboard. Remove line `40` so the program stops after one answer. Move the cursor down to line `40` and press `Ctrl+X`. That cuts the whole line and leaves lines `10` to `30` intact.

Run `F5` with `4` once more to confirm `7` prints and the program stops at `[Edit]`. Return to the listing, press `Ctrl+S` to save `B:TEST.BAS` and quit with `F10` or `Ctrl+Q`.

## Reopening after a restart

Check that you are at `A:WORK>` before switching off, so no open editor holds unsaved changes in memory.

In Workbench choose **Power cycle** in **Emulator**. On the TEC-1G switch the machine off and on again with the same card in place. Cold start clears memory and returns to `A:WORK>` with `STORE` on `B:`.

Reopen the original on `WORK`.

```text
basic tri
```

Press `F5`, supply `4` and check `6`. Return to the editor, press `Ctrl+O`, type `b:test.bas` and press `Enter`. Press `F5`, supply `4` and check `7`. Press `Space` at `[Edit]` to return to the listing. Quit with `F10` or `Ctrl+Q`. Both files survived the restart on their own volumes.

## Exercise

Open the `STORE` copy straight from the prompt.

```text
basic b:test
```

Change line `30` to `30 print sqr(-A)`, without saving. Predict what happens when you supply `4`, since `-4` has no real square root. Press `F5` and enter `4`.

BASIC should report `?ILLEGAL QUANTITY ERROR IN 30` above `[Edit]`. Press a key and check that the cursor returns to line `30`. Now quit without saving (`F10`, then `N`), reopen `basic b:test` and run it with `4`. You should see `7` again, because the saved file on `STORE` was untouched. Press `Space` at `[Edit]` and quit with `F10`.

## Next steps

In [BASC](../basc/index.md) you’ll build the triangle program as a command and find out why it can still give the old answer after you edit the listing.

To inspect `TRI.BAS` on `A:WORK` and `TEST.BAS` on `B:STORE` side by side without typing commands, continue to [Working in Commander](../commander/index.md). For a quick summary of the keys, prompts and messages from these two chapters, see [Keys, prompts and errors](03-reference.md).

<!-- Earlier listing, before separating FN from H. Checked against Tecos starter 161 (source) and starter 134 (emulated four-line LCD and matrix keyboard), 29 December 2026. -->
