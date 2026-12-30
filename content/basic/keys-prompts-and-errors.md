---
title: Keys, prompts and errors
parent: BASIC
nav_order: 3
folio: false
nav_group: Reference
---

# Keys, prompts and errors {#_3-keys-prompts-and-errors}

Look up statements and functions in the [BASIC language reference](basic-language-reference.md) and messages from the compiler and compiled programs in [BASC messages](../basc/commands-and-error-messages.md).

Press `Space` at `[Edit]` to return to the line named in an error report. For an unnumbered line, `ROW 3` means the third row of the file, counting blank rows and comments. For a message on the editor’s top row, look under **Messages during editing and running**.

## Starting BASIC

| Command | Result |
| --- | --- |
| `basic` | Open a new `Untitled` listing |
| `basic /c` | Type a [classic listing](basic-language-reference.md#classic-listings) |
| `basic b:game /c` | Import a classic copy of `B:GAME.BAS` as `Untitled /C` |
| `basic tri` | Open `TRI.BAS` on the current drive (`.BAS` is added when omitted) |
| `basic b:test` | Open `TEST.BAS` on drive `B:` |

At the Tecos prompt, `basic` appends `.BAS` when no file type is given. Inside BASIC's `File:` and `Open:` prompts, type the full name with its type, such as `tri.bas` or `b:test.bas`.

## Editor keys

| Keys | Action |
| --- | --- |
| `Fn+1` | List every editing key (`Up` and `Down` scroll, `Esc` returns to the listing) |
| `Fn+5` | Run the current listing. See [Memory and saving on Fn+5](#memory-and-saving-on-f5) for large programs. |
| `Fn+9` | Save any unsaved edits (leaving an unchanged file untouched) and compile it to `.COM` with `BASC` |
| `Fn+0` or `Ctrl+Q` | Quit to the Tecos prompt |
| `Ctrl+S` | Save the current file. For `Untitled`, type a name at `File:` |
| `Ctrl+Shift+S` | Save As under a new name or drive |
| `Ctrl+O` | Open another file by full name |
| `Ctrl+F` | Find text |
| `Ctrl+R` | Find and replace text, asking before each match |
| Arrows | Move by character or line |
| `Ctrl+Left`, `Ctrl+Right` | Jump to the start or end of the line |
| `Ctrl+Up`, `Ctrl+Down` | Move one screen of source |
| `Shift` with arrows or `Ctrl`+arrows | Select whole lines. The four-line LCD shows no highlight. Press `Esc` to clear the selection |
| `Ctrl+A` | Select all lines |
| `Ctrl+C` | In the editor, copy selected lines or the current line to `C:CLIP.TXT`. During a run, break out of a loop, `WAIT` or `INPUT` |
| `Ctrl+X` | Cut selected lines or the current line to `C:CLIP.TXT` |
| `Ctrl+V` | Paste from `C:CLIP.TXT` above the current line |
| `Ctrl+P` | Import clipboard text using classic spelling and spacing |
| `Enter` | Split the line or open a new line |
| `Backspace` | Delete the preceding character, or remove selected lines |
| `Esc` | Clear the selection or cancel a prompt |

The matrix keyboard has no forward `Delete` key. Press `Right` then `Backspace` to remove the character under the cursor.

## Prompts and confirmations

| Prompt | Action |
| --- | --- |
| `File:` | Type a file name such as `tri.bas` or `b:test.bas` and press `Enter`. An empty line, `Esc` or `Ctrl+C` cancels |
| `Open:` | Type a file name with its type and press `Enter`. `Esc` cancels |
| `Save? Enter/N/Esc` | Shown on `Ctrl+O`, `Ctrl+Q` or `Fn+0` when `*` marks unsaved changes. `Enter` saves first, `N` discards changes and `Esc` returns to editing |
| `Replace? Enter/Esc` | Shown when Save As names an existing file. `Enter` replaces it and `Esc` cancels |

Every confirmation prompt discards queued keys before reading your answer. On the matrix keyboard, release `Enter` and press it again to confirm.

## Messages during editing and running

| Message | Meaning |
| --- | --- |
| `*` before the title | The listing in memory differs from the file on the card |
| `New NAME.BAS` | A new listing was opened in memory (no file is created on the card until you save) and the banner stays on the top row until the next key |
| `Saved NAME.BAS` | `Ctrl+S` wrote the listing to the card |
| `Build NAME.BAS` | `Fn+9` is invoking `BASC` to compile the saved `.BAS` file |
| `[Edit]` | The run has ended. Press a key (other than `Ctrl+C`) to return to the editor |
| `Break in <line>` | `Ctrl+C` interrupted the run at `<line>`. Returning places the cursor on that line |
| `?DIVISION BY ZERO ERROR IN <line>` | A division by zero occurred on `<line>`. Returning places the cursor on `<line>` |
| `?ILLEGAL QUANTITY ERROR IN <line>` | A function argument was out of range (such as `SQR` of a negative number) on `<line>` |
| `?SYNTAX ERROR IN <line>` | A statement on `<line>` could not be parsed while running |
| `Missing label` | Check the spelling and the colon on the label definition. For a numbered jump, check that the line exists. In `10 GOTO 90`, check the destination or add line 90. |
| `?TYPE MISMATCH` | A number and a string have been mixed. Use `A=7` for a number or `A$="7"` for text. |
| `?OUT OF DATA` | A `READ` ran past the last item. Add more `DATA` or use `RESTORE` to read it again. |
| `?NEXT WITHOUT FOR` | Check the loop variable and make sure the program reaches `FOR` before `NEXT`. |
| `?BAD SUBSCRIPT` | Check how many subscripts the array needs and whether each one is in range. For `DIM A(5)`, use one subscript from 0 to 5. |
| `?RETURN WITHOUT GOSUB` | Check how you reached the subroutine. Call it with `GOSUB` and put `END` before it so the main program stops there. |
| `?OVERFLOW` | A calculation exceeded the numeric range. Check the input and reduce the size of intermediate results. |
| `?STRING TOO LONG` | Shorten the result to 255 characters or split it between strings. |
| `?UNDEF'D FUNCTION` | Check the name and make sure the program reaches the matching `DEF FN` or `DEF CALL` before the call. |
| `?REDIM'D ARRAY` | The array already exists. Put `DIM` before the first use and outside any loop. |
| `??` | `INPUT` still needs a value. For `INPUT A,B`, if you entered just `3`, enter the value for `B` now. |
| `?EXTRA IGNORED` | You gave `INPUT` more values than it asked for. For `INPUT A,B`, enter two values separated by a comma. |
| `Unfinished line` | BASIC could not convert the line to its internal form. Check for an incomplete statement such as `RESUME` without a destination |
| `No match` | Find or Replace found no occurrence of the search text |
| `Duplicate line` | `Fn+5` checks for a number used on any earlier row or a second definition of a label. `Fn+9` compares each number with the previous numbered row, skipping unnumbered rows. With `10`, `20`, `10`, you get `Duplicate line` on `Fn+5` and `Line numbers must ascend` on `Fn+9`. A repeated label gives `?DUPLICATE LABEL` on Build. |
| `Name too long` | Shorten the name to 16 characters or fewer wherever it occurs. |
| `Line numbers must ascend` | On Build, a number is lower than the previous numbered line. Skip unnumbered rows when comparing them. [Move the line into place](basic-language-reference.md#lines-names-and-values) |
| `Line too long` | A typed, replaced or pasted line exceeded the 255-character limit |
| `?FILE I/O NAME.BAS` | A disk open, read or write failed (naming the file when it cannot be opened). The listing in memory stays open |
| `Clipboard error` | The shared clipboard on `SYSTEM` could not be read or written |
| `Out of memory` | The program, names, variables, arrays or strings exceeded available RAM |

For the numbers returned by `ERR`, see [Run errors](basic-language-reference.md#run-errors).

## Memory and saving on Fn+5 {#memory-and-saving-on-f5}

The space available depends on the display and the services in memory. Opening a large listing can discard the interpreter to make room. If the editor can stay in memory during the run, `Fn+5` runs your changes without saving them, even when BASIC has to reload the interpreter.

If the editor cannot stay in memory during the run, `Fn+5` saves your changes first. For an untitled program, BASIC asks for a file name. If the save fails, the program won’t run. Keep the card in place so BASIC can bring back the editor.

To keep the original, press `Ctrl+Shift+S` for Save As and give the copy a new name before experimenting. Save your changes with `Ctrl+S` before running a large program.
