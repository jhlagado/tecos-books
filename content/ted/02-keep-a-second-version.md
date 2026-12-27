---
title: Keep a second version
parent: TED
nav_order: 2
nav_group: Editing
---

# 2. Keep a second version

Once you change a line in TED, two versions exist at the same time: the original bytes on the card and your unsaved draft in RAM. In this chapter you edit `SAMPLE.ASM`, test cancelling a quit so nothing is lost, save your changes under a second 8.3 name and flip between both versions with `Ctrl+O`.

## Separating RAM edits from disk

With `SAMPLE.ASM` open on `A:WORK` at `HELLO:`, move the cursor to the `T` of `Tecos` inside:

```asm
HELLO:    DB    "Hello from Tecos."
```

Delete the five letters of `Tecos` using `Delete` (or `Right` then `Backspace` five times on the matrix keyboard) and type `WORK` so the line reads:

```asm
HELLO:    DB    "Hello from WORK."
```

TED holds the typed characters in its RAM added-text arena and updates its piece table. The `SAMPLE.ASM` file on `A:WORK` still contains `Hello from Tecos.`.

Test the safety net before saving. Press `F10` (`Fn+0`) or `Ctrl+Q` to quit. Because the buffer has unsaved changes, TED does not exit. The status row asks:

```text
Save? Enter/N/Esc
```

Predict what will happen if you press `Esc`: TED should cancel the quit, keep `Hello from WORK.` on screen and leave `SAMPLE.ASM` on disk untouched.

Press `Esc`. The prompt clears and the edited `HELLO:` line stays in view. Pressing `N` at that prompt would discard the draft and exit, while a fresh press of `Enter` would save `SAMPLE.ASM` first and then exit.

## Saving under a second 8.3 name

Keep `SAMPLE.ASM` intact as your reference copy and write the edited draft to a second file named `SAMP2.ASM`.

Press `Ctrl+Shift+S` (Save As). The status row prompts `Save as: `. Type `SAMP2.ASM` and press `Enter`. If `SAMP2.ASM` already exists on the volume, TED asks `Replace SAMP2.ASM` and waits for a fresh `Enter` to overwrite or `N` or `Esc` to cancel. Here `SAMP2.ASM` is new, so TED stages the file through `SAMP2.$$$`, renames it into place, collapses the piece table into one file piece and shows `Saved` on the status row.

Check the filename on the status row now. It reads `SAMP2.ASM`, not `SAMPLE.ASM`. From this point on, `Ctrl+S` saves directly to `SAMP2.ASM`.

If you ever start a fresh file from scratch with `Ctrl+N`, TED opens an empty unnamed buffer and prompts `Save as: ` the first time you press `Ctrl+S`.

## Flipping between two files with Ctrl+O

Press `Ctrl+O` to open another file without leaving TED. Because you moved from `SAMPLE.ASM` to `SAMP2.ASM`, the `Open: ` prompt offers the previous filename automatically. The first printable character you type replaces the offered name, while `Backspace` edits it.

Press `Enter` to accept `SAMPLE.ASM`. TED reopens `SAMPLE.ASM` at its remembered cursor line. Check the `HELLO:` line: it still reads `"Hello from Tecos."`, confirming that Save As left the original file untouched.

Press `Ctrl+O` and `Enter` once more to flip straight back to `SAMP2.ASM`. Confirm the status row shows `SAMP2.ASM` and the `HELLO:` line reads `"Hello from WORK."`.

## Checking both files from the prompt

Quit TED with `F10` or `Ctrl+Q`. Because `SAMP2.ASM` has no unsaved changes, TED returns straight to `A:WORK>` without prompting.

Verify both files on the volume and reopen your edited copy from the prompt:

```text
dir
ted samp2.asm
```

`dir` lists both `SAMPLE.ASM` and `SAMP2.ASM` on `A:WORK`. Reopening `SAMP2.ASM` and pressing `Ctrl+F` for `WORK` confirms that your change survived the round trip to the card.

If you later want to rename a scratch file or tidy up old drafts at the prompt, use `move oldname.asm newname.asm` to rename or move a file across volumes, and `del oldname.asm` to remove one. `del` names the file and waits for a fresh `Enter` before deleting it, or `Esc` to cancel.

Leave `SAMP2.ASM` on `A:WORK` for [Chapter 3](03-a-diagnostic-with-an-address.md), where you build and run it directly from TED.
