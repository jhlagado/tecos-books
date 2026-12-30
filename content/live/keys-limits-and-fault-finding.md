---
title: Keys, limits and fault finding
parent: LIVE
nav_order: 7
nav_group: Reference
---

# 7. Keys, limits and fault finding

At the Tecos prompt, type `live greet` to open the project from
[Chapter 1](a-greeting-for-mark.md). Give the name without an extension.
The Debugger opens at `0100h`. Press `E` to edit the selected line.

Press `Fn+1` while a question or error is on the screen to read the
help for it. Left and Right turn the pages. Esc closes help.
Hold `Fn` and press the digit shown. For example, `Fn+0` quits LIVE.

## Confirmation keys

At `Enter drops edits`, press `N` to keep your work. At `Save? Enter/N/Esc`, the same key discards your changes. Press Esc there to return to the project.

| Prompt | What the keys do |
| --- | --- |
| `Enter drops edits` | Press `N` to keep editing. Enter reloads the saved files and loses everything since the last save. |
| `N Retry Enter drops` | Press `N` to retry the disk operation. Enter abandons the edits. |
| `Save? Enter/N/Esc` | Enter saves and quits. `N` quits without saving your edits. Esc lets you carry on. |
| `Quit LIVE? Enter` | Enter quits a clean project. Esc cancels. |
| `Enter reloads disk` | Enter restores the saved program, names and breakpoints and returns to `0100h`. You lose unsaved changes. Esc keeps your changes and the current run. |
| `End run? Enter/Esc` | Enter ends the stopped run so LIVE can accept the change. Esc cancels the change. |
| `Enter restarts RAM` | Enter starts again at the beginning of the program in memory, including your edits. |

## Project files and recovery

Keep `GREET.COM` and `GREET.TBG` together. The COM file runs at the
Tecos prompt. The TBG file holds the information LIVE needs to show
the listing, including names and any saved breakpoints.

If neither file exists, Enter at `Create project?` creates a program
containing a single `RET`. If you expected to open an existing
project, cancel and check the drive and spelling first. With only a
COM file, LIVE shows the bytes as data, apart from the instruction
at the program counter.

Use a distinct project name on each volume. LIVE uses that name for
working files with extensions such as `X01` and `$$$`. **After an
interrupted save, open the same project on the same volume again**
so LIVE can complete or undo the pending save. Leave the working
files in place. Avoid wildcard copies or deletions during recovery.

Press `Ctrl+S` and wait for `Project saved` before copying the pair.
To make a copy on another volume, copy the two files by their full
names. A saved breakpoint marks a place to stop on a later run.
You can try one in [Chapter 4](breakpoints-and-the-loop-counter.md).

### Assembly source

If you start from GREET.ASM, `tas greet /c` builds the pair with
comments for LIVE. Back up any existing GREET.COM and GREET.TBG
before assembling over them. Keep your original source files. LIVE reads version 4 of
the TBG format.

To write assembly source from the saved pair, quit LIVE and type
`livex greet`. LIVEX leaves an existing GREET.ASM alone. The listing
includes assembled code from included files and omits inactive
branches. It can reproduce only the comments and blank lines recorded
in the project.

## Editor keys

| Key | Action |
| --- | --- |
| Enter on a line | Edit the line |
| `Ctrl+Enter` | Insert a line above the selection |
| Enter while typing | Accept the line and start another below |
| Up or Down while typing | Accept the line and move to the adjacent row |
| Left or Right | Move in a draft or pan a long listing line |
| `Ctrl+Left`, `Ctrl+Right` | Move to the start or end of a draft |
| Tab | Try the next completion |
| Backspace while typing | Restore the prefix after completion or erase a character |
| Backspace in the listing | Delete the selected line |
| `Shift+Up`, `Shift+Down` | Extend a selection by whole lines |
| `Ctrl+C`, `Ctrl+X`, `Ctrl+V` | Copy, cut or paste above the current line |
| `Ctrl+Up`, `Ctrl+Down` | Move four lines in the listing |
| `Fn+2` | Hide or show addresses |
| `Fn+3` | Switch between hexadecimal and decimal display |
| `Ctrl+S` | Save the pair and return to the Debugger |
| Esc | Cancel a draft or clear a selection first. From the listing, return to the Debugger. |

