---
title: Giving the count a name
parent: LIVE
nav_order: 6
nav_group: Editing and debugging with LIVE
---

# 6. Giving the count a name

The first instruction now reads `LD A,02`. Give that value a name
so you can change the number of greetings without editing the
instruction again.

## Inserting a definition

Open the project you saved in [Chapter 5](a-change-during-a-run.md) with
`live greet`. Check for `LD A,02` at `0100h` and press `E`.

Press `Ctrl+F`, type `0100` and press Enter. You’ll land on a blank row with the same address as the first instruction. Press Down once. Check that `~` is beside `LD A,02`.

Press `Ctrl+Enter` to open a line above the instruction. Type
`COUNT EQU 04` and press Down. At `End run? Enter/Esc` press Enter
to accept the new definition. `EQU` gives the name a value without
putting any bytes in the program.

## Using the name

On `LD A,02` press Enter. Press Backspace twice to remove `02`,
type `COUNT` and press Up.

<!-- live:constant | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/changes.mjs | constant-with-addrs -->
```text
 0100
     ~COUNT EQU 0004
 0100 LD A,COUNT
 0102 LD (LEFT),A
```

The blank address beside `COUNT EQU 0004` tells you that the definition occupies no bytes. `LD A,COUNT` still starts at `0100h`. Its second byte now holds `04`.

Press `Ctrl+S` to save. In the Debugger press `P`, check for `LD A,COUNT` and press `Fn+5`. You’ll see four greetings.

## A change in one place

At `Program ended` press `E`. Press `Ctrl+F` and type `COUNT`.
The three rows above `Find: COUNT_` are blank. The new name won’t appear in this list until you reopen the project. Press Enter to find it now. You’ll land on `COUNT EQU 0004`.

Press `Ctrl+F`, then Down to visit `LD A,COUNT`. Press `Ctrl+F`,
then Up to return to the definition. Press Enter, press Backspace
once, type `1` and press Down. The definition now reads
`COUNT EQU 0001`. The instruction still reads `LD A,COUNT`.

Press `Ctrl+S` to save. Press `P` and then `Fn+5`. You’ll get one greeting. Quit with
`Fn+0` and Enter. Type `greet` at the prompt and press Enter to
run the saved program.

## The saved name after a restart

After a cold start with the same card, `dir` on WORK should show
`GREET.COM` and `GREET.TBG`. Run `greet` again. You’ll see one
greeting. Open `live greet`, press `E` and press Up from the first
instruction. Look for `COUNT EQU 0001` above `LD A,COUNT`.

<!-- Checked in emulation on starter 163 with the matrix keyboard, 20 × 4 LCD and 40-column VDP. -->

If you haven’t tried TAS yet, you can build a command from an assembly file at the prompt in [Assembling with TAS](../tas/index.md).
