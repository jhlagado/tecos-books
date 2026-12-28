---
title: A program of your own
parent: Using Tecos
nav_order: 2
nav_group: First session
---

# 2. A program of your own

The starter card carries a short BASIC program called `TIMES.BAS`. It asks for a number and prints that number's times table. In this chapter you copy it to `WORK`, run it and make two changes whose results you can predict.

You need to be at `A:WORK>`.

## The volumes on the card

`TIMES.BAS` is on neither `WORK` nor `STORE`. The card holds more volumes than there are drives to show them. `cd` lists them all:

```text
cd
```

![The three pages of the CD volume list on the 20 by 4 LCD.](/images/sessions/using-cd.svg)

Press `Space` at each blinking block. A drive letter beside a name shows where that volume is now. `ASM`, `BASIC` and the others have no letter, so they are on the card but on no drive. `MiB` is the volume's size, where 1 MiB is 1,048,576 bytes.

The second page starts with `BASIC`, where you will find the example. The last page lists `UTIL-SRC`, `LIVE-SRC` and `TECOS-SRC` above the prompt.

## A copy of TIMES.BAS

`cd` followed by a drive and a name puts that volume on the drive. Put `BASIC` on `B:`, leaving `A:` alone:

```text
cd b:basic
```

Tecos answers `B:BASIC`. The first visit to a volume can take a few seconds. `STORE` has left the drive, and its files remain safe on the card.

List the new volume. Press `Space` at each pause to reach the end of the three pages.

```text
dir b:
```

The first screen contains the file you want:

```text
TIMES.BAS        640
LIFE.BAS        3584
BOUNCE.BAS      5376
CAVERNS.TXT     4864
```

Copy it to `A:`. The file to copy comes first and the destination second:

```text
copy b:times.bas a:
```

```text
A:TIMES.BAS
640 bytes
```

Tecos reports the new file and its size. Sizes at the prompt are rounded up to a multiple of 128 bytes, so a file can grow slightly without its listed size changing.

Return `STORE` to its usual drive and check `WORK`:

```text
cd b:store
dir
```

```text
TIMES.BAS        640
1 file, 640 B
2076672 free
```

The prompt returns on the fourth row. There is now one `TIMES.BAS` on `WORK` and another, untouched, on `BASIC`. Every change from here on is made to yours.

## A first run

`BASIC` is also the name of the program that edits and runs BASIC. Give it the name of your file. The type `.BAS` is understood:

```text
basic times
```

```text
 TIMES.BAS
10 REM TIMES.BAS, a
20 REM Build it wit
30 REM then type TI
```

The top row names the file. The other three rows are a window onto the program. Each line begins with a number, and BASIC works through the lines in that order. Move around with the arrow keys. A line longer than the screen slides sideways as the cursor crosses the edge.

Hold `Fn` and press `5` to run the program. Type a name when it asks, press `Enter`, then type `3` and press `Enter`.

The table rushes past. When it stops, the screen holds only the last few rows:

```text
AGE.
GOODBYE, SAM!

[Edit]
```

Twelve rows were printed and a total and an average after them, but four rows of LCD can't hold them. `[Edit]` means the program has finished. Press any key to return to the listing.

## A pause before the end

The program needs to wait once the total is on the screen. That is a useful first change.

Line 200 prints the average and line 210 says goodbye, so a pause belongs between them. BASIC lines are usually numbered in tens to leave room for this.

1. Press `Ctrl+F`, type `200` and press `Enter`. Find moves you to line 200.
2. Press `Ctrl+Right` to reach the end of the line.
3. Press `Enter` to open a new line.
4. Type `205 INPUT "MORE"; a$`

`INPUT` prints a question and waits for an answer, which it keeps under the name `a$`. This program never looks at the answer. It only needs the wait.

Look at the top row. It now reads `*TIMES.BAS`. The `*` means that the program on the screen differs from the file on the card.

The program multiplies your number by 1, 2, 3 and so on up to 12 and adds the results. For 3 the last result is 36. The twelve results add up to 234 and their average is 19.5. Press `Fn+5`, give your name and `3`, and check the total and average when the program stops at `MORE?`

Press `Enter` to let it finish. Press any key at `[Edit]`.

## A shorter table

Now make the table six rows long. Two lines depend on the number of rows. Line 140 repeats the work from 1 to 12:

```text
140 FOR i = 1 TO 12
```

Line 200 divides the total by 12 to find the average:

```text
200 PRINT "THAT IS"; t / 12; "ON AVERAGE."
```

Both numbers must change. If only line 140 changed, the program would add six results and divide by twelve.

1. Press `Ctrl+F`, type `140` and press `Enter`.
2. Press `Ctrl+Right`, then `Backspace` twice to remove `12`. Type `6`.
3. Press `Ctrl+F`, type `/ 12` with a space after the slash and press `Enter`. The cursor stops just after the match.
4. Press `Backspace` twice and type `6`.

Leave the `12` in lines 70, 80 and 100. Those lines limit the number you may choose, and that limit is still 12.

Work out the new answer for `3` before you run it. The six results are 3, 6, 9, 12, 15 and 18. They add up to 63, and 63 divided by 6 is 10.5. Press `Fn+5` and check.

![The end of the program at MORE, first with twelve rows and then with six.](/images/sessions/using-times.svg)

Finish the run and return to the listing.

## The change on the card

The `*` is still on the top row. `Fn+5` ran the program from memory, so the file on the card is still the one you copied. If the power failed now, both edits would be lost.

Press `Ctrl+S`. The `*` disappears, which tells you the file has been saved. Press `Ctrl+Q` to quit to the prompt. `F10` also quits. On the matrix keyboard, press `Fn+0`.

With unsaved changes, `Ctrl+Q` brings up `Save? Enter/N/Esc`. Press `Esc` to return to the listing with the edits still in memory. Press `Ctrl+Q` again and choose `N` to quit and discard them.

Check the file, then open it again:

```text
dir
basic times
```

The saved file now occupies 768 bytes. The pause at line 205 took the listing into another 128-byte record. Wait for the prompt before opening `TIMES.BAS`. In BASIC, find line 140. It ends in `6`. That came from the card, because quitting BASIC discarded the copy in memory. Quit with `Ctrl+Q`.

## Exercise

Open `basic times` again. Change the loop limit on line 140 and the divisor on line 200 from 6 to 9. Leave line 205 in place and keep these edits in memory. Predict the total and average for `3`, then run the program.

You should see `THEY ADD UP TO 135` and `THAT IS 15 ON AVERAGE.` Finish the run and return to the listing. Press `Ctrl+Q`, then `Esc` to check that line 140 still ends in `9`. Press `Ctrl+Q` again and `N` to discard the edits. Open `basic times` once more and find line 140. It should still end in `6`. The saved file is the six-row version that the next chapter needs.

_Checked on the emulated TEC-1G with starter 134, 20 × 4 LCD and matrix keyboard, 28 December 2026._
