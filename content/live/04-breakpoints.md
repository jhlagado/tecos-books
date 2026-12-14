---
title: Breakpoints and the loop counter
parent: LIVE
nav_order: 4
nav_group: Using LIVE
---

# 4. Breakpoints and the loop counter

Each time round the loop, the program reads `LEFT` at `AGAIN`. You can stop there on every pass by setting a breakpoint on that instruction.

## A stop by name

At `Program ended`, press `F10` (`Fn+0`) and confirm `Restart program? Y/N` with `Y`. This resets the registers and stack and stops at `0100h`. The program and its data stay in RAM.

Press `L` for Labels. You’ll find the names in address order. Select `AGAIN` at `0105h` and press `Space`. Look for `BP SET 0105`.

<!-- live:breakpoint | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 0105>AGAIN        .
 0119 DONE         .
 011A LEFT         .
BP SET 0105
```

Press `C` for Code and `P` to select the program counter at `0100h`. Press `F5` to run to the breakpoint. Check that the arrow has moved to `0105h`. The first two instructions have run. The console has no new greeting yet.

## The byte at LEFT

Press `L`, then `F`, type `LE` and press `Enter`. This selects the first label beginning with those letters. Press `Enter` again to follow `LEFT` into Memory. Look for `03` at `011Ah`. Each row holds four bytes. On the row starting at `0118h` the count is the third byte and the first letter of the greeting is the fourth.

<!-- live:memory | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 0118 EC C9>03 48  .
 011C 65 6C 6C 6F  .
 0120 2C 20 4D 61  .
 0124 72 6B 21 0D  .
```

Press `V` to inspect the source at the selected address. You can distinguish a data declaration from an instruction here. In Code even a byte of text can look like an instruction, since the Debugger decodes the bytes at the selected address. Press `C` and `P` to return to the stopped instruction.

Leave the program stopped here for Chapter 5. **Press `Space` once on `0105h` to remove the breakpoint**. You should see `BP REMOVED 0105`. Removing the breakpoint leaves the program counter where it was.

## Other ways to stop

For a single stop, select an instruction in Code away from `PC` and press `F5`. Execution stops if it reaches that instruction. A breakpoint along the way can stop you earlier. This is also why a run can end up a few lines short of where you expected. Press `P` before `F5` to run freely.

For a repeated stop, leave the breakpoint set. In the greeting you’d see the counts `03`, `02`, `01` and `00` at `AGAIN`. That’s four visits for three greetings. On the final visit the zero test takes the branch to `DONE`.

Set each breakpoint on the first byte of an instruction. You can have up to eight inside the program. During execution the Debugger temporarily replaces that byte with `RST 30h` to regain control. At a stop you see the original instruction again. Keep `RST 30h` free when writing programs for LIVE.

While the program runs, hold `Ctrl+Esc` to catch it at its next call through `0005h`. Press `S` to see the return address left by the caller. Finish any line of input already in progress first. A loop that never calls BDOS needs a breakpoint inside the loop.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
