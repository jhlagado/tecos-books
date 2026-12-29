---
title: Saving versions and recovering from errors
parent: BASIC
nav_order: 2
nav_group: A program worth saving
---

# 2. Saving versions and recovering from errors

Once a program is worth keeping, two ordinary hazards matter right away. An edit can spoil a working file, and a running program can fail with an error or refuse to stop. In this chapter you save a second version on `STORE`, trigger and fix a reported error, interrupt a program that keeps running and reopen both files after switching the machine off.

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

If a Save As name already exists on the target drive, BASIC shows that file name on the top row and asks `Replace? Enter/Esc` on the bottom row. Every confirmation prompt discards keys held or queued before it appeared. On the matrix keyboard, release `Enter` and press it again to replace the file, or press `Esc` to keep the existing file and return to editing.

Now change the `STORE` copy so the two files give different answers. On line `10`, replace `20` with `33`.

```text
10 DEF FNH(X)=SQR(X^2+33)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

Predict the result for `4` before running. Four squared is 16, adding 33 gives 49 and the square root of 49 is `7`. Press `F5`, type `4` and press `Enter`. Confirm `7`, press a key to return and press `Ctrl+S` so the `*` disappears from `B:TEST.BAS`.

Check that the original on `WORK` kept its earlier value. Press `Ctrl+O`. The top row asks `Open:`. Type `tri.bas` and press `Enter`. Line `10` still holds `20`, and `F5` with `4` prints `6`. Press `Space` at `[Edit]`. Return to `B:TEST.BAS` with `Ctrl+O`, typing `b:test.bas` and pressing `Enter`.

## A reported error

Work on `B:TEST.BAS` so `TRI.BAS` stays clean on `WORK`. Move to line `30`, press `Ctrl+Right` to reach its end and type `/0`.

```text
10 DEF FNH(X)=SQR(X^2+33)
20 INPUT "SIDE";A
30 PRINT FNH(A)/0
```

Press `Up` twice so the cursor rests on line `10`. That makes it easy to see where BASIC puts the cursor after an error.

Press `F5`, type `4` and press `Enter`. Instead of an answer, BASIC prints `?DIVISION BY ZERO ERROR IN 30` above `[Edit]`. Press a key to return to the listing. The cursor is back at the start of line `30`, the exact line named in the report.

Press `Ctrl+Right`, then press `Backspace` twice to remove `/0`. Press `F5`, supply `4` and confirm `7` prints again. Return to the listing.

Mistakes in the structure of a line are caught even earlier. If a line cannot be tokenised, for instance when a line number is missing, pressing `F5` reports `Unfinished line` on the top row and stays in the editor. Press `Space` to clear the message, then repair the line before you run the program again.

## A program that keeps running

A program can also run without error and never finish. Move to the end of line `30`, press `Enter` to open a new line and type `40 GOTO 20`.

```text
10 DEF FNH(X)=SQR(X^2+33)
20 INPUT "SIDE";A
30 PRINT FNH(A)
40 GOTO 20
```

Press `F5`. Type `4` and press `Enter`. `7` prints and `SIDE?` returns at once. Type `0` and press `Enter` to see `5.744563`, the square root of 33 to seven digits, and `SIDE?` appears again. The `GOTO` sends every run back to line `20`.

At the `SIDE?` prompt, hold `Ctrl+C`. BASIC stops the program and prints `Break in 20` above `[Edit]`. Release `Ctrl+C` and press another key such as `Space` or `Enter`. Holding `Ctrl+C` does not dismiss `[Edit]`, so you have time to read the line number before the listing returns. The cursor lands on line `20`.

Notice how `Ctrl+C` changes job between running and editing.

- **During a run**, `Ctrl+C` interrupts a loop, `WAIT` or console `INPUT` and prints `Break in` with the current line number.
- **In the editor**, `Ctrl+C` copies the selected lines, or the current line if none is selected, to the shared clipboard `CLIP.TXT` on `SYSTEM`.

You can see line selection without changing the file. Press `Shift+Down` once to highlight lines in reverse video, then press `Esc` to clear the selection.

Now remove line `40` so the program stops after one answer. Move the cursor down to line `40` and press `Ctrl+X`. That cuts the whole line and leaves lines `10` to `30` intact. This replaces the previous contents of the shared clipboard.

Run `F5` with `4` once more to confirm `7` prints and the program stops at `[Edit]`. Return to the listing, press `Ctrl+S` to save `B:TEST.BAS` and quit with `F10` or `Ctrl+Q`.

## Reopening after a restart

Check that you are at `A:WORK>` before switching off, so no open editor holds unsaved changes in memory.

Switch the TEC-1G off and on again with the same card in place. Cold start clears memory and returns to `A:WORK>` with `STORE` on `B:`.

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

Change line `30` to `30 PRINT SQR(-A)`, without saving. Predict what happens when you supply `4`, since `-4` has no real square root. Press `F5` and enter `4`.

BASIC should report `?ILLEGAL QUANTITY ERROR IN 30` above `[Edit]`. Press a key and check that the cursor returns to line `30`. Now quit without saving (`F10`, then `N`), reopen `basic b:test` and run it with `4`. You should see `7` again, because the saved file on `STORE` was untouched.

## Next steps

To inspect `TRI.BAS` on `A:WORK` and `TEST.BAS` on `B:STORE` side by side without typing commands, continue to [Working in Commander](../commander/index.md). For a quick summary of the keys, prompts and messages from these two chapters, see [Keys, prompts and errors](03-reference.md).

_Checked against Tecos starter 161 (source) and starter 134 (emulated four-line LCD and matrix keyboard), 29 December 2026._
