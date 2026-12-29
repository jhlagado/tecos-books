---
title: Tomorrow's session
parent: Using Tecos
nav_order: 3
nav_group: First session
---

# 3. Tomorrow's session

In the previous chapter you saved a program, quit and reopened it without cutting power. Here you switch the machine off, verify that the program survived on the card and practise recovering it after losing the working copy.

You need the six-row `TIMES.BAS` on `WORK`, with the pause at line 205.

## A cold start

Always return to `A:WORK>` before switching off, because an open editor may still hold unsaved changes in memory.

In Workbench, wait for **Saved** and choose **Power cycle** in **Emulator**. This clears the machine’s working memory (RAM) and keeps the same card. **Reset** keeps RAM as well as the card, so it won’t test whether your file survived a loss of power. On a physical TEC-1G, leave the card in place and switch off and on again.

Look for `B:STORE` on the second row and `A:WORK>` on the last. In Workbench, click the LCD to type.

Open the program and run it with `F5`, entering your name and `3`:

```text
basic times
```

The run pauses here:

```text
THEY ADD UP TO 63
THAT IS 10.5 ON AVER
AGE.
MORE?
```

Your six-row edit survived the power switch. Press `Enter` to finish, press any key at `[Edit]` and quit with `Ctrl+Q`.

## The original program

Because you edited a copy on `WORK`, the original on `BASIC` should still have twelve rows. `type` displays a text file without opening an editor:

```text
cd b:basic
type b:times.bas
```

Press `Space` through the pages until line 140 appears:

```text
140 FOR i=1 TO 12
```

Press `Esc` to stop the listing, then mount `STORE` again with `cd b:store`.

Both files share the same name and the volume keeps them distinct. One copy of `BASIC.COM` on `C:` can open either one.

| File | Volume | Rows |
| --- | --- | --- |
| `TIMES.BAS` | `WORK` | 6 |
| `TIMES.BAS` | `BASIC` | 12 |

## A backup on STORE

Right now your edited version exists in only one place, and the untouched original on `BASIC` cannot replace it. Copy your version to `STORE` as a backup:

```text
copy times.bas b:
dir b:
```

Because `times.bas` has no drive prefix, Tecos reads it from the current drive, `A:`. Confirm that `TIMES.BAS` appears in the `B:` listing, pressing `Space` if the pager pauses and waiting for the prompt before continuing.

A copy on `STORE` protects you against a bad edit or an accidental deletion. Because it lives on the same card as `WORK`, it cannot help if the card itself is lost or damaged, so keep a copy on your computer too. In Workbench, wait for **Saved**, open **Cards**, select your card by name and choose [**Export image**](../workbench/02-what-travels-in-an-image.md#an-export-and-an-import). Keep the downloaded file. Choose **Go to the emulator** and click the LCD to continue.

## A deliberate loss

Check the backup before deleting anything. Open `basic b:times`, press `F5` and enter your name and `3`. Check for `63` and `10.5` at `MORE?`. Press `Enter`, then `Space` at `[Edit]` and `Ctrl+Q` to quit. Continue only if the figures match and the prompt reads `A:WORK>`.

```text
del times.bas
```

```text
A:TIMES.BAS
Enter delete
Esc cancel
```

Read the first row before confirming. If it says `B:TIMES.BAS`, press `Esc` to protect your backup. Continue only with `A:TIMES.BAS`.

Confirmation requires a fresh key press, so if your finger is still on `Enter` from the command, release it and press `Enter` again. Tecos replies `1 deleted`, and `dir` confirms `0 files, 0 B`.

Now copy the backup back to `A:`:

```text
copy b:times.bas a:
```

![The delete question, the empty volume and the restored file.](/images/sessions/using-restore.svg)

Check that `copy` reports `640 bytes`. Open the restored file with `basic times`, run it with `3` and verify `63` and `10.5`. Press `Enter` at `MORE?`, `Space` at `[Edit]` and `Ctrl+Q` to quit.

## Exercise

Spoil the working copy on purpose: open `basic times`, change the loop limit on line 140 from `6` to `9` and save with `Ctrl+S`. Press `Left` to clear the save message and `Ctrl+Q` to quit. Repeat the [cold start](#a-cold-start), then run `copy b:times.bas a:` to restore the six-row version from `STORE`.

Because a file of that name already exists on `WORK`, `copy` pauses to ask before overwriting it:

```text
A:TIMES.BAS
Enter replace
N skip  A all
Esc cancel
```

Press `Enter` to replace the spoiled file. Type `basic times`, press `F5` and enter your name and `3`. Check for `63` and `10.5` at `MORE?`. Press `Enter`, then `Space` at `[Edit]` and `Ctrl+Q` to quit.

## Your next book

To write your own program, start with [BASIC](../basic/index.md). Then use [BASC](../basc/index.md) to turn a saved listing into a command you can run from the prompt.

[At the Tecos prompt](../shell/index.md) covers volumes, copying, moving, deleting, scripts and shell recovery in full. [Editing with TED](../ted/index.md) and [Assembling with TAS](../tas/index.md) show how to edit and run a Z80 assembly program, and [Using LIVE](../live/index.md) lets you stop an assembly program mid-run to inspect registers and memory.
