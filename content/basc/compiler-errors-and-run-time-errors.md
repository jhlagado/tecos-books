---
title: Compiler errors and run-time errors
parent: BASC
nav_order: 2
nav_group: A command of your own
---

# 2. Compiler errors and run-time errors

Use the writable starter card from [the TRIAL exercise](compiling-a-listing-into-a-command.md). At the Tecos prompt, run `dir b:` and check that `JUMP.BAS`, `JUMP.COM`, `RECIP.BAS` and `RECIP.COM` are free. Choose unused names if you already have those files.

## A line the program never reaches

Open a new listing with `basic` and enter these three lines.

```basic
10 PRINT 42
20 END
30 PRINT (
```

Press `Fn+5`. Check for 42 and press `Space` at `[Edit]` to return to the listing. The interpreter printed the number on line 10 and stopped at `END` on line 20. It never reached the unfinished calculation on line 30.

Press `Fn+9` and save as `b:jump.bas`. Wait for BASIC to reopen with `?SYNTAX ERROR IN 30` at the top. BASC checks the whole listing, including line 30. The opening parenthesis starts an expression that never finishes.

Press `Space` to resume editing, then `Fn+0` to exit. Use `dir b:` to check that `JUMP.BAS` is present and `JUMP.COM` is absent. `Fn+9` saved the source before the compiler checked it. At the Tecos prompt, type `basc b:jump` to compile that same file. Look for the same error message at the prompt, where you started the compiler.

## The repaired build

Reopen the listing with `basic b:jump.bas`. Move to line 30 and press `Ctrl+X` to cut the line. Press `Fn+9` to save and build, then `Space` after the success message and `Fn+0` to exit. Run `b:jump` and check for 42.

Now try a failed build with a working `JUMP.COM` already on the card. Open `basic b:jump.bas`, change `42` to `43` and add `30 PRINT (` after line 20 again. Press `Fn+9`. When the error appears, press `Space` and exit with `Fn+0`.

Run `b:jump`. You should still see `42`. The compiler stopped before it replaced `JUMP.COM`. Open `basic b:jump.bas` and check that line 10 says `43`. Cut line 30 again, press `Fn+9` and wait for `COM WRITTEN`. Press `Space`, quit with `Fn+0` and run `b:jump` to check for `43`.

## A zero denominator

At the Tecos prompt, type `basic` and enter this listing. It asks for a number and divides 1 by that number.

```basic
10 INPUT "NUMBER";A
20 PRINT 1/A
```

Press `Fn+9` and save as `b:recip.bas`. After the build succeeds, press `Space` and leave BASIC with `Fn+0`. Run `b:recip` twice. Enter 2 the first time and expect `.5`. Enter 0 the second time and look for `?DIVISION BY ZERO ERROR IN 20`. BASC could check the spelling of `1/A` when it compiled the program. The division can fail only when you run it and supply a value for `A`.

Reopen the file with `basic b:recip.bas`. Press `Down` and `Ctrl+X` to cut line 20. Press `Ctrl+Right` to reach the end of line 10, then `Enter` to start the new line 20. Complete the listing.

```basic
10 INPUT "NUMBER";A
20 IF A=0 THEN 40
30 PRINT 1/A:END
40 PRINT "USE A NONZERO NUMBER"
```

Press `Fn+9` to rebuild, then return to Tecos and run `b:recip` with each input again. Check that 2 still gives one half and that 0 reaches the message on line 40. For zero, line 20 jumps straight to the message. For any other number, line 30 prints the result and `END` stops the program before it reaches the message.

<!-- Checked against Tecos starter 162 (source) and starter 134 (emulated VDP and matrix keyboard), 29 December 2026. -->
