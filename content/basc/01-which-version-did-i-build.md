---
title: Compiling a listing into a command
parent: BASC
nav_order: 1
nav_group: A command of your own
---

# 1. Compiling a listing into a command

A Tecos command can keep printing the old answer even after you save a change in BASIC. You’ll make two files and see which one changes each time you run, save or build.

Keep the card with your [triangle program](../basic/01-what-survives-a-run.md). If you’ve just run Bounce or Life, quit BASIC and type `cd work`. At `A:WORK>`, check that `B:` holds STORE. Type `dir b:trial.*` and check that neither `TRIAL.BAS` nor `TRIAL.COM` exists. If either name is in use, choose another name for both files throughout the lesson.

On a video display, type `con vdp 40` to see the build messages on a wider screen. You can also use the four-line LCD.

## The first build

Type `basic tri`. Use `Ctrl+Shift+S` to save a copy as `b:trial.bas`. Check for `B:TRIAL.BAS` at the top of the editor before you change anything. In line 10 replace `+20` with `+9`. This restores the original triangle with a base of 3.

If you’re starting here without `TRI.BAS`, type `basic` at the prompt and enter the three lines below. Press `Ctrl+S` and save as `b:trial.bas`.

```basic
10 def fn H(X)=sqr(X^2+9)
20 input "SIDE";A
30 print fn H(A)
```

Press `F5` (`Fn+5` on the TEC-1G matrix keyboard) to run it in the editor. At `SIDE?` type `4` and press `Enter`. With 16 plus 9 equal to 25, BASIC prints `5` above `[Edit]`. Press `Space` to return to the listing.

Press `F9` (`Fn+9`). BASIC saves the listing as `TRIAL.BAS`, displays `Build B:TRIAL.BAS` and compiles `TRIAL.COM` beside it.

Wait for `COM WRITTEN`, then press `Space`. When the listing reappears, press `F10` (`Fn+0`) to exit. If the build reports an error, fix it and build again before running the command.

At the Tecos prompt, type `dir b:`. Look for the two files named `TRIAL`. `TRIAL.BAS` holds your source listing and `TRIAL.COM` is the compiled command. Type `b:trial`, enter `4` and check for `5`.

## Comparing the listing and the command

Open the saved listing with `basic b:trial.bas`. On line 10 press `Ctrl+Right` to reach the end, press `Backspace` twice to remove `9)` and type `20)`. The calculation is now the square root of the input squared plus 20.

Press `F5` and enter `4`. BASIC prints `6`, the square root of 36. Press `Space` to return to the listing, press `Ctrl+S` to save (`Saved B:TRIAL.BAS` confirms the write) and press `F10` to exit.

Now type `b:trial` at the prompt and enter `4`. It still prints `5`. `Ctrl+S` updated `TRIAL.BAS`, while `TRIAL.COM` still holds the earlier build.

Type the first command to compile the saved listing. Wait for the Tecos prompt before you type the second command to run it.

```text
basc b:trial
b:trial
```

Enter `4`. This time `b:trial` prints `6`, because `BASC` read the updated `TRIAL.BAS` and replaced `TRIAL.COM`.

On the starter card, `BASIC.COM`, `BASC.COM` and `BASC.RTL` are on `SYSTEM`. `BASC.RTL` is a collection of routines for compiled programs. `BASC` reads this library from the drive it was loaded from and includes the routines the program needs in `TRIAL.COM`. Running `TRIAL.COM` requires neither `TRIAL.BAS` nor `BASC.RTL`.

<!-- Earlier listing, before separating FN from H. Checked on the emulated TEC-1G with starter 164, VDP and matrix keyboard, 29 December 2026. -->
