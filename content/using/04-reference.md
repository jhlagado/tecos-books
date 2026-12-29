---
title: First-session reference
parent: Using Tecos
nav_order: 4
nav_group: Reference
---

# 4. First-session reference

Check the drive letter in the prompt before copying or deleting a file. At `A:WORK>`, `times.bas` means `A:TIMES.BAS`. Use `b:times.bas` for the backup on `B:STORE`.

## Commands

| Command | Result |
| --- | --- |
| `dir` | List the files on the current drive |
| `dir b:` | List the files on `B:` without moving there |
| `b:` | Move to drive `B:` |
| `cd` | List every volume on the card with its size and any drive assignment |
| `cd b:basic` | Put the volume `BASIC` on drive `B:` |
| `copy b:times.bas a:` | Copy a file from `B:` to `A:` |
| `type times.bas` | Show a text file |
| `del times.bas` | Check the drive and name, then press `Enter` to delete or `Esc` to cancel |
| `basic times` | Open `TIMES.BAS` in BASIC |
| `cmdr` | Start Commander |
| `help` | Open the help topics |
| `help cd` | Open the help topic for `cd` |

## Keys

On the matrix keyboard use `Fn+5` for `F5` and `Fn+0` for `F10`.

| Where | Keys | Action |
| --- | --- | --- |
| A paused listing | `Space` | Show the next screen |
| A paused listing | `Esc` | Stop the listing |
| The prompt | `Up`, `Down` | Bring back an earlier command |
| BASIC | `F5` | Run the program |
| BASIC | `Ctrl+F` | Find text |
| BASIC | `Ctrl+Left`, `Ctrl+Right` | Start and end of the line |
| BASIC | `Ctrl+S` | Save |
| BASIC | `Ctrl+Q` or `F10` | Quit |
| BASIC save question | `Esc` | Return to the listing with the edits still in memory |
| BASIC save question | `N` | Quit and discard unsaved edits |
| Commander | `Tab` | Change to the other drive |
| Commander | `F10` | Leave Commander |
| Help | `Esc` or `F10` | Leave Help |

## Messages and repairs

| Screen | Cause | Action |
| --- | --- | --- |
| A blinking block in the corner | A listing is waiting | Press `Space`, or `Esc` to stop |
| `TIMS not found` | Tecos found no command or program called `TIMS` | Check the spelling. The first letter may have gone to a paused listing |
| `BASC not found` after `cd basc` | The card has no volume of that name | Use `cd` to see the names |
| `BASIC is on A:` | The volume you asked for is on another drive | Use it there, or put another volume on `A:` first |
| `No matches` | `copy` or `del` found no such file | Use `dir` and check the drive in the prompt |
| `0 files, 0 B` | The volume is empty | Check that the right volume is on the drive |
| `?SYNTAX ERROR IN 10` in BASIC | The interpreter could not read the statement on line 10 | Press a key at `[Edit]` and correct line 10 |
