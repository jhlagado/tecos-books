---
title: Keys, limits and fault finding
parent: LIVE
nav_order: 7
nav_group: Reference
---

# 7. Keys, limits and fault finding

At the Tecos prompt, `live greet.env` opens your project. On a fresh card `live hello.env` opens the supplied example. The LCD shows `Edit` for the Editor and `Debug` for the Debugger. On the matrix keyboard use `Fn` with the digit for each function key, including `Fn+0` for `F10`.

## Moving between the two screens

| Key | Editor | Debugger |
| --- | --- | --- |
| `F1` | Show keys while browsing | Help for the current view. Turn pages with `Left` and `Right`, close with `Esc` |
| `F2` | Accept the draft, check, save and inspect the selection | Open the selected location in the Editor |
| `F5` | Check, save and start at `0100h` | Run, or run to the selected instruction in Code |
| `F6` | Return to an eligible stop without saving | Step out of a routine |
| Quit | `Ctrl+Q` saves and quits | `Q` then `Y` quits |

Close Find before switching. Use `F2` from the Editor to inspect the selected line. Instructions open in Code and data opens in Source. Use `F6` to go straight back to the stopped instruction when `F6 resume` appears. In either case the Debugger waits for you to step or run.

From Memory or Text, `F2` selects the line containing the chosen byte. From Registers or Stack it uses the selected value as an address. Outside the project, LIVE tries the stopped program counter and then the last editing position.

## Editor keys

| Key | Action |
| --- | --- |
| `Up`, `Down` | Accept a draft and move, or browse one line at a time |
| `Left`, `Right` | Move within a draft or pan a long listing line |
| `F4` | Show or hide addresses while browsing |
| `Enter` | Edit the selected line. In a draft, accept it and start the next. On an empty new line, finish entry |
| `Ctrl+Enter` | Insert above the selected line |
| `Tab`, `Right` | Cycle completions at the end of a word. `Backspace` restores your prefix |
| `Esc` | Cancel a draft or search, dismiss a message or clear a mark. On a clear listing, offer to save and switch |
| `Ctrl+F` | Find a name or hexadecimal address. Press `Enter` to search |
| `Ctrl+N`, `Ctrl+P` | Next or previous definition or use of the name |
| `Shift+Up`, `Shift+Down` | Mark a range of lines |
| `Ctrl+C`, `Ctrl+X`, `Ctrl+V` | Copy, cut or paste above the current line |
| `Ctrl+Y` | Delete the current line |
| `Backspace` | Delete a marked range while browsing or erase a character while editing |
| `Ctrl+D` | Switch data entry and display between hexadecimal and decimal |
| `Ctrl+S` | Accept any draft and save the project. Check the error count |
| `F9` | Export the assembled program as a `.COM` file |

## Numbers and data

By default `10` means sixteen. Use `DB` for bytes and `DW` for words. `COUNT EQU 0003` gives a name to a value without reserving storage. Decimal mode affects `DB`, `DW` and `EQU`. Instruction addresses stay hexadecimal. Indexed displacements such as `(IX+10)` and bit numbers are decimal.

Write one non-empty quoted string per `DB` line. Enter a double quote as `DB 22` on a separate line in hexadecimal mode. An unlabelled `DB` line can hold 75 printable characters between the quotes. A label on the same line reduces that allowance.

## Debugger views

| Key | View | Selection and movement |
| --- | --- | --- |
| `C` | Code | `Up` and `Down` move between instructions. `Enter` follows a branch or call. `P` selects the program counter |
| `V` | Source | Browse the project. `Enter` opens Code for an instruction or Memory for data |
| `R` | Registers | Select a pair with the arrows. Move down for the alternate registers |
| `L` | Labels | Select by address order or press `F`, type a prefix and press `Enter`. Press `Enter` again to follow |
| `S` | Stack | Select a word with `Up` or `Down`. The top word is at `SP` |
| `M` | Memory | Four bytes per row. Move one byte sideways, one row vertically or 16 bytes with `Ctrl+Up` or `Ctrl+Down` |
| `T` | Text | Eight characters per row. The same vertical moves cover eight or 32 bytes |

