---
title: Shell reference
parent: Shell
nav_order: 16
folio: 16
---

# 16. Shell reference

Square brackets mark optional parts of a command and are not typed. For `DIR [pattern]`, `dir` lists the whole directory and `dir *.asm` lists assembly files.

## Files

| Command | Result |
| --- | --- |
| `DIR [pattern]` | List files with sizes, the total and the free space |
| `VIEW file` | Read a text file. `TYPE file` does the same thing. |
| `COPY file destination` | Copy one file to a drive or to a new name |
| `COPY pattern drive` | Copy every matching file, keeping the filenames |
| `MOVE file destination` | Rename a file, or move it to another drive |
| `MOVE pattern drive` | Move every matching file, keeping the filenames |
| `DEL pattern` | Delete one or more files after a question |

A name can begin with a drive, as in `B:SAMPLE.ASM`. Without one, the command uses the current drive. A name has up to eight characters and a type of up to three. In a pattern `*` stands for the rest of the name or type and `?` for one character.

For example, `dir *4.*` gives the same listing as `dir *.*`. The first `*` takes up the rest of the name, so the `4` has no effect. Check the count before confirming a deletion. A pattern can also match [files hidden from the directory listing](../tec-os/appendix-j-command-reference.md#copy).

Sizes are in bytes, rounded up to a multiple of 128. See [Appendix J](../tec-os/appendix-j-command-reference.md) for technical details.

## Drives and volumes

| Command | Result |
| --- | --- |
| `B:` | Make `B:` the current drive |
| `CD` | List every volume with its drive and size |
| `CD B:` | Show the volume on `B:` and its size |
| `CD name` | Put a volume on the current drive |
| `CD B:name` | Put a volume on `B:` |

Volumes are 2 MB or 8 MB. `A:` and `B:` take either size. `C:` holds `SYSTEM`. A volume is on one drive at a time.

## Displays and services

| Command | Result |
| --- | --- |
| `CON` | Name the display in use |
| `CON LCD`, `CON GLCD` | Use the character LCD or the graphics LCD |
| `CON VDP 80`, `CON VDP 40`, `CON VDP 32` | Use the VDP at that width |
| `CON TTY` | Use the serial terminal for screen and keyboard |
| `SERVICES` | List the services in memory, newest first, with their size in 256-byte pages |
| `UNLOAD` | Remove the newest service |
| `CLS` | Clear the screen |
| `WELCOME` | Display the startup message |

## Lines and scripts

| Form | Result |
| --- | --- |
| `one !two` | At the prompt, run `two` even if `one` failed. In a script, failure stops the script |
| `one &two` | Run `two` only if `one` succeeded. The space before `&` is required |
| `ECHO text` | Print the text |
| `PAUSE [text]` | Print the text, or `[Press a key]`, and wait for a key |
| `; text` | A comment, at the start of a script line |
| `name` or `name.CMD` | Run a script from the current drive |
| `EXIT` | Leave the shell for the ROM prompt |
| `C:SHELL.COM` | Start the shell from the ROM prompt |

A line can hold 127 characters. A script stops at the first failed command, even before a `!` on the same line. `Ctrl+C` at a `PAUSE` ends it too.

## The search order

For a command without a drive or a type, Tecos tries these in turn:

1. The shell's own commands
2. A `.COM` program on the current drive, then on `C:`
3. A `.SVC` service on the current drive, then on `C:`
4. A `.MN3` program for MON 3 on the current drive, then on `C:`
5. A `.CMD` script on the current drive

A drive letter limits the search to that drive. A type limits it to that kind of file.

## Keys

| Where | Keys | Action |
| --- | --- | --- |
| The prompt | `Up`, `Down` | Earlier and later commands |
| The prompt | `Left`, `Right`, `Backspace` | Correct the line |
| `DIR` | `Up`, `Down` | Select a file |
| `DIR` | `Enter` on the heading | Open the volume list |
| `DIR` | `Enter` on a file | Edit the command to open the file (associations in `C:TECOS.EXT`) |
| `DIR` | `Ctrl+Enter` | Run the command immediately |
| `DIR` command line | `Esc` | Discard the command and return to the selected row |
| `DIR` | `Shift+Enter` | Type a command in front of the drive and filename |
| `DIR` | `Tab` | Cycle through the mounted drives |
| `DIR` | `Space` | Mark or unmark a file and move down |
| `DIR` | `Fn+1` | Prepare `HELP DIR` |
| `DIR` | `Fn+5` | Copy the selected file or marked files to another volume |
| `DIR` | `Fn+6` | Move the selected file or marked files to another volume |
| `DIR` | `Fn+7` | Choose a volume |
| `DIR` | `Fn+8` | Prepare a delete command for the selected file |
| `DIR` | `Fn+9` | Open the command menu |
| `DIR` | `Fn+0` | Close the directory |
| `CD` | `Up`, `Down`, `Enter` | Select a volume and mount it on the current drive |
| `VIEW` | `Up`, `Down` | Scroll the text |
| `VIEW` | `Enter` at `[Enter for more]` | Show the next part of a long file |
| `DIR`, `CD`, `VIEW` | `Ctrl+Up`, `Ctrl+Down` | Move one screen |
| `DIR`, `CD`, `VIEW` | `Esc` | Return to the prompt |
| `DEL` | `Enter`, `Esc` | Delete, or cancel |
| `COPY` and `MOVE` | `Enter`, `N` | Replace this file, or keep it |
| `COPY` and `MOVE` | `A`, `Esc` | Replace all from here, or stop |

The keys for `DIR`, `CD` and `VIEW` apply on the LCD, graphics LCD and video display. On a serial terminal, in scripts and in command chains these commands print plain text without stopping.

To confirm a deletion or replacement on the matrix keyboard, release `Enter` and press it again.

On a serial terminal, wait for each `>` before answering:

| At the serial question | Keys | Action |
| --- | --- | --- |
| `DEL`, `COPY` and `MOVE` | `Y`, then `Enter` at the second `>` | Delete or replace |
| `DEL`, `COPY` and `MOVE` | `Esc` | Cancel |
| `COPY` and `MOVE` | `N` | Keep this file |
| `COPY` and `MOVE` with several files | `A` | Replace all from here |

## Messages

| Message | Meaning |
| --- | --- |
| `NOSUCH not found` | No command, program or script has that name. After `CD`, no volume has it |
| `CD [d:][volume]` | Check the drive and volume syntax |
| `Line N failed` | The script stopped on line N. Count from 1, including comment lines |
| `Script already open` | One script tried to run another |
| `CON display [width]` | Check the display name and width |
| `GLCD unavailable` or `VDP unavailable` | The requested display is unavailable. The current display stays in use |
| `Script drive in use` | A script tried to change the volume it is running from |
| `ASM is on A:` | The volume is on another drive |
| `C: SYSTEM is fixed` | `C:` can't take another volume |
| `SAMPLE.ASM not found` | `view sample.asm` couldn't find the file on the current drive |
| `B:SAMPLE.ASM` followed by `Not found` | `VIEW` could not open the named file on drive B |
| `No matches` | `COPY`, `MOVE` or `DEL` found nothing |
| `COPY source dest` | The command needs a file and a destination. With a pattern the destination must be a drive |
| `MOVE source dest` | As for `COPY` |
| `DEL pattern` | The command needs a file name or a pattern |
| `Same file` | The source and the destination are the same file |
| `Disk full` | The volume has no room. The original is kept |
| `Directory full` | The volume can't hold any more file names. The original is kept |
| `Read-only` | The file is protected and can't be moved, replaced or deleted |
| `Script is running` | The file is the script in progress |
| `Both files remain` | A move made its copy but couldn't delete the original |
| `Cancelled` | `Esc` was pressed |
| `DIR?` | The shell isn't running and the ROM prompt is in use. Type `c:shell.com` to [restart the shell](commands-scripts-and-recovery.md#the-prompt-without-the-shell) |
| `Cannot run SHELL.COM` | The ROM could not start the shell and tries Commander |
| `Repair SYSTEM from B` | Neither the shell nor Commander could start. See [recovery](../tec-os/appendix-j-command-reference.md#recovery-from-a-missing-shell) |
