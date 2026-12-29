---
title: Compiling a listing into a command
parent: BASC
nav_order: 1
nav_group: A command of your own
---

# 1. Compiling a listing into a command

A Tecos command can keep printing the old answer even after you save a change in BASIC. You’ll make two files and see which one changes each time you run, save or build.

In [Workbench](https://workbench.tec-os.org/), choose **Cards** and **New starter card**. On a TEC-1G with only the four-line LCD, start with a fresh starter card and skip the video command below.

You start on `A:WORK`. Both WORK and `B:STORE` are empty. The compiler and its library are on `C:SYSTEM`. With the Workbench video display, type `con vdp 40` so you can see the listing and the build messages on the wider screen.

## The first build

Enter the triangle program from [BASIC Chapter 1](../basic/01-what-survives-a-run.md) on this card. You’ll save the listing and build the command on `B:STORE` so you can see both files with `dir b:`.

At the Tecos prompt type `basic` and press `Enter`. Type these lines, pressing `Enter` after the first two.

```basic
10 def fn H(X)=sqr(X^2+9)
20 input "SIDE";A
30 print fn H(A)
```

Press `F5` (`Fn+5` on the TEC-1G matrix keyboard) to run it in the editor. At `SIDE?` type `4` and press `Enter`. With 16 plus 9 equal to 25, BASIC prints `5` above `[Edit]`. Press `Space` to return to the listing.

Press `F9` (`Fn+9`) and enter `b:trial.bas` at `File:`. Press `Enter`. BASIC saves the listing as `TRIAL.BAS`, displays `Build B:TRIAL.BAS` and compiles `TRIAL.COM` beside it.

Wait for `COM WRITTEN`, then press `Space`. When the listing reappears, press `F10` (`Fn+0`) to exit. If the build reports an error, fix it and build again before running the command.

At the Tecos prompt, type `dir b:`. Check for two files on `B:`. `TRIAL.BAS` holds your source listing and `TRIAL.COM` is the compiled command. Type `b:trial`, enter `4` and check for `5`.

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