`Tab` and `Shift+Tab` cycle through views. In Memory or Text, `G` takes a hexadecimal address. Press `Enter` to go there or `Esc` to cancel. Press `O` to open Code at the selected byte. Use `Esc` to retrace a jump.

`A` opens Memory at the chosen address. In Memory itself, `A` follows a pointer. For example, on the bytes `34 12` you’ll go to `1234h`. In Memory, `B`, `D`, `H`, `X` and `Y` go to the addresses in `BC`, `DE`, `HL`, `IX` and `IY`. The window stays there as you step. Press the key again to follow a changed register.

## Changes in the Debugger

In Registers or Stack, select a word and press `Enter`. Type the new hexadecimal value and press `Enter` to accept it or `Esc` to cancel. Changing `PC`, `SP` or a return address can prevent a return to LIVE.

In Memory, press `Enter` and type hexadecimal pairs. The second digit writes the byte immediately and advances the cursor. `Esc` drops an unfinished digit and leaves completed writes in RAM. In Text, `Enter` starts character entry and `Esc` ends it. To keep a change to an instruction in your project, edit it in the Editor.

## Running and stopping

| Key | Action in the Debugger |
| --- | --- |
| `F5` | Run until a stop or exit. In Code press `P` first to clear a one-off destination |
| `F6` | Trace over calls until the stack pointer rises above its starting value. Press a key to interrupt tracing |
| `F7` | Step over a call, stopping after it returns |
| `F8` | Step at the program counter, entering a local call |
| `F10`, `Y` | Restart the program in RAM with fresh registers and stack |
| `Space` | Toggle a breakpoint in Code, on an instruction in Source or at a label in Labels |
| `Ctrl+Esc` | Hold while running to break at the next BDOS call |
| `Shift+Q`, `Y` | Quit without saving pending breakpoint changes |

The Debugger saves changed breakpoints in the project’s `.LBP` file on a return to the Editor or an ordinary confirmed quit. A change of layout can invalidate them. Check the locations after editing, even if the program still occupies the same number of bytes.

## Limits and recovery

The program occupies at most 24,064 bytes, from `0100h` through `5EFFh`. Leave the next page free for the stack and the BDOS jump. A project can hold 8,192 lines and 8,191 references, with up to 15 references on a line. The largest symbol table has 1,024 slots. LIVE fills at most seven eighths of them, so it can hold 896 names. A draft holds up to 80 characters.

| Symptom | Action |
| --- | --- |
| `Error out of range` | Check that the value fits its destination and that a relative branch is within reach |
| `Error undefined name` | Check the spelling against the definition. Find the name to locate its first use |
| `Error not found` | Check the name in Find. Up to four hex digits select an address |
| `Error name redefined` | Look for a second definition, especially after pasting a labelled line |
| `Error too many refs` | Split a long list of values over shorter data lines |
| `Error symbols full` | The project has reached its name limit. Reuse an existing name where it refers to the same value |
| `Error file I/O` | Stop making changes and check the card and free space. Keep a copy before attempting repairs |
| `Error syntax` | Check commas, brackets and quotes. Separate text from numeric data |
| `No stop` | Start afresh with `F5` in the Editor. A completed run has no instruction to resume |
| `BP FULL (8)` | Remove a breakpoint with `Space` before setting another |
| No labels in Code | Check that you opened the right project. Keep the files together and restore a known good card if any are damaged |
| `LIVE failed` | Check the drive and project name. Preserve the card before trying a fresh starter |

A stop lasts only within the current session. Save the project before leaving. A saved project gives you the program and its names. To reproduce a stop on the next visit, set a breakpoint and run to it again.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
