---
title: Running and saving a first program
parent: BASIC
nav_order: 1
nav_group: A program worth saving
---

# 1. Running and saving a first program

You can run the short program in this lesson as often as you like before saving it. Press `F5` to run the version in memory. Press `Ctrl+S` to save it on the card.

## A triangle with sides of 3 and 4

Our first program works out the length of the longest side of a right-angled triangle. We’ll give it a base of 3 and enter the height at the keyboard. For a height of 4 we know the answer in advance. The three sides measure 3, 4 and 5.

At `A:WORK>` on a fresh starter card, type `basic` and press `Enter`.

The top row of the LCD shows `Untitled F1 Help`. You have three rows below it for your program. Type these lines, pressing `Enter` after the first two.

```text
10 def fn H(X)=sqr(X^2+9)
20 input "SIDE";A
30 print fn H(A)
```

The first line is wider than the LCD. As you type, the line scrolls to the left so you can see the end of it.

The numbers `10`, `20` and `30` give us a way to refer to each line as we edit it. You can leave them out in your own programs. `F5` runs the lines from top to bottom. When you build a program with `F9`, any numbers you use must be in increasing order.

Line `10` defines a function called `H`. Leave a space between `fn` and `H` on lines `10` and `30`. You can type keywords in either case. The editor shows them in lower case.

The function takes the height `X`, squares it (`X^2`) and adds the square of the base (`9`). `sqr` takes the square root of the sum to give the length of the longest side.

Line `20` asks for the height and stores your answer in `A`. On line `30`, `fn H(A)` calls `H` with that value. The function uses it as `X` and `print` displays the result.

Press `F5` (`Fn+5` on the matrix keyboard). At `SIDE?`, type `4` and press `Enter`. You should see `5` above `[Edit]`. The program has finished. Press `Space` to return to the listing.

## Trying a change

On the four-line LCD the listing now starts at line `20`. The cursor is on line `30`. Press `Up` twice to reach line `10`. The listing scrolls down to bring the first line back into view.

The top row reads `*Untitled F1 Help`. The star means you have changes you haven’t saved.

Let’s widen the base until the longest side measures 6. We need the number inside `sqr` to be 36, since the square root of 36 is 6. The height is still 4, so `X^2` gives us 16. That leaves 20 to add in place of 9.

1. On line `10`, press `Ctrl+Right` to see the end of the line.
2. Press `Left` once to put the cursor just before `)`.
3. Press `Backspace` to remove `9` and type `20`.

Here’s the whole line.

```text
10 def fn H(X)=sqr(X^2+20)
```

Run the program again with `F5`. Enter `4` as before. This time the program takes the square root of 36 and prints `6`.

Press `Space`. The star beside `Untitled` is still there. You’ve run the new version, but the only copy is in memory.

## Saving and reopening the program

Press `F1` (`Fn+1`) to check the keys. The first four rows show `Up/Down Scroll`, `Esc Back`, `F5 Run` and `F9 Build`. Press `Esc` to return to the listing.

Press `Ctrl+S`. At the `File:` prompt, type `tri.bas` and press `Enter`. Include the `.bas` when you name the file in the editor.

The top row shows `Saved TRI.BAS`. Press `Left` to move the cursor. The message clears. You should see `TRI.BAS F1 Help` without the star.

Press `Ctrl+Q` to quit. At `A:WORK>`, type `dir` and press `Enter`. You’ll see `TRI.BAS` listed at 128 bytes. Tecos counts space in whole 128-byte records, so even this short text file takes up one record.

Open the file again.

```text
basic tri
```

At the Tecos prompt you can leave off the `.bas`. BASIC adds it for you.

The top row again reads `TRI.BAS F1 Help`. Below it you can see only the start of line `10`. Press `Ctrl+Right` to see the `+20)` at the end. Run the program with `4` once more. The result should be `6`, just as it was before you quit. Press `Space` to return to the listing.

## Exercise

Try a third version. On line `10`, replace `20` with `48`. Run the program with `4` and make a note of the result. Press `Space` and check for the star beside `TRI.BAS`.

Press `F10` (`Fn+0`) to quit. This time BASIC asks `Save? Enter/N/Esc`. Press `Esc` to cancel. You’re back in the editor with your change still in place.

Press `F10` again. This time press `N` to discard the change. Predict which number you’ll find at the end of line `10` when you reopen the file.

At `A:WORK>`, enter `basic tri`. Check the end of line `10` with `Ctrl+Right`, then run the program with `4`.

The version you discarded printed `8`. The file on the card still has `20` in the formula, so it prints `6`. Press `Space` and quit with `Ctrl+Q`. You’ll use this copy of `TRI.BAS` in [Chapter 2](02-how-do-i-recover-my-work.md).

<!-- Earlier listing, before separating FN from H. Checked against Tecos starter 164 (source and emulated four-line LCD and matrix keyboard), 29 December 2026. -->