### Finding a name or address

Press `Ctrl+F`, type a name or hexadecimal address and press Enter.
A label can occupy its own row. Press Down to see the instruction
or data at that address. At `0100h` you may need to move down from
a blank row to the first instruction.

If a name you’ve just defined is missing from the suggestions,
type the whole name and press Enter. In an empty Editor Find field,
Down and Up visit the next and previous references. In Debugger
Code use `Ctrl+Down` and `Ctrl+Up`. `Wrapped` means the search
crossed the end or beginning of the listing.

## Numbers and data

In hexadecimal mode `10` means sixteen. Write `LD A,FF` without a
prefix or suffix. Give a name at least one character outside the
digits and letters A to F. For example, `FACE` is a number and
`FACE_` is a name.

Use `DB` for bytes and `DW` for words. `COUNT EQU 0003` gives a
value a name without reserving storage. [Chapter 6](giving-the-count-a-name.md)
shows how to change that value.

## Debugger views

Tab moves to the next view and `Shift+Tab` moves back.

| Key | View | What to look for |
| --- | --- | --- |
| `C` | Code | Instructions and data at the selected address |
| `R` | Registers | CPU registers and flags |
| `N` | Names | Definitions and their addresses or values |
| `K` | Stack | Words from the stack pointer onwards |
| `M` | Memory | Bytes at an address |
| `T` | Text | Characters in memory |

Enter follows a selection and Esc retraces a jump. In Registers or
Stack, `M` follows the selected word as an address. In Memory, `M`
follows the word at the cursor, low byte first.

## Changes in the Debugger

Memory and Text write directly to RAM. Press `C` and then `E` to
bring changed data into the listing. At `Keep RAM data?` press
Enter to keep the changed bytes. Save with `Ctrl+S`.

If you see `Code or refs changed`, LIVE can’t apply the changes to
the listing. `N` restores the last Editor version and ends the run.
You’ll lose the direct changes to RAM. See [Chapter 5](a-change-during-a-run.md)
for the difference between resuming and restarting.

## Running and stopping

| Debugger key | Action |
| --- | --- |
| `P` | Select the instruction at the program counter |
| `Fn+5` | Run to the selection. Press `P` first to run freely until a breakpoint or the end. |
| `Fn+6` | Run out of the current call |
| `Fn+7` | Step over a call |
| `Fn+8` | Step into a call within the program |
| Space in Code or Names | Set or remove a breakpoint at the selected instruction |
| `Ctrl+Fn+5` | Restart the program in memory after confirmation |
| `Ctrl+O` | Reload the saved files after confirmation |
| `Ctrl+S` | Save the project |
| `Fn+0` or `Ctrl+Q` | Quit LIVE |

Hold `Ctrl+Esc` to stop at the next BDOS call through `0005h`.
A call waiting for serial input must receive its byte before the
Debugger can read a key. Use a breakpoint for a loop that never
calls BDOS.

## Limits and recovery

| Resource | Upper limit |
| --- | ---: |
| Draft line | 80 characters |
| Project lines | 9,216 |
| Names | 1,344 |
| References per line | 15 |
| References per project | 8,191 |
| Breakpoints | 8 |
| COM opened alone as data | 16,384 bytes |

The space available for a program depends on where LIVE loads.
The name table is sized when the project opens, so it can fill
before you reach the maximum.

| Message | What to check |
| --- | --- |
| `COM/TBG mismatch` | Restore both files from the same save or rebuild from the original source. |
| `Error undefined name` | Press `N` at the discard prompt and repair the spelling as in [Chapter 2](the-editor.md). |
| `Error name redefined` | Look for a second definition, especially after pasting a labelled line. |
| `Error out of range` | Check the size of the value. For a long relative branch, consider `JP` in place of `JR`. |
| `Error too many refs` | Split a long list of values across shorter data lines. |
| `Error symbols full` | Check for unwanted names and duplicate spellings. |
| `Error no room` | Shorten the insert or reduce the program size. |
| `Error no program` | Enter a line before returning to the Debugger. |
| `Too long` | Split the draft into shorter lines. |
| `BP FULL (8)` | Remove a breakpoint before adding another. |
| `Save failed` or `Write failed` | Check the card and free space. Keep the project open while you try to save again. |
