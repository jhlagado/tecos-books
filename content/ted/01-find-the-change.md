---
title: Find the change
parent: TED
nav_order: 1
nav_group: Editing
---

# 1. Find the change

Before you edit a source file, you want to know that you are working on a disposable copy, that you can locate the line you mean to change and that nothing outside the four-line LCD is silently lost. In this chapter you open a copy of `SAMPLE.ASM` on `A:WORK`, find the greeting it prints and cross the right edge of the twenty-column display.

## A working copy on WORK

Start from a fresh starter card at the `A:WORK>` prompt. Check which volumes are mounted with bare `cd`, then mount `ASM` on drive `B:` and copy `SAMPLE.ASM` and its include file `DIGTONE.INC` onto `A:WORK`. On the four-line LCD, `cd` fills three screens. Press `Space` at each pause until you see `A:WORK>` again.

```text
cd
cd b:asm
copy b:sample.asm a:
copy b:digtone.inc a:
dir
```

`dir` lists `SAMPLE.ASM` and `DIGTONE.INC` on `A:WORK`. Keeping your edits on `A:WORK` leaves the originals on `ASM` untouched, and copying `DIGTONE.INC` beside `SAMPLE.ASM` means `TAS` can assemble your copy later from the same volume.

## Opening the file and the status row

Open your copy of `SAMPLE.ASM` in TED from `A:WORK>`:

```text
ted sample.asm
```

TED leaves the original bytes on the card and reads them in place through a piece table, keeping only new edits in RAM. On the 20 × 4 LCD the top three rows show the start of `SAMPLE.ASM` and row 4 is the status row. On a 40-column or 80-column VDP display the status row sits at the bottom of the screen with room for longer hints.

On the LCD, look for the shortened name `SAMPL` on the left and `L1 C1` on the right. The help hint between them shortens from `F1 Help` to `F1` as the line and column numbers grow. When a message appears, the whole row can change. For example, `TED  SA.ASM    Found` shows a shorter name and no cursor position.

## The help screen

Press `F1` (`Fn+1` on the matrix keyboard) to open TED's built-in command summary. Each row is formatted to fit the 20-column LCD. Use `Up` and `Down` to scroll one row at a time, and `Left` and `Right` to turn pages.

Press `Esc` or `F1` to close the help screen. TED returns to `SAMPLE.ASM` with the cursor still at line 1, column 1 and no text changed.

## Searching for the greeting

The last line of source in `SAMPLE.ASM` is the `%INCLUDE` directive on line 225. TED shows an empty line after it. Use Find to jump straight to the text the program prints.

Press `Ctrl+F`. Look for `Find:` on the status row. Type `Hello` and press `Enter`. Predict what TED will show before you press `Enter`: `SAMPLE.ASM` contains a greeting string for the console and a second string for row 2 of the LCD, so the first match should land on the console greeting.

Check the screen. The status row shows `Found` and the cursor sits on `Hello` inside the `HELLO:` line:

```asm
HELLO:    DB    "Hello from Tecos."
```

Now look for the second match without retyping the query. Press `Ctrl+F` again and press `Down` inside the `Find:` prompt. TED advances to the next occurrence of `Hello`:

```asm
LCDTXT:   DB    "Hello from SAMPLE   "
```

Press `Ctrl+F` and `Up` to step back to `HELLO:`. If a search runs past the end or start of the file and finds a match from the other end, the status row reports `Wrapped`. If no match exists, it reports `Not found` and leaves the cursor where it was.

Before changing anything, read the `HELLO:` and `LCDTXT:` lines and predict what `SAMPLE` will print when assembled and run: `Hello from Tecos.` on the console and `Hello from SAMPLE` on row 2 of the LCD.

## Crossing the twenty-column edge

On a 20 × 4 LCD a single source line is often wider than the screen. TED never wraps or clips bytes to fit the LCD. Instead, it slides the visible 20-column window horizontally across the current line as the cursor moves.

Move the cursor onto the `LCDTXT:` line and press `Ctrl+Left` to jump to column 1. Note a distinctive character near the right edge of the LCD, such as the opening quote in column 17, and check the column number on the status row.

Now step right past column 20 using the `Right` arrow key. Watch the viewport shift left while the column number on the status row climbs past `C20`. The characters before the window have only scrolled out of view. They are still in the file.

Press `Ctrl+Right` to jump straight to the end of the line, then `Ctrl+Left` to return to column 1. The start of the line comes back into view.

## Moving across a long file

When you know roughly where a routine sits, move by pages or jump directly to a line number rather than holding an arrow key:

- Press `Ctrl+Down` to move down one page (the visible text rows minus one) and `Ctrl+Up` to move up one page.
- Press `Ctrl+G`, type `1` and press `Enter` to jump to line 1. Try `Ctrl+G` with `999` and press `Enter`. TED stops at the empty last line, `L226 C1`.
- Press `Ctrl+G`, type `189` and press `Enter` to return to `HELLO:` for the next chapter.

Leave `SAMPLE.ASM` open at `HELLO:` or note its line number before continuing to [Chapter 2](02-keep-a-second-version.md).
