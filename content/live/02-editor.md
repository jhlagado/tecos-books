---
title: The Editor
parent: LIVE
nav_order: 2
nav_group: First session
---

# 2. The Editor

Where does the count live? You can find its definition by name and then follow every instruction that refers to it. Try this with the greeting open in the Editor.

## A name and its uses

Press `Ctrl+F`, type `LEFT` and press `Enter`. Look for `>` beside `DB 00` under `LEFT:`. The two rows belong to one line. Press `F4` to show addresses. The byte you’ve reserved for the count is at `011Ah`.

<!-- live:address | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 011A LEFT:
 011A>DB 00
 011B MSG:
 011B DB "Hello, Ma→
```

Press `Ctrl+N` to visit the next use of `LEFT`. The search wraps to the top of the program, where `LD (LEFT),A` stores the count. Press it again for `LD A,(LEFT)` and again for `LD HL,LEFT`. You won’t stop on `DEC (HL)`. That instruction changes the count through `HL` without mentioning `LEFT`. Use `Ctrl+P` to go back through the same lines.

You can also search for an address. Try `Ctrl+F`, `0106`, `Enter`. The selection lands on `LD A,(LEFT)` at `0105h` because `0106h` falls inside that instruction. A search of up to four hexadecimal digits means an address. Choose names such as `DONE` that contain at least one letter outside `A` to `F`.

Press `F4` again to hide addresses. That gives you 19 columns for source instead of 14. Browse with `Up` and `Down`. On a long line press `Right` to see more and `Left` to come back.

## A missing letter

In the greeting, `JR Z,DONE` comes before the definition of `DONE`. That’s a forward reference. You can enter it as soon as you know what you’ll call the destination. A typing mistake looks much the same at first.

1. Find `0109` with `Ctrl+F` and `Enter`. Press `Enter` again to edit `JR Z,DONE`.
2. Remove the final `E` with `Backspace` and press `Up`. That accepts the change and moves off the line.
3. Press `Ctrl+S`. You can save unfinished work, so check the error count even after a successful save.
4. Press `F5`. The Editor selects `JR Z,DON` and reports `Error undefined name`. There’s no definition of `DON`.

<!-- live:undefined | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
>JR Z,DON
 LD DE,MSG
 LD C,09
Error undefined name
```

Press `Enter`, type `E` and press `Up`. Save with `Ctrl+S` and check for zero errors.

`F2`, `F5` and `F9` each select the first faulty line, even when it’s off the screen. Repeat the command after each correction. Once the last fault is gone, the command takes effect.

## Changing the listing

Try completing a word without changing the program. Press `Ctrl+Enter` to open a new line above the selection. Type `D` and press `Tab`. The first instruction offered is `DAA`. Press `Backspace` to get back to `D`, then `Esc` to cancel the draft.

Press `Enter` on an existing line to change it, including an attached label. While typing, move with `Left` and `Right` and erase with `Backspace`. At the end of a word, `Tab` or `Right` cycles through completions. `Backspace` restores the prefix you typed.

After you accept a line, `Esc` can’t undo it. Press `Up` or `Down` to accept and browse, or `Enter` to accept and open a new line below.

To move several lines, extend a mark with `Shift+Up` or `Shift+Down`. A `+` marks the selected row within the range. `Ctrl+C` copies, `Ctrl+X` cuts and `Ctrl+V` pastes above the current line. Cutting replaces the clipboard. Pasting a copy of a labelled line can create a duplicate name. Check the result before pasting again, since lines accepted before an error stay in the listing.

`Esc` clears a mark or dismisses a message. On a clear listing it offers to save and switch to the Debugger. Press `Esc` again to stay in the Editor.

Leave the corrected greeting in the Editor. If you need to stop here, press `Ctrl+Q` to save and quit. Reopen with `live greet.env` and press `F2` from the Debugger to return to the listing.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
