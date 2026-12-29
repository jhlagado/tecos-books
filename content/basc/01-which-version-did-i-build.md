---
title: Compiling a listing into a command
parent: BASC
nav_order: 1
nav_group: A command of your own
---

# 1. Compiling a listing into a command

In this lesson you compile a short BASIC listing into a Tecos command, edit the listing and compare what runs inside BASIC with what runs at the prompt.

Start with a new starter card in [Workbench](https://workbench.tec-os.org/) on the VDP console, with `STORE` on `B:` and `SYSTEM` on `C:`. Run `dir b:` to confirm that `TRIAL.BAS` and `TRIAL.COM` are not already in use (pick another unused name if they are).

## The first build

Type `basic` and enter this complete listing. It reads one side of a right triangle and prints the hypotenuse. The constant 9 is the square of the other side.

```basic
10 DEF FNH(X)=SQR(X^2+9)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

For a side of 4, the program adds 9 to 16 and takes the square root of 25, giving 5. Press `F5` (`Fn+5` on the TEC-1G matrix keyboard) to run the listing in the editor. At `SIDE?` type `4` and press `Enter`. Check for `5`, then press `Space` at `[Edit]` to return to the listing.

Press `F9` (`Fn+9`) and enter `b:trial.bas` as the filename. BASIC saves the listing as `TRIAL.BAS`, displays `Build B:TRIAL.BAS` and compiles `TRIAL.COM` beside it.

Wait for `COM WRITTEN`, then press `Space`. When the listing reappears, press `F10` (`Fn+0`) to exit. If the build reports an error, fix it and build again before running the command.

At the Tecos prompt, type `dir b:`. You now have two files on `B:`: `TRIAL.BAS` holds your source listing, and `TRIAL.COM` is the compiled command. Type `b:trial`, enter `4` and check for `5`.

## Comparing the listing and the command

Open the saved listing with `basic b:trial.bas`. On line 10 press `Ctrl+Right` to reach the end, press `Backspace` twice to remove `9)` and type `20)`. The calculation is now the square root of the input squared plus 20.

Press `F5` and enter `4`. BASIC prints `6`, the square root of 36. Press `Space` to return to the listing, press `Ctrl+S` to save (`Saved B:TRIAL.BAS` confirms the write) and press `F10` to exit.

Now type `b:trial` at the prompt and enter `4`. It still prints `5`, not `6`. `Ctrl+S` updated `TRIAL.BAS`, while `TRIAL.COM` still holds the earlier build.

Compile the saved listing from the prompt and run the command again:

```text
basc b:trial
b:trial
```

Enter `4`. This time `b:trial` prints `6`, because `BASC` read the updated `TRIAL.BAS` and replaced `TRIAL.COM`.

On the starter card, `BASIC.COM`, `BASC.COM` and `BASC.RTL` are on `SYSTEM`. `BASC` reads its runtime library from the drive it was loaded from and includes the routines the program needs in `TRIAL.COM`. Running `TRIAL.COM` requires neither `TRIAL.BAS` nor `BASC.RTL`.

_Checked against Tecos starter 164 (source) and starter 134 (emulated VDP and matrix keyboard), 29 December 2026._
