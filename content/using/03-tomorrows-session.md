---
title: Tomorrow's session
parent: Using Tecos
nav_order: 3
nav_group: First session
---

# 3. Tomorrow's session

You saved a program, quit and opened it again without switching off. In this chapter you remove the power, find the program still there and practise getting it back after losing it.

You need the six-row `TIMES.BAS` on `WORK`, with the pause at line 205.

## A cold start

Return to `A:WORK>` before switching off. A program that is still open may hold changes that have not reached the card.

Switch the TEC-1G off and on again with the same card in place. Tecos starts as it did the first time, with `WORK` on `A:` and `STORE` on `B:`. The machine's memory was cleared, so anything you see now has been read from the card.

Open the program and run it:

```text
basic times
```

Press `Fn+5`, give your name and `3`. The program stops here:

```text
THEY ADD UP TO 63
THAT IS 10.5 ON AVER
AGE.
MORE?
```

Your change survived. Press `Enter`, press a key at `[Edit]` and quit with `Ctrl+Q`.

## The original program

You changed a copy, so the original should still have twelve rows. `type` shows a text file without opening an editor:

```text
cd b:basic
type b:times.bas
```

Press `Space` through the pages until line 140 appears:

```text
140 FOR i = 1 TO 12
```

Press `Esc` to stop, then put `STORE` back with `cd b:store`.

The two files share a name, and the volume tells them apart. One copy of the BASIC program on `C:` can open either of them.

| File | Volume | Rows |
| --- | --- | --- |
| `TIMES.BAS` | `WORK` | 6 |
| `TIMES.BAS` | `BASIC` | 12 |

## A backup on STORE

Your version exists in one place. The copy on `BASIC` can't replace it, because that one has none of your changes. Put a second copy on `STORE`:

```text
copy times.bas b:
dir b:
```

The name `times.bas` has no drive letter, so Tecos takes it from the current drive, `A:`. Check the listing on `B:` for `TIMES.BAS`. Press `Space` if the listing pauses and wait for the prompt before continuing.

A copy on `STORE` protects you from a bad edit or a deleted file. It is on the same card as the original, so it can't help if the card itself is lost or damaged. Keep an image of the whole card on a PC as well.

## A deliberate loss

A backup is worth trusting once you have restored it. Delete the copy on `WORK`:

```text
del times.bas
```

```text
A:TIMES.BAS
Enter delete
Esc cancel
```

`del` always asks. Read the first row, which gives the drive as well as the name. `A:` is the copy you mean to delete. If it said `B:`, this would be the moment to press `Esc`.

The question needs a fresh key press. If your finger is still on `Enter` from the command, release it and press `Enter` again. Tecos reports `1 deleted`. Check with `dir`, which reports `0 files, 0 B`.

Copy the backup into place:

```text
copy b:times.bas a:
```

![The delete question, the empty volume and the restored file.](/images/sessions/using-restore.svg)

Check that the copy back reports `768 bytes`. The original on BASIC occupied 640 bytes. Open the restored file with `basic times`, run it with `3` and check for `63` and `10.5`. Press `Enter` at `MORE?`, press `Space` at `[Edit]` and quit with `Ctrl+Q`.

## Exercise

Spoil the program on purpose. Open `basic times`, change the loop limit on line 140 from 6 to 9 and save it with `Ctrl+S`. Quit, switch the machine off and on, then type `copy b:times.bas a:` to recover the six-row version from `STORE`.

This time a file with that name is already on `WORK`, so `copy` asks a question:

```text
A:TIMES.BAS
Enter replace
N skip  A all
Esc cancel
```

Press `Enter` to replace the spoiled file. Run the program with `3`. You have finished when it reports `63` and `10.5` again.

## Your next book

[At the Tecos prompt](../shell/index.md) covers volumes, copying, moving and deleting in full, along with scripts and what to do when Tecos starts without its usual prompt. [Editing with TED](../ted/index.md) and [Assembling with TAS](../tas/index.md) take the same path of copy, edit, save and run through Z80 assembly. [Using LIVE](../live/index.md) lets you stop an assembly program part-way and look inside it.

_Checked on the emulated TEC-1G with starter 134, 20 × 4 LCD and matrix keyboard, 28 December 2026._
