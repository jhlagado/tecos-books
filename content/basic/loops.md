---
title: Decisions and loops
parent: BASIC
nav_order: 2.5
folio: 3
nav_group: Programming
---

# 3. Decisions and loops

Use starter 185 or later for this chapter. Keep the card with your triangle program. At the Tecos prompt type `basic` and press `Enter` to start a new listing.

## Adding a list of prices

You can add up a shopping list without counting the items first. Enter each price in cents and use zero to mark the end of the list.

Type each statement on a separate line.

```basic
Total=0
do
  input "CENTS";Price
  if Price=0 then exit do
  Total=Total+Price
loop
print "TOTAL";Total
```

Press `Fn+5`. Enter `25`, then `60`, pressing `Enter` after each price. At the next prompt enter `0`. The total is 85 cents.

The lines between `do` and `loop` run once for each price. When you enter zero, `exit do` takes you straight to the first line after `loop`. That’s where the program prints the total.

### Checking each price

A typing mistake such as `-60` would take 60 cents off the total. Press `Space` at `[Edit]` and change the program so that it rejects a negative price and asks again.

```basic
Total=0
do
  input "CENTS";Price
  if Price<0 then
    print "TRY AGAIN"
    continue do
  elseif Price=0 then
    exit do
  else
    print "ADDED";Price
  end if
  Total=Total+Price
loop
print "TOTAL";Total
```

Run the program again. Enter `25`, `-60`, `60` and `0`. You should see `ADDED 25`, then `TRY AGAIN` for the negative price and `ADDED 60` for the correction. The total is still 85 cents.

In the first program the action followed `then` on the same line. Here the line ends with `then`. The choice now extends over several lines, down to `end if`.

For a negative price, `continue do` skips the rest of this pass through the loop. You get another prompt. For zero, the `elseif` test succeeds and `exit do` ends the loop. Only a positive price reaches the addition.

Remove the line that says `continue do` and enter the same four numbers. The warning still appears, but the total drops to 25 cents. After printing the warning, BASIC continues at the addition below `end if`. Put the line back before saving the program.

Press `Fn+0` to quit. If you want to keep the program, save it under a new name such as `PRICES.BAS`. You can also press `N` at the save prompt to discard this exercise.

With a video display, try [Bounce and Life](programs-on-the-basic-volume.md#bounce). On the four-line LCD, go straight to [compiling your triangle program](../basc/compiling-a-listing-into-a-command.md).

<!-- Starter 188 bd04f6da. F5 and F9, both listings and the variant without continue do. Totals 85, 85 and 25. -->
