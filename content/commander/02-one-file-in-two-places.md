---
title: One file in two places
parent: Commander
nav_order: 2
nav_group: Changing files
---

# 2. One file in two places

The files on `ASM` came with the card, and a safe change starts with a copy. In this chapter you copy a program to `STORE`, make a second version under a new name and edit that version without leaving Commander.

Start with `A:ASM` active and `B:STORE` in the other panel.

## Two marked files

`SAMPLE.ASM` uses a second file, `DIGTONE.INC`, when it is built. Both have to go to `STORE`.

Move to `SAMPLE.ASM` and press `Space`. A mark appears beside `SAMPLE.ASM` and the cursor moves down to `DIGTONE.INC`. Press `Space` again to mark `DIGTONE.INC` as well. When the cursor rests on a marked file its hollow triangle fills in. Pressing `F5`, `F6` or `F8` now acts on both marked files, wherever the cursor is in this panel.

`Space` on a marked file clears its mark, and `Esc` clears all the marks in the active panel. For files next to each other, hold `Shift` and press `Up` or `Down`.

## Room for the copy

Press `F9` to open the command menu and `F9` again to check the space. The first two rows show `Free A:` and `Free B:` with the active drive first. Check for `2 files` and `5504` bytes on the third row and `Fits` on the fourth.

`Fits` means that the other volume has room for both files. The answer allows for the way a volume hands out space in whole blocks, so many small files can need more than their total size. If there were too little room you would see `Too big`.

Press any key to close it. The key does nothing else.

## The copy

Press `Left` to confirm the direction: `A:ASM` is active and `B:STORE` is the other volume. Then press `F5`.

The copy starts at once. A line flashes under the last cell of the LCD while Commander works. Each file loses its mark as it is finished, and the bottom row reports `Copied` with `2/2` on the right.

Commander compares each copy with its original before giving it its final name. Press `Tab` to see `SAMPLE.ASM` and `DIGTONE.INC` on `B:STORE`, with the same sizes. Press `Tab` again to return to `ASM`, where the originals remain.

## A name already in use

Make `SAMPLE.ASM` current and press `F5` once more. This time `STORE` already has a file of that name. Read the first two rows together. They tell you which file you would overwrite, `SAMPLE.ASM` on `B:STORE`. Press `Enter` to replace it or `Esc` to stop.

When you copy or move several marked files, the third row offers two more choices. `N` skips this file and leaves it marked. `A` replaces this file and any later clashes in the batch.

Press `Esc`. Commander reports `Cancelled` and the copy on `STORE` stays as it was.

The question needs a fresh key press. If you are still holding `Enter` when it appears, release the key and press it again.

## A copy under a new name

Now make the version you are going to change. With `SAMPLE.ASM` still current, press `Ctrl+F5`. Commander opens a four-row prompt headed `Copy SAMPLE.ASM`, with a `to` line prefilled with `SAMPLE.ASM_` ready to edit, `on B:STORE` on the third row and `Enter OK` and `Esc Cancel` on the fourth.

Press `Backspace` six times to leave `SAMP`, type `2.asm` and press `Enter`. Commander shows names in capitals whichever way you type them.

`Shift+F5` asks the same question with an empty name. Use it to make a third copy by typing `spare.asm` and pressing `Enter`. You will delete `SPARE.ASM` in Chapter 3.

Here’s how the name is chosen for each command.

| Press | Commander |
| --- | --- |
| `F3` or `F4` | Opens the current file for viewing or editing |
| `F5` or `F6` between volumes | Copies or moves the files under their original names |
| `Ctrl` with the key | Asks for a name and fills in the current filename if there is one |
| `Shift` with the key | Asks for a name, starting empty |

A copy or move started with `Ctrl` or `Shift` uses the current file alone. Marks on other files are left as they are.

Press `Tab`. `STORE` now holds `SAMPLE.ASM`, `DIGTONE.INC`, `SAMP2.ASM` and `SPARE.ASM`.

