---
title: A program of your own
parent: Using Tecos
nav_order: 2
nav_group: First session
---

# 2. A program of your own

The starter card includes a short BASIC program called `TIMES.BAS` that reads a number and prints its times table. In this chapter you copy that program to `WORK`, run it and make two changes whose results you can check by hand.

Make sure the prompt shows `A:WORK>` before you begin.

## The volumes on the card

The card holds more than three volumes. To use one of them, you assign it to a drive. This is called *mounting* the volume. Type `cd` to list them all.

```text
cd
```

![The three pages of the CD volume list on the 20 by 4 LCD.](/images/sessions/using-cd.svg)

Press `Space` at each blinking block to step through the list. A drive letter beside a name shows where that volume is currently mounted, while `ASM`, `BASIC` and the remaining volumes sit unmounted on the card. `MiB` gives each volume's capacity, where 1 MiB is 1,048,576 bytes.

The second page opens with `BASIC`, which holds the example program, and the final page lists `UTIL-SRC`, `LIVE-SRC` and `TECOS-SRC` above the prompt.

## A copy of TIMES.BAS

Giving `cd` a drive letter and a volume name mounts that volume on the chosen drive. Mount `BASIC` on `B:` so that `A:` stays on `WORK`:

```text
cd b:basic
```

Tecos replies `B:BASIC`. The first visit to a volume can take a few seconds. `STORE` is unmounted from `B:`, while its files stay untouched on the card.

List the newly mounted volume.

```text
dir b:
```

The first screen starts with `BOUNCE.BAS`.

<!-- Tecos 9657e636, starter 164, intro-164/replay.mjs, dir b: page 1 -->

```text
BOUNCE.BAS      4992
CAVERND1.TXT    2816
CAVERND2.TXT    3200
CAVERND3.TXT    3072
```

Press `Space`. Look for `TIMES.BAS` after `LIFE.BAS` on the second screen. Press `Space` again to reach the prompt.

Copy `TIMES.BAS` to `A:`, naming the source file first and the destination drive second:

```text
copy b:times.bas a:
```

```text
A:TIMES.BAS
640 bytes
```

Tecos confirms the destination and byte count. Tecos counts the file in units of 128 bytes called *records*. Even a partly filled record counts in full. Five records give the 640 bytes shown here.

Return `STORE` to `B:` and check `WORK`:

```text
cd b:store
dir
```

```text
TIMES.BAS        640
1 file, 640 B
2076672 free
```

The prompt returns on the fourth row. You now have your own copy of `TIMES.BAS` on `WORK` while the original remains untouched on `BASIC`.

## A first run

`BASIC` is also the name of the editor and interpreter on `C:`. Pass your file name to it, and the `.BAS` extension is added automatically:

```text
basic times
```

<!-- Tecos f076d2b4, starter 179, 20 × 4 LCD and matrix keyboard. From WORK run cd b:basic, copy b:times.bas a:, basic times. Read lcdRows after F1 Help and trim trailing spaces. -->
```text
 TIMES.BAS F1 Help
10 rem TIMES.BAS, a
20 rem Build it wit
30 rem then type TI
```

The top row names the open file and shows the help key, and the three rows beneath it show a window onto the listing. Tecos BASIC runs the lines from top to bottom. Keep the numbers in ascending order. `F5` checks for repeated numbers and runs the rows in the order shown, but `F9` won’t build a listing with a number out of place. Use the arrow keys to move around, and any line wider than 20 columns scrolls sideways as the cursor reaches the edge.

Press `F5` to run the program. Type `SAM` at the first prompt to match the screen below and press `Enter`, then type `3` and press `Enter`.

The table scrolls past quickly, leaving only the closing lines on screen:

```text
AGE.
GOODBYE, SAM!

[Edit]
```

Twelve multiplication rows, a total and an average were printed, far more than four LCD rows can hold at once. `[Edit]` signals that the run has finished, so press any key to return to the listing.

## A pause before the end

Stopping the output while the total and average are still on screen is a useful first change. Line 200 prints the average and line 210 prints the goodbye message, so a pause belongs between them. The author of `TIMES.BAS` left a gap of ten between numbers. You can use any spare number in that gap or leave the new row unnumbered.

1. Press `Ctrl+F`, type `200` and press `Enter` to jump straight to line 200.
2. Press `Ctrl+Right` to move to the end of the line.
3. Press `Enter` to open a blank line beneath it.
4. Type `205 input "MORE"; a$`

`INPUT` prints a prompt and waits for you to press `Enter`, storing whatever you type in `a$`. The program never reads `a$`, because the statement is there purely to hold the screen.

The top row now begins with `*TIMES.BAS`. The star means you’ve changed the program in memory and haven’t saved it yet.

Before running the program, work out what it should print for `3`. Multiplying 3 by 1 through 12 gives results up to 36, with a total of 234 and an average of 19.5. Press `F5`, enter your name and `3`, and verify both figures when the run pauses at `MORE?`. Press `Enter` to finish, then press any key at `[Edit]`.

## A shorter table

Next, shorten the table from twelve rows to six. Two lines depend on the row count. Line 140 controls the loop:

```text
140 for i=1 to 12
```

Line 200 divides the total by 12 to compute the average:

```text
200 print "THAT IS"; t/12; "ON AVERAGE."
```

Both numbers have to change together. Changing only line 140 would add six products and still divide by twelve.

1. Press `Ctrl+F`, type `140` and press `Enter`.
2. Press `Ctrl+Right`, press `Backspace` twice to remove `12`, then type `6`.
3. Press `Ctrl+F`, type `/12` and press `Enter`. The cursor stops immediately after the match.
4. Press `Backspace` twice and type `6`.

Leave the `12` in lines 70, 80 and 100 alone, because those lines set the highest input number the program accepts.

Work out the total and average of 3, 6, 9, 12, 15 and 18. Press `F5`, enter your name and `3` as before and compare your answers with the figures at `MORE?`. You should see 63 and 10.5.

![The end of the program at MORE, first with twelve rows and then with six.](/images/sessions/using-times.svg)

Press `Enter` at `MORE?` and any key at `[Edit]` to return to the listing.

## The change on the card

The `*` is still showing on the top row because `F5` ran the program from memory without writing to the card. If the power failed now, both edits would be lost.

Press `Ctrl+S` and wait for the save message. Press `Left` to clear it and check that the star has gone. Press `Ctrl+Q` or `F10` to quit to the prompt.

If you quit while unsaved edits are still in memory, BASIC asks `Save? Enter/N/Esc`. Pressing `Esc` returns to the listing with your edits intact, while pressing `N` quits and discards them.

Check the saved file and open it again:

```text
dir
basic times
```

`TIMES.BAS` still takes 640 bytes, because the extra line fitted in the space left in the fifth record. Once BASIC opens, find line 140 and verify that it ends in `6`. That line was read back from the card after quitting cleared memory. Quit with `Ctrl+Q`.

## Exercise

Open `basic times` again and change both the loop limit on line 140 and the divisor on line 200 from `6` to `9`, leaving line 205 in place and keeping the edits unsaved. Predict the total and average for `3`, then run the program with `F5`.

You should see `THEY ADD UP TO 135` and `THAT IS 15 ON AVERAGE.` Press `Enter` at `MORE?` and `Space` at `[Edit]`. Press `Ctrl+Q` followed by `Esc`. Use `Ctrl+F` to find `140`, then `Ctrl+Right` to check for `9`. Press `Ctrl+Q` again and choose `N` to discard the edits. Reopen `basic times` and find line 140: it should still end in `6`, so the six-row version is safe on the card. Quit with `Ctrl+Q`.
