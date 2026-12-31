---
title: Quick reference
parent: Using Tecos
nav_order: 11
folio: 11
---

# 11. Quick reference

At `A:WORK>` a name such as `notes.txt` refers to a file on WORK. The name `b:notes.txt` refers to a file on whichever volume is on B. Check with `cd b:` before copying or replacing a file.

## Commands

| Task | Example |
| --- | --- |
| Browse help or look up a command | `help` or `help cd` |
| List volumes and drive assignments | `cd` |
| Check the space on a volume | `vol work` |
| Put ASM on B, then put STORE back | `cd b:asm` then `cd b:store` |
| Switch to drive B | `b:` |
| List files and their sizes | `dir` |
| List files with the extension `.TXT` | `dir *.txt` |
| Read a file on B | `view b:notes.txt` |
| Create or edit a file | `ted notes.txt` |
| Make a copy on B | `copy notes.txt b:` |
| Rename a file | `move notes.txt old.txt` |
| Delete one file after checking the name | `del old.txt` |
| Open the command menu for a file | `menu b:notes.txt` |
| Open two drives in Commander | `cmdr a: b:` |
| Run a script on the current drive | `start` or `start.cmd` |
| Check the display in use | `con` |

## Keys

Hold `Fn` and press the digit shown. For example, `Fn+0` closes Commander.

| Where | Keys | Action |
| --- | --- | --- |
| Shell | `Up`, `Down` | Recall a command |
| `dir` list | `Up`, `Down` | Select a file |
| `dir` list | `Enter` on the heading | Open the volume list |
| `dir` list | `Enter` on a file | Edit the command to open the file |
| `dir` list | `Ctrl+Enter` | Run the command immediately |
| `dir` list command line | `Esc` | Discard the command and return to the selected row |
| `dir` list | `Shift+Enter` | Type a command in front of the filename |
| `dir` list | `Tab` | Cycle through the mounted drives |
| `dir` list | `Space` | Mark or unmark a file and move down |
| `dir` list | `Fn+1` | Prepare `HELP DIR` |
| `dir` list | `Fn+5` | Copy the selected file or marked files to another volume |
| `dir` list | `Fn+6` | Move the selected file or marked files to another volume |
| `dir` list | `Fn+7` | Choose a volume |
| `dir` list | `Fn+8` | Prepare a delete command for the selected file |
| `dir` list | `Fn+9` | Open the command menu |
| `dir` list | `Fn+0` | Close the directory |
| `cd` list | `Up`, `Down`, `Enter` | Select and mount a volume |
| `dir`, `cd`, `vol` or `view` | `Esc` | Return to the prompt |
| TED | `Ctrl+S`, `Ctrl+Q` | Save, quit |
| Commander | `Tab` | Change panels |
| Commander | `Fn+3`, `Fn+4` | View, edit |
| Commander | `Fn+5`, `Fn+6` | Copy, move |
| Commander | `Fn+7`, `Fn+8` | Choose a volume, delete files |
| Commander | `Fn+9`, `Fn+0` | Open the menu, quit |

## Messages and repairs

If `dir` reports `0 files, 0 B`, check the volume name in the prompt. To find an example program, put BASIC on B with `cd b:basic` and type `dir b:*.bas`. If Tecos says `BASIC is on A:`, use `dir a:*.bas` instead.

`No matches` means that `copy`, `move` or `del` found no filename matching the pattern on the specified drive. Check the name with `dir`. At a replacement or deletion prompt, press `Esc` to cancel and check both drives before trying again.

`NOTES.TXT not found` followed by `Line 1 failed` means the shell stopped at the first command in the script. Check the name with `dir` and read the script with `view start.cmd`.

See the [shell reference](../shell/shell-reference.md) for patterns, scripts and error messages, or the [Commander reference](../commander/commander-reference.md) for file operations and shortcuts.
