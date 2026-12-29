---
title: Compiling a listing into a command
parent: BASC
nav_order: 1
nav_group: A command of your own
---

# 1. Compiling a listing into a command

If you edit a `.BAS` listing and save it with `Ctrl+S`, which version runs when you type the command name at the Tecos prompt? To see the difference between saved source and a compiled command, you will build a short program, change the source without recompiling and check both outputs.

Start with a new starter card in [Workbench](https://workbench.tec-os.org/) on the VDP console, with `STORE` on `B:` and `SYSTEM` on `C:`. Run `dir b:` to confirm that `TRIAL.BAS` and `TRIAL.COM` are not already in use (pick another unused name if they are).

## The first build

Type `basic` and enter this complete listing. It reads one side of a right triangle and prints the hypotenuse. The constant 9 is the square of the other side.

```basic
10 DEF FNH(X)=SQR(X^2+9)
20 INPUT "SIDE";A
30 PRINT FNH(A)
```

What answer do you expect if the side you enter is 4? Press `F5` to run the listing in the editor. At `SIDE?` type `4` and press `Enter`. The program adds 9 to 16 and takes the square root of 25. Check for 5, then press `Space` at `[Edit]` to return to the listing.

Press `F9` and enter `b:trial.bas` as the filename. `F9` saves the listing as `TRIAL.BAS`, prints `Building` and compiles `TRIAL.COM` beside it. On the TEC-1G matrix keyboard, use `Fn+5` for `F5`, `Fn+9` for `F9` and `Fn+0` for `F10`.

Wait for `COM WRITTEN`, then press `Space`. When the listing reappears, press `F10` to exit. If the build reports an error, fix it and build again before launching the command. At the Tecos prompt, type `dir b:` to check for the two files, then type `b:trial`. Enter 4 again and check for 5.

## The saved source and the executable

Open the saved listing with `basic b:trial.bas`. On line 10 press `Ctrl+Right` to reach the end. Press `Backspace` twice to remove `9)` and type `20)`. You’ve changed the calculation to the square root of the input squared plus 20.

Press `Ctrl+S` to save (`Saved` confirms the write), then `F10` to exit. Which answer do you expect now? Type `b:trial` and enter 4. The existing executable should still give 5 because `Ctrl+S` only updates `TRIAL.BAS`.

Back at the prompt, compile the saved listing and, after the build succeeds, run the command again.

```text
basc b:trial
b:trial
```

Enter 4. This time the answer should be 6, the square root of 36. The shell compiler reads TRIAL.BAS and replaces TRIAL.COM. The answer tells you which build ran.

On the starter card, BASIC.COM, BASC.COM and BASC.RTL are on SYSTEM. BASC reads its runtime library from the drive it was loaded from and includes the routines the program needs in TRIAL.COM. Running this command requires neither TRIAL.BAS nor BASC.RTL.

_Checked against Tecos starter 162 (source) and starter 134 (emulated VDP and matrix keyboard), 29 December 2026._
