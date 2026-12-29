---
title: Quick reference
parent: Using Tecos
nav_order: 6
nav_group: Reference
---

# 6. Quick reference

At `A:WORK>` a name such as `notes.txt` refers to a file on WORK. The name `b:notes.txt` refers to a file on whichever volume is on B. Check with `cd b:` before copying or replacing a file.

## Commands

| Task | Example |
| --- | --- |
| Browse help or look up a command | `help` or `help cd` |
| List volumes and drive assignments | `cd` |
| Check the space on a volume | `vol work` |
| Put ASM on B, then put STORE back | `cd b:asm` then `cd b:store` |
| Switch to drive B | `b:` |
| List files, names only or text files | `dir`, `dir /w` or `dir *.txt` |
| Read a file on B | `type b:notes.txt` |
| Create or edit a file | `ted notes.txt` |
| Make a copy on B | `copy notes.txt b:` |
| Rename a file | `move notes.txt old.txt` |
| Delete one file after checking the name | `del old.txt` |
| Open two drives in Commander | `cmdr a: b:` |
| Run a script on the current drive | `start` or `start.cmd` |
| Check the display in use | `con` |

## Keys

On the matrix keyboard, hold `Fn` and press a digit. Use `0` for `F10`.

| Where | Keys | Action |
| --- | --- | --- |
| Shell | `Up`, `Down` | Recall a command |
| Paused listing | `Space`, `Esc` | Continue or stop |
| TED | `Ctrl+S`, `Ctrl+Q` | Save, quit |
| Commander | `Tab` | Change panels |
| Commander | `F3`, `F4` | View, edit |
| Commander | `F5`, `F6` | Copy, move |
| Commander | `F7`, `F8` | Choose a volume, delete files |
| Commander | `F9`, `F10` | Open the menu, quit |
| BASIC | `F5` | Run the program |
| BASIC | `Ctrl+Q` or `F10` | Quit |

## Messages and repairs

If `dir` reports `0 files, 0 B`, check the volume name in the prompt. To find an example program, put BASIC on B with `cd b:basic` and type `dir b:*.bas`. If Tecos says `BASIC is on A:`, use `dir a:*.bas` instead.

If you see `No matches`, check the name with `dir` on the drive you meant to use. At a replacement or deletion prompt, press `Esc` to cancel and check both drives before trying again.

If you see `NOTES.TXT not found` followed by `Line 1 failed`, the shell stopped at the first command in your script. Check the name with `dir` and read the script with `type start.cmd`.

See the [shell reference](../shell/05-reference.md) for patterns, scripts and error messages, or the [Commander reference](../commander/04-reference.md) for file operations and shortcuts.
