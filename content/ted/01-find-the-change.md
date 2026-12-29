---
title: Find the change
parent: TED
nav_order: 1
nav_group: Editing
---

# 1. Find the change

The sample program prints two greetings. You’ll find both in a working copy and learn to read the ends of lines wider than the LCD.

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

TED leaves the original bytes on the card and reads them in place using a list called a *piece table*. Each entry locates a stretch of text on the card or in the changes you’ve typed in memory. On the 20 × 4 LCD the top three rows show the start of `SAMPLE.ASM` and row 4 is the status row. On a 40-column or 80-column VDP display the status row sits at the bottom of the screen with room for longer hints.

On the LCD, look for the shortened name `SAMPL` on the left and `L1 C1` on the right. The help hint between them shortens from `F1 Help` to `F1` as the line and column numbers grow. When a message appears, the whole row can change. For example, `TED  SA.ASM    Found` shows a shorter name and no cursor position.

## The help screen

Press `F1` (`Fn+1` on the matrix keyboard) to open TED's built-in command summary. Each row is formatted to fit the 20-column LCD. Use `Up` and `Down` to scroll one row at a time, and `Left` and `Right` to turn pages.

Press `Esc` or `F1` to close the help screen. TED returns to `SAMPLE.ASM` with the cursor still at line 1, column 1 and no text changed.

## Searching for the greeting

The last line of source in `SAMPLE.ASM` is the `%INCLUDE` directive on line 225. TED shows an empty line after it. Use Find to jump straight to the text the program prints.

Press `Ctrl+F`. At `Find:` on the status row, type `Hello` and press `Enter`.

Check the screen. The status row shows `Found` and the cursor sits on `Hello` inside the `HELLO:` line:

```asm
HELLO:    DB    "Hello from Tecos."
```

Now look for the second match without retyping the query. Press `Ctrl+F` again and press `Down` inside the `Find:` prompt. TED advances to the next occurrence of `Hello`:

```asm
LCDTXT:   DB    "Hello from SAMPLE   "
```

Press `Ctrl+F` and `Up` to step back to `HELLO:`. If a search runs past the end or start of the file and finds a match from the other end, the status row reports `Wrapped`. If no match exists, it reports `Not found` and leaves the cursor where it was.

The program sends `Hello from Tecos.` to the console and `Hello from SAMPLE` to row 2 of the LCD. In Chapter 2 you’ll change only the console greeting.

## Crossing the twenty-column edge

On a 20 × 4 LCD a single source line is often wider than the screen. TED never wraps or clips bytes to fit the LCD. Instead, it slides the visible 20-column window horizontally across the current line as the cursor moves.

Press `Ctrl+F` and `Down` to return to `LCDTXT:` and press `Ctrl+Left` to jump to column 1. Note a distinctive character near the right edge of the LCD, such as the opening quote in column 17, and check the column number on the status row.

Now step right past column 20 using the `Right` arrow key. Watch the text shift left while the column number on the status row climbs past `C20`. The characters before the window have only scrolled out of view. They are still in the file.

Press `Ctrl+Right` to jump straight to the end of the line, then `Ctrl+Left` to return to column 1. The start of the line comes back into view.

## Moving across a long file

When you know roughly where a routine sits, move by pages or jump directly to a line number rather than holding an arrow key:

- Press `Ctrl+Down` to move down one page (the visible text rows minus one) and `Ctrl+Up` to move up one page.
- Press `Ctrl+G`, type `1` and press `Enter` to jump to line 1. Try `Ctrl+G` with `999` and press `Enter`. TED stops at the empty last line, `L226 C1`.
- Press `Ctrl+G`, type `189` and press `Enter` to return to `HELLO:` for the next chapter.

Leave `SAMPLE.ASM` open at `HELLO:` or note its line number before continuing to [Chapter 2](02-keep-a-second-version.md).
