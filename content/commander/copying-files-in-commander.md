---
title: Copying files in Commander
parent: Commander
nav_order: 21
folio: 21
---

# 21. Copying files in Commander

The starter card includes assembly programs on `ASM`. Copying a program to `STORE` keeps the original intact. A second copy on `STORE` gives the edited version a separate name.

Start with `A:ASM` active and `B:STORE` in the other panel.

## Two marked files

`SAMPLE.ASM` uses a second file, `DIGTONE.INC`, when it is built. Both have to go to `STORE`.

Use `Down` to select `SAMPLE.ASM`. Press `Space`. The mark stays beside `SAMPLE.ASM` as the cursor moves to `SNAKE9.ASM`.

`DIGTONE.INC` comes earlier in the list. Press `Ctrl+Left` to return to `DEMO.ASM`, then `Down` once to reach `DIGTONE.INC`. Press `Space` to mark it. The cursor now points to `HELLO.COM`, but `Fn+5` will copy the two marked files.

`Space` on a marked file clears its mark, and `Esc` clears all the marks in the active panel. For files next to each other, hold `Shift` and press `Up` or `Down`.

## Room for the copy

Press `Fn+9` to open the command menu and `Fn+9` again to check the space. The first two rows show `Free A:` and `Free B:` with the active drive first. Check for `2 files` and `5504` bytes on the third row and `Fits` on the fourth.

`Fits` means that the other volume has room for both files. Tecos allocates space in whole blocks, so a group of small files may occupy more space than the sum of their sizes. Commander reports `Too big` if the files will not fit.

Any key closes the space display without performing its usual action.

## The copy

Press `Left` to check the direction of the copy. `A:ASM` is active and `B:STORE` is the other volume. Then press `Fn+5`.

The copy starts at once. A line flashes under the last cell of the LCD while Commander works. Each file loses its mark as it is finished, and the bottom row reports `Copied` with `2/2` on the right.

Commander compares each copy with its original before giving it its final name. Press `Tab` to see `SAMPLE.ASM` and `DIGTONE.INC` on `B:STORE`, with the same sizes. Press `Tab` again to return to `ASM`, where the originals remain.

## A name already in use

Press `Ctrl+Left`, then `Down` eight times to reach `SAMPLE.ASM`. Press `Fn+5` once more. This time `STORE` already has a file of that name. The first two rows identify the file at the destination, `SAMPLE.ASM` on `B:STORE`. `Enter` would replace it.

For a copy or move involving several marked files, the third row offers two more choices. `N` skips this file and leaves it marked. `A` replaces this file and any later clashes in the batch.

Press `Esc`. Commander reports `Cancelled` and the copy on `STORE` stays as it was.

Confirmation requires a fresh keypress. If `Enter` is still down when the prompt appears, release it and press it again to confirm.

## A copy under a new name

The next copy is for editing. With `SAMPLE.ASM` still current, press `Ctrl+Fn+5`. Commander opens a four-row prompt headed `Copy SAMPLE.ASM`, with a `to` line prefilled with `SAMPLE.ASM_` ready to edit, `on B:STORE` on the third row and `Enter OK` and `Esc Cancel` on the fourth.

Press `Backspace` six times to leave `SAMP`, type `2.asm` and press `Enter`. Commander displays filenames in upper case regardless of the case used for entry.

`Shift+Fn+5` asks the same question with an empty name. Use it to make a third copy by typing `spare.asm` and pressing `Enter`. The spare copy is safe to delete in Chapter 22.

The modifier key determines the initial contents of the name field.

| Press | Commander |
| --- | --- |
| `Fn+3` or `Fn+4` | Opens the current file for viewing or editing |
| `Fn+5` or `Fn+6` between volumes | Copies or moves the files under their original names |
| `Ctrl` with the key | Asks for a name and fills in the current filename if there is one |
| `Shift` with the key | Asks for a name, starting empty |

A copy or move started with `Ctrl` or `Shift` uses the current file alone. Marks on other files are left as they are.

Press `Tab`. `STORE` now holds `SAMPLE.ASM`, `DIGTONE.INC`, `SAMP2.ASM` and `SPARE.ASM`.

## A small edit

Press `Down` once from `DIGTONE.INC` to select `SAMP2.ASM` on `B:STORE`. Press `Fn+3` to open the read-only viewer. Copying lines from the viewer leaves the file unchanged.

The program ends by printing `Back to the prompt.` A copy of the original message on the clipboard provides a record of the text before editing.

Press `Ctrl+F`, type `Back to the prompt.` with its full stop and press `Enter`. Press `Esc` to stay at the match, then `Ctrl+Left` for the start of the line.

Two lines of source define the message and its line ending.

```asm
DONE:     DB    "Back to the prompt."
  DB 13,10,"$"
```

Hold `Shift` and press `Down`. Both lines show `*` in the last column. Press `Ctrl+C`. The bottom row says `Copied`, and the two lines are on the clipboard.

<a id="ted-on-starter-144-and-later"></a>

### Changing the message in TED

Press `Esc` to return to the panel. The bottom row says `Unchanged`. Press `Fn+4` to open `SAMP2.ASM` in TED.

Press `Ctrl+F`, type `Back to the prompt.` and press `Enter`. When TED shows `Found`, press `Ctrl+R`. At `Replace:` type `Built in Commander.` and press `Enter`.

Check for `Replaced` and press `Ctrl+S`. Wait for `Saved`, then press `Ctrl+Q` to return to Commander. TED’s session file, `TED.SES`, now appears on `STORE`. Leave it there.

<a id="quick-editor-on-starter-134"></a>

## The clipboard and a new file

Press `Ctrl+N` in the `STORE` panel. Commander opens the `Edit/New` prompt for `B:STORE` with an empty `name` field. Type `notes.txt` and press `Enter`.

For this new file Commander opens its own quick editor. Press `Fn+1` for help and `Esc` to return to the editor. Type `Old message:` and press `Enter`, then press `Ctrl+V`. The two lines copied from `SAMP2.ASM` appear above the cursor's line. Press `Ctrl+S` and wait for `Saved`. Press `Esc` to leave the quick editor.

The clipboard is a text file, `CLIP.TXT` on `SYSTEM`. TED, BASIC and LIVE use the same one, and it is still there after a restart. Commander always copies and pastes whole lines.

<a id="leaving-without-a-mistake"></a>

<a id="exercise"></a>

## Discarding an unsaved change

For an existing file such as `NOTES.TXT`, `Fn+4` opens TED. Press `Fn+4` on `NOTES.TXT` and type `X` before `Old message:`. Press `Ctrl+Q`. At `Save? Enter/N/Esc`, press `N`.

Press `Fn+3` to check the saved note. The note should begin with `Old message:` without the `X`, followed by the two original lines. Press `Esc` to return to the panel.

`STORE` now holds six files. In order they are `DIGTONE.INC`, `NOTES.TXT`, `SAMP2.ASM`, `SAMPLE.ASM`, `SPARE.ASM` and `TED.SES`. Leave `NOTES.TXT` current.

<!-- Lesson checked against the starter 164 replay on the emulated four-line LCD and matrix keyboard, 29 December 2026. Earlier checks used starter 161 source and starter 134 on the emulated LCD. -->
