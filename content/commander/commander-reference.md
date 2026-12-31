---
title: Commander reference
parent: Commander
nav_order: 23
folio: 23
---

# 23. Commander reference

For a failed copy or move, note the message and any file names before pressing a key. The [Recovery](#recovery) tables explain the messages and the state of the files.

## Starting Commander

| Command | Result |
| --- | --- |
| `cmdr` | Open the current drive on the left and another drive on the right |
| `cmdr b: c:` | Open `B:` on the left and `C:` on the right |
| `cmdr b: a:note.txt` | Make the right panel active with `NOTE.TXT` current |

If either named drive has no volume, Commander uses the same settings as `cmdr` without arguments.

## Panel keys

Commander lists files alphabetically. Run `SAMP2.COM` with `Enter` or by typing `samp2` and pressing `Enter`. Both ways leave the output on screen. At `[Press a key]`, press `Space` to return to the panel.

| Keys | Action |
| --- | --- |
| `Up`, `Down` | Move one file |
| `Ctrl+Up`, `Ctrl+Down` | Move a page: 4 files on the LCD, 6 on the GLCD, 21 on the VDP |
| `Ctrl+Left`, `Ctrl+Right` | First and last file |
| `Tab` | Change to the other panel |
| `Left`, `Right` | Select that panel and show its volume |
| `Space` | Mark or unmark a file and move down |
| `Shift+Up`, `Shift+Down` | Mark a range |
| `Esc` | Clear the marks, or cancel a question |
| `Enter` | Run a `.COM`, `.SVC`, `.MN3` or `.CMD` file, or open another file |
| Any printable character (other than `Space`) | Start a command on the active drive |
| `Ctrl+Enter` | Start a command, prefilled with the current program and the other panel's file or its `TECOS.EXT` command |
| `Ctrl+N` | Start with a blank name. A new text file opens in the quick editor |
| `Ctrl+O` | Edit a file by name, starting with the current one |
| `Fn+1` | Help |
| `Fn+2` | Rename one file |
| `Fn+3`, `Fn+4` | View read-only, edit the current file |
| `Fn+5`, `Fn+6` | Copy, move to the other panel |
| `Fn+7` | Choose a volume. Press `Enter` once to switch or `Esc` or `Fn+7` to close the list without changing volumes |
| `Fn+8` | Delete |
| `Fn+9` | Open the `TECOS.MNU` command menu (`Tab` switches between the volume's menu and `SYSTEM`) |
| `Fn+9` twice | Show the free space and whether the marked files fit |
| `Fn+0` | Return to the shell. Changing panels keeps the current drive. Running a command selects the active panel’s drive. See [The current drive](#which-drive). |

A `.MN3` program needs `MON3.SVC` loaded first.

To stop a batch, press a key. Commander finishes the file it is working on, and the files not yet done keep their marks.

Commander requires a fresh keypress to confirm a deletion, an overwrite, a text replacement or an exit from an editor with unsaved changes. If `Enter` is still down, release it before pressing it again.

Filename, search and replacement fields show `Enter OK` and `Esc Cancel`. Press `Enter` to accept the text or `Esc` to cancel.

With the same volume in both panels, `Fn+5` asks for a new name and plain `Fn+6` is refused (`Ctrl+Fn+6` and `Shift+Fn+6` rename in place, as `Fn+2` does).

### The current drive {#which-drive}

Start Commander from `A:WORK>`. Press `Tab` to select `B:STORE` and then `Fn+0`. The prompt remains `A:WORK>` because selecting a panel leaves the shell drive unchanged. Start Commander again, press `Tab`, type `dir` and press `Enter`. At `[Press a key]`, press `Space` and then `Fn+0`. Running the command made B the current drive, so the prompt is `B:STORE>`.

### Choosing a filename

With `SAMPLE.ASM` selected, `Fn+4` opens TED straight away.
`Ctrl+Fn+4` first shows `Edit/New` with `SAMPLE.ASM` in the name field.
Press `Enter` to edit it, use `Backspace` to change the name or press
`Esc` to cancel. To type a new name from scratch, press `Shift+Fn+4`.
A new file appears on the card after the first save.

| Start with the selected name | Start with a blank name | What Enter does |
| --- | --- | --- |
| `Ctrl+Fn+3` | `Shift+Fn+3` | View the named file on the active volume |
| `Ctrl+Fn+4` | `Shift+Fn+4` | Edit the named file or start a new one |
| `Ctrl+Fn+5` | `Shift+Fn+5` | Copy the selected file to the other panel under the specified name |
| `Ctrl+Fn+6` | `Shift+Fn+6` | Move the selected file under that name, or rename it if both panels show the same volume |

For `Ctrl+Fn+5`, hold `Ctrl` and `Fn` together and press `5`. These commands apply only to the named file.

## Viewer and editor keys

These keys apply to Commander’s text viewer and quick editor. For an existing `.ASM` or `.TXT` file, `Fn+4` opens [TED](../ted/index.md). In TED, use `Ctrl+S` to save and `Ctrl+Q` to return to Commander.

| Keys | Action |
| --- | --- |
| Arrows | Move the cursor |
| `Ctrl+Up`, `Ctrl+Down` | Move a page |
| `Ctrl+Left`, `Ctrl+Right` | Start and end of the line |
| `Shift` with arrows | Select whole lines (also with `Ctrl` for a page or line end) |
| `Ctrl+C` | Copy the selected lines, or the current line |
| `Ctrl+F` | Find text of up to 19 characters |
| `Fn+1` | Help |
| `Esc` | Drop the selection, or return to the panel |

The quick editor also has these keys.

| Keys | Action |
| --- | --- |
| `Ctrl+X` | Cut the selected lines, or the current line |
| `Ctrl+V` | Paste above the current line |
| `Backspace` | Delete a character, or the selected lines |
| `Ctrl+R` | Replace text, asking at each match |
| `Ctrl+S` | Save and keep editing |

Typing a character while lines are selected replaces those lines.

Press `Ctrl+S` to save and keep editing. Press `Esc` to return to the panels.
If lines are selected, the first `Esc` clears the selection. If there are
unsaved changes, press `Enter` to save, `N` to discard or `Esc` to keep
editing. After a successful save with `Enter`, Commander returns to the
panels. If the save fails, the editor stays open with the text intact.

Press `Fn+0` at the panels to leave Commander. In Commander’s viewer and quick editor, `Fn+0` and `Ctrl+Q` do nothing. Use `Esc` to return to the panels.

The quick editor takes plain text with tabs and consistent line endings, up to about 17,000 bytes (a little over 18,000 on the LCD). Programs that stay in memory reduce that. Files of type `$$$`, `$$0`, `BAK` and `BA0` open to view only, as do the clipboard files on `SYSTEM` (`CLIP.TXT`, `CLIP_NEW.TMP` and `CLIP_OLD.TMP`). Copy one under another name to edit it.

## The command menu {#a-command-menu-with-f9}

At `A:WORK>`, `ted tecos.mnu` opens the menu file on WORK. These two entries can follow any existing commands. `Ctrl+S` saves the file and `Ctrl+Q` closes TED.

```text
List files=dir
Read this file=type $
```

In Commander (`cmdr`), `Fn+9` with WORK active opens this menu. `Enter` on **List files** runs `dir`. The listing includes `TECOS.MNU` itself. A keypress returns to the panels.

With `TECOS.MNU` selected, `Fn+9` opens the menu again. On **Read this file**, the command below the list shows `A:TECOS.MNU` in place of `$`. `Ctrl+Enter` offers the command for editing and `Esc` closes the menu.

Commander reads the first 1,024 bytes. Each line has a label, an equals sign and a command. A line without `=` is a heading. Labels show up to 19 characters. The command must fit in 39 characters after Commander puts in the filename. A longer command gives `Too big`.

Commander and MENU look for `TECOS.MNU` on the active volume first, then on SYSTEM. In Commander, `Tab` switches menus. With no usable menu on either drive, `Fn+9` shows Info.

## A program for each type of file

`Enter` on an associated file runs its configured program. `Fn+4` opens existing `.BAS` files in BASIC and other text files in TED. Closing the editor returns to Commander. Commander and `dir` share `TECOS.EXT` on `SYSTEM`, where each line pairs a file type with a command and `$` stands for the file with its drive:

```text
ASM=TED $
BAS=BASIC $
TXT=TED $
```

A line starting with `*=` covers every type not listed above it. Unassociated binary or oversized files open in read-only `HEX.COM` (`Ctrl+Up` and `Ctrl+Down` page through hex, and `Esc` leaves). `Fn+3` opens Commander's own viewer for plain text that fits in memory. It opens binary files and oversized text files in read-only HEX.

## Messages

| Message | Meaning |
| --- | --- |
| `No files` | The volume has no files to show |
| `Reading` | Commander is reading the volume. Wait before pressing a key |
| `Read error` | The volume couldn't be read. Select the panel again to retry |
| `Not text` | The file isn't plain text and can't be opened as text |
| `File too large` | The text won't fit in memory. Use TED |
| `Low memory` | Programs in memory have left too little room |
| `View only` | The file is open in the viewer, or is one the editor protects |
| `Text full` | The editor has no room for more text |
| `Unchanged` | There was nothing to save, or the new name is the old one |
| `Changed` | The file or its volume isn't the one the panel listed |
| `Not saved: text kept` | The save failed and the text is still in the editor |
| `Bad name` | The name isn't valid, is one Commander reserves or isn't listed for `Fn+3` |
| `Exists` | The volume already has a file of that name |
| `Same file` | The source and the destination are the same |
| `Many marks` | The action takes one file and several are marked |
| `Read-only` | The file or volume is protected. `Fn+2` and `Fn+8` check the first file before asking |
| `Panel full` | The panel already lists its maximum of 512 files |
| `Dir full` | The volume can't hold any more file names |
| `Disk full` | The volume has no room |
| `Too big` | In `Fn+9`, the files won't fit. After a copy, move or rename, the file is 8 MB or larger |
| `No drive` | Neither drive can take the volume selected in `Fn+7` |
| `Not mapped` | The volume couldn't be put on the drive |
| `Clipboard error` | The clipboard couldn't be read, written or used here |
| `Cancelled` | Confirmation was declined or a batch was stopped. `Esc` in a name field returns quietly |

At the prompt, `CMDR: LCD/GLCD/VDP only.` means that Commander was started on a serial terminal. `CMDR: need ABI 6.12` means that the machine's Tecos ROM is too old for it.

## Recovery

After a failed copy, move, rename or save, the rows around the message can name a file with one of these words:

| Word | Meaning |
| --- | --- |
| `Left` | An unchecked or leftover file was left behind |
| `Kept` | The source of a move, or a file being deleted, is still there. Part of it may be missing |
| `Old`, `New` | The original file (`Old`) and the renamed or verified new copy (`New`) |
| `File` | A file already using a name that a save needed |
| `Check` | Commander couldn't read the directory to find out |

| Message | State of the files | Action |
| --- | --- | --- |
| `Write fail` with `Left` | The source is whole | Check the source, then remove the leftover and copy again |
| `Write fail` with `Kept` after `Fn+6` | The copy is complete. The source may not be | Check the copy before deleting the source |
| `Write fail` with `Kept` after `Fn+8` | Part of the file may be gone | Verify a complete backup before pressing `Fn+8` again |
| `Bad copy` | The copy didn't match its source | Check the source, remove any leftover `$$$` file and copy again |
| `Split name` after `Fn+2` | The file is divided between two names | Press `Fn+2` on the old name and give the same new name, before doing anything else (the same applies after `Ctrl+Fn+6` or `Shift+Fn+6` on one volume) |
| `Split name` after a replacement | The destination is incomplete. The source is whole | Verify the source, remove what is left at the destination and copy again |

After a failed quick save, Commander names the error and stage (such as `write` or `rename`) alongside any files found on the card. Press a key to return to the editor. The message `Not saved: text kept` confirms that the edited text remains in memory until the editor closes.

If Tecos has restarted since `Fn+2` reported `Split name`, keep both names. Neither is a complete file, and repeating the rename is no longer safe.

Commander compares the copy with the original, but Tecos can supply recently written data from memory. A match alone cannot prove the card is sound. Before removing any files, [save and compare a whole-card image](../tec-os/cards-on-the-pc.md#a-copy-before-a-change). Follow [After an interruption](checking-and-recovering-copies.md#after-an-interruption) to verify a complete copy on a working card before deleting anything.