## A small edit

Make `SAMP2.ASM` current on `B:STORE`. On starter 134 press `F4` to open the quick editor. On starter 144 and later press `F3` to open the viewer first. Both let you copy whole lines.

The program ends by printing `Back to the prompt.` You will change that message and keep a note of the old one.

Press `Ctrl+F`, type `Back to the prompt.` with its full stop and press `Enter`. Press `Esc` to stay at the match, then `Ctrl+Left` for the start of the line.

The message and its line end take two rows of source:

```asm
DONE:     DB    "Back to the prompt."
  DB 13,10,"$"
```

Hold `Shift` and press `Down`. Both lines show `*` in the last column. Press `Ctrl+C`. The bottom row says `Copied`, and the two lines are on the clipboard.

If you’re in the quick editor, stay there and follow **Quick editor on starter 134** below.

### TED on starter 144 and later

Press `Esc` to leave the viewer. If the marks clear and the text stays on screen, press `Esc` again. At the panel press `F4` to open `SAMP2.ASM` in TED.

Press `Ctrl+F`, type `Back to the prompt.` and press `Enter`. With the cursor on the match, press `Ctrl+R`. At `Replace: ` type `Built in Commander.` and press `Enter`. Check for `Replaced` and press `Ctrl+S`. Wait for `Saved`, then press `Ctrl+Q` to return to Commander. Continue at **The clipboard and a new file**.

### Quick editor on starter 134

1. Press `Up` twice. The first press takes you to `DONE:` and the second to the preceding line, `CRLF:`. Press `Ctrl+Left` so the search starts before the message.
2. Press `Ctrl+R`. The search text is still there from last time, so press `Enter`.
3. At `Replace with`, type `Built in Commander.` and press `Enter`.
4. The match appears with `Enter Replace N Skip` below it. Press `Enter`.

If the search finds nothing, you see `No match` straight away. If you enter the same text in both fields, the cursor stays where it was and the editor makes no change.

After each replacement, Commander searches forwards from the end of the new text. `Replaced` means there are no more matches after the new text. Earlier matches, including any you skipped with `N`, can still be there.

Press `Ctrl+S` to save the change. The editor shows `Saved` and stays open.

## Leaving without a mistake

Type a stray `X` and press `Esc`. Because the text has changed since you saved it, Commander opens a four-row prompt naming `SAMP2.ASM` on the top row, `Esc Back` on the third row and `Enter Save N Discard` on the fourth.

`Esc` would take you back to the text. Press `N` to throw away the `X`. The version you saved is still on the card. To check, press `F3`, then `Ctrl+F`, type `Built` and press `Enter`. Press `Esc` twice to return to the panel.

## The clipboard and a new file

Press `Ctrl+N` in the `STORE` panel. Commander opens the `Edit/New` prompt for `B:STORE` with an empty `name` field. Type `notes.txt` and press `Enter`.

The editor opens empty. Type `Old message:` and press `Enter`, then press `Ctrl+V`. The two lines you copied from `SAMP2.ASM` appear above the cursor's line. Press `Ctrl+S` to save and `Esc` to leave.

The clipboard is a text file, `CLIP.TXT` on `SYSTEM`. TED, BASIC and LIVE use the same one, and it is still there after a restart. Commander always copies and pastes whole lines.

## Exercise

Open `NOTES.TXT` with `F4`. Remove `Old message:` from the first line without saving. In TED press `Ctrl+Q`, then `N`. In the quick editor press `Esc`, then `N`. View the file with `F3`.

The heading should still be there, followed by the two old lines. Press `Esc` to return to the panel. Check `STORE` for `SAMPLE.ASM` and its include file `DIGTONE.INC`. You should also have the edited copy, the spare and the note. Look for `SAMP2.ASM`, `SPARE.ASM` and `NOTES.TXT`.

_Checked against Tecos starter 161 (source) and starter 134 (emulated four-line LCD and matrix keyboard), 29 December 2026._
