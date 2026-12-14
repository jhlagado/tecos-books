---
title: Giving the count a name
parent: LIVE
nav_order: 6
nav_group: Using LIVE
---

# 6. Giving the count a name

The greeting has two counts. One tells the program how many greetings to print at the start. The other tells it how many are left as it runs. You’ve already given the second one a name, `LEFT`. Now give the starting value a name of its own.

## Inserting a definition

Keep the project from [Chapter 5](05-changes.md). If you’re still in the Editor at `MSG`, press `Ctrl+F`, type `0100` and press `Enter` to return to the first instruction.

If you’ve quit, type `live greet.env` at the Tecos prompt. When the Debugger stops on `LD A,02`, press `F2` and wait for the Editor.

Check that the Editor has `>` beside `LD A,02` before you insert the new line.

Press `Ctrl+Enter` to open a new line **above** the instruction. Type the following line and press `Down`.

```asm
  COUNT EQU 04
```

If the Editor asks `End run? Y/N`, press `Y`. You’re changing the layout of the listing and will start a fresh run. The Editor writes the value as `0004`, with space for a full 16-bit word.

`EQU` gives a name to a value. Leave the colon off `COUNT`. Compare that with `LEFT:`, where the colon ties the name to a place in memory. There’s a byte at `LEFT` that the program can change. There’s no byte set aside for `COUNT`.

## Using the name

Select `LD A,02`. Press `Enter`, erase the two digits with `Backspace`, type `COUNT` and press `Up`. Here are the first three lines together.

```asm
  COUNT EQU 0004
  LD A,COUNT
  LD (LEFT),A
```

<!-- live:constant | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 ORG 0100
>COUNT EQU 0004
 LD A,COUNT
 LD (LEFT),A
```

Press `F4` to check the addresses. The load still starts at `0100h` and the store at `0102h`. Inserting the definition took no room in the program. Press `F4` again to hide the addresses.

Press `Ctrl+S` and check for zero errors. Press `F5` to open the Debugger and `F5` again to run. Count the four new greetings.

## A change in one place

Return to the Editor with `F2`. Use `Ctrl+F` to find `COUNT`. Press `Ctrl+N` to visit the instruction that uses it and `Ctrl+P` to come back to the definition. If you want just one greeting, change the last digit of the definition to `1`. Leave the instruction alone.

After saving, run the project again. If you also want the new version at the Tecos prompt, return to the Editor and export it with `F9`. Until you export, the `.COM` file still contains the earlier two-greeting program.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
