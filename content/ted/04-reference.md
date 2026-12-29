---
title: Keys, limits and error codes
parent: TED
nav_order: 4
nav_group: Reference
---

# 4. Keys, limits and error codes

Look up `EDIT error NN` and `Save failed NN` in separate tables at the end of this chapter. Keep TED open after a failed save so you can still save the draft under another name.

## Command line

```text
TED [NAME.EXT [LINE]]
```

Type `ted samp2.asm 49` to open line 49. Omit the number to start at line 1. If the file doesn’t exist, `ted newname.asm` opens an empty draft under that name. Save it to create the file.

With no file name, TED checks `TED.SES` and `TED.ERR` in the current area. It uses the first available entry in this order.

1. The file, line and column of the last build error
2. The last edited file at the saved cursor position
3. The root file of the project
4. The only `.ASM` file in the area, if there is just one

Filenames must be valid CP/M 8.3 names. TED reserves `.BAK` and `.$$$` for save staging and refuses to open or save files with those extensions.

## Keyboard reference

On the TEC-1G matrix keyboard hold `Fn` with the digit for function keys (`Fn+1` for `F1`, `Fn+5` for `F5`, `Fn+9` for `F9`, `Fn+0` for `F10`). Use `Right` then `Backspace` for forward delete on the matrix keyboard.

| Key | Action |
| --- | --- |
| `F1` | Open the command screen. `Up` and `Down` scroll, `Left` and `Right` page, `Esc` or `F1` returns |
| `Ctrl+N` | Start a new empty unnamed document. An asterisk beside the name marks unsaved changes |
| `Ctrl+O` | Open another file. When a previous filename is offered, `Enter` returns to its saved line. Clear the name with `Backspace` before typing another |
| `Ctrl+S` | Save the current document (prompts `Save as:` when unnamed) |
| `Ctrl+Shift+S` | Save As under a new 8.3 filename. Asks before replacing an existing file |
| `F5` | Build the root with `TAS`, run the program on success, wait for a key and return to TED |
| `F9` | Build the root with `TAS` and return to the diagnostic or saved edit place |
| `F10` or `Ctrl+Q` | Quit TED. Prompts `Save? Enter/N/Esc` if the buffer has unsaved changes |
| `Ctrl+F` | Find text forward. Inside `Find:`, `Up` finds the previous match and `Down` finds the next match |
| `Ctrl+R` | Replace the current exact match of the active Find query |
| `Ctrl+G` | Go to a line by number. Numbers past the end jump to the last line |
| `Ctrl+A` | Select the entire document |
| `Arrows` | Move one character or one line |
| `Ctrl+Up`, `Ctrl+Down` | Page Up and Page Down (visible text rows minus one) |
| `Ctrl+Left`, `Ctrl+Right` | Home and End (start and end of the current line) |
| `Shift` + move key | Extend the selection. The four-line LCD shows no highlighting. A plain move or `Esc` clears it |
| `Enter` | Split the line and carry the current indentation to the new line |
| `Tab`, `Shift+Tab` | Insert two spaces or indent/outdent selected lines by two. `Shift+Tab` alone outdents the current line |
| `Backspace`, `Delete` | Erase the character left or right of the cursor, or replace the active selection |
| `Ctrl+C`, `Ctrl+X`, `Ctrl+V` | Copy, cut and paste plain text through `CLIP.TXT` on SYSTEM |

## Confirmations and prompts

Every confirmation prompt drains queued input before reading your answer. Release `Enter` and press it again to confirm on the matrix keyboard.

| Prompt | Keys and effect |
| --- | --- |
| `Save? Enter/N/Esc` | Shown by `Ctrl+N`, `Ctrl+O`, `F10` or `Ctrl+Q` on a modified buffer. `Enter` saves first, `N` discards changes and `Esc` returns to editing |
| `Replace NAME.EXT` | Shown by Save As when the target file exists. `Enter` replaces it, `N` or `Esc` cancels and keeps the draft and original name |
| `Build:` / `Run:` | Shown by `F9` or `F5` when the current buffer is not the valid root. First printable key replaces the offered name, `Backspace` edits it, `Enter` accepts and `Esc` cancels |

## Status messages

| Message | Meaning |
| --- | --- |
| `Saved` | File written, verified and renamed cleanly |
| `Built` | `F9` assembled the root cleanly with `TAS` |
| `Full` | No room for more typed text or all 400 pieces are in use. Save with `Ctrl+S` to reclaim space |
| `Found` | Search located a match |
| `Wrapped` | Search wrapped past the start or end of the file to locate a match |
| `Not found` | No match found for Find, or cursor is not on a match for Replace |
| `No search` | `Ctrl+R` pressed before any search query was set with `Ctrl+F` |
| `Replaced` | Current match replaced cleanly |
| `No name` | Prompt received an invalid or reserved filename |
| `No session` | `TED.SES` or `TED.ERR` could not be written |
| `No source` | Build or Run target does not have an `.ASM` extension |
| `Chain refused` | Tecos function 47 returned instead of chaining to `TAS` or `TED` |

## Limits

| Limit | Value |
| --- | --- |
| Maximum file size | 65,535 bytes |
| Piece-table entries | 400 pieces |
| Backing file cache | Four 512-byte page slots read in place from the card |
| Clipboard file | `CLIP.TXT` on SYSTEM, plain text terminated by `^Z` |
| Session files | `TED.SES` (remembered root and cursor place) and `TED.ERR` (temporary diagnostic from TAS) |

## Startup and save error codes

Startup errors return to the prompt as `EDIT error NN`:

| Code | Meaning |
| --- | --- |
| `01` | Invalid command-line filename or reserved extension (`.BAK` or `.$$$`) |
| `03` | Unsupported control byte found in the file, reported with `L<line> C<col>` |
| `04` | File exceeds the 65,535-byte limit |
| `05` | Storage error while reading or reopening the file |
| `06` | Too little program memory to start TED |

A failed save keeps your draft in RAM. TED attempts to restore the original file. If rollback fails, check `NAME.BAK`. The two digits in `Save failed NN` are hexadecimal.

| Code | Meaning |
| --- | --- |
| `10` | Target conflict during save preparation |
| `11` | Could not create the temporary `NAME.$$$` file |
| `12` | Disk write failed while writing `NAME.$$$` |
| `13` | Could not close `NAME.$$$` |
| `14` | Could not rename `NAME.$$$` into place |
| `15` | Rollback failed after an interrupted rename |
| `16` | Target file is marked read-only |
| `17` | Could not reopen the completed `NAME.$$$` file for reading |
