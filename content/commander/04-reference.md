---
title: Keys, messages and recovery
parent: Commander
nav_order: 4
nav_group: Reference
---

# 4. Keys, messages and recovery

For a failed copy or move, note the message and any file names before pressing a key. Look them up under [Recovery](#recovery).

## Starting Commander

| Command | Result |
| --- | --- |
| `cmdr` | Open the current drive on the left and another drive on the right |
| `cmdr b: c:` | Open `B:` on the left and `C:` on the right |
| `cmdr b: a:note.txt` | Make the right panel active with `NOTE.TXT` current |

If one of the drives you name has no volume, Commander starts as if you had typed `cmdr` alone.

## Panel keys

Commander lists files alphabetically. Run `SAMP2.COM` with `Enter` or by typing `samp2` and pressing `Enter`. Both ways leave the output on screen. Press `Space` at `[key]` to return to the panel.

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
| `Ctrl+Enter` | Start a command, prefilled with the current program and the other panel's file or its `CMDR.EXT` command |
| `Ctrl+N` | Start with a blank name. A new text file opens in the quick editor |
| `Ctrl+O` | Edit a file by name, starting with the current one |
| `F1` | Help |
| `F2` | Rename one file |
| `F3`, `F4` | View read-only, edit the current file |
| `F5`, `F6` | Copy, move to the other panel |
| `F7` | Choose a volume. Press `Enter` once to switch or `Esc` or `F7` to close the list without changing volumes |
| `F8` | Delete |
| `F9` | Open the `CMDR.MNU` command menu (`Tab` switches between the volume's menu and `SYSTEM`) |
| `F9` twice | Show the free space and whether the marked files fit |
| `F10` | Return to the shell. Changing panels keeps the current drive. Running a command selects the active panel’s drive. See [Which drive?](#which-drive). |

A `.MN3` program needs `MON3.SVC` loaded first.

To stop a batch, press a key. Commander finishes the file it is working on, and the files not yet done keep their marks.

When you delete a file, overwrite one, replace text or leave an editor with unsaved changes, Commander waits for a fresh keypress. If you’re holding `Enter`, release it before you press it again.

Filename, search and replacement fields show `Enter OK` and `Esc Cancel`. Press `Enter` to accept the text or `Esc` to cancel.

With the same volume in both panels, `F5` asks for a new name and plain `F6` is refused (`Ctrl+F6` and `Shift+F6` rename in place, as `F2` does).

### Which drive?

Start Commander from `A:WORK>`. Press `Tab` to select `B:STORE` and then `F10`. You’re back at `A:WORK>` because selecting a panel leaves the shell drive alone. Start Commander again, press `Tab`, type `dir` and press `Enter`. Press a key at `[key]` and then `F10`. Running the command made B the current drive, so the prompt is `B:STORE>`.

### Choosing a filename

With `SAMPLE.ASM` selected, `F4` opens TED straight away.
`Ctrl+F4` first shows `Edit/New` with `SAMPLE.ASM` in the name field.
Press `Enter` to edit it, use `Backspace` to change the name or press
`Esc` to cancel. To type a new name from scratch, press `Shift+F4`.
A new file appears on the card when you first save it.

| Start with the selected name | Start with a blank name | What Enter does |
| --- | --- | --- |
| `Ctrl+F3` | `Shift+F3` | View the named file on the active volume |
| `Ctrl+F4` | `Shift+F4` | Edit the named file or start a new one |
| `Ctrl+F5` | `Shift+F5` | Copy the selected file to the other panel under the name you give |
| `Ctrl+F6` | `Shift+F6` | Move the selected file under that name, or rename it if both panels show the same volume |

These commands ignore marks. If a keyboard shortcut fails to reach
Workbench, expand **Commander keys** beside the LCD and click **View by
name**, **Edit by name**, **Copy as** or **Move as**.

## Viewer and editor keys

These keys apply to Commander’s text viewer and quick editor. For an existing `.ASM` or `.TXT` file, `F4` opens [TED](../ted/index.md). In TED, use `Ctrl+S` to save and `Ctrl+Q` to return to Commander.

| Keys | Action |
| --- | --- |
| Arrows | Move the cursor |
| `Ctrl+Up`, `Ctrl+Down` | Move a page |
| `Ctrl+Left`, `Ctrl+Right` | Start and end of the line |
| `Shift` with arrows | Select whole lines (also with `Ctrl` for a page or line end) |
| `Ctrl+C` | Copy the selected lines, or the current line |
| `Ctrl+F` | Find text of up to 19 characters |
| `F1` | Help |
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
If lines are selected, the first `Esc` clears the selection. If you have
unsaved changes, press `Enter` to save, `N` to discard or `Esc` to keep
editing. If you press `Enter` and the save succeeds, you return to the
panels. If the save fails, you return to the editor with your text intact.

Press `F10` at the panels to leave Commander. In Commander’s viewer and quick editor, `F10` and `Ctrl+Q` do nothing. Use `Esc` to return to the panels.

The quick editor takes plain text with tabs and consistent line endings, up to about 17,000 bytes (a little over 18,000 on the LCD). Programs that stay in memory reduce that. Files of type `$$$`, `$$0`, `BAK` and `BA0` open to view only, as do the clipboard files on `SYSTEM` (`CLIP.TXT`, `CLIP_NEW.TMP` and `CLIP_OLD.TMP`). Copy one under another name to edit it.

## A command menu with F9

To give WORK its own menu, type `ted cmdr.mnu` at `A:WORK>`. Add these lines, keeping any commands already there. Save with `Ctrl+S` and quit TED with `Ctrl+Q`.

```text
List files=dir
Read this file=type $
```

Start `cmdr` and press `F9` with WORK active. Choose **List files** and press `Enter`. Look for `CMDR.MNU` in the directory. Press a key to return to the panels.

Select `CMDR.MNU` and open `F9` again. Move to **Read this file**. Below the list you’ll see the command with `A:CMDR.MNU` in place of `$`. Press `Ctrl+Enter` to edit the command before running it or `Esc` to close the menu.

Commander reads the first 1,024 bytes. Each line has a label, an equals sign and a command. A line without `=` is a heading. Labels show up to 19 characters. The command must fit in 39 characters after Commander puts in the filename. A longer command gives `Too big`.

Commander tries the active volume first, then the drive it started from (normally SYSTEM). Press `Tab` to switch menus. With no usable menu on either drive, `F9` shows Info.

## A program for each type of file

`Enter` on an associated file runs its configured program. `F4` opens existing `.BAS` files in BASIC and other text files in TED. Quit the editor to return to Commander. File associations live in `CMDR.EXT` on `SYSTEM`, where each line pairs a file type with a command and `$` stands for the file with its drive:

```text
ASM=TED $
BAS=BASIC $
TXT=TED $
```

A line starting with `*=` covers every type not listed above it. Unassociated binary or oversized files open in read-only `HEX.COM` (`Ctrl+Up` and `Ctrl+Down` page through hex, and `Esc` leaves). `F3` opens Commander's own viewer for plain text that fits in memory. It opens binary files and oversized text files in read-only HEX.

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
| `Not saved: text kept` | The save failed and your text is still in the editor |
| `Bad name` | The name isn't valid, is one Commander reserves or isn't listed for `F3` |
| `Exists` | The volume already has a file of that name |
| `Same file` | The source and the destination are the same |
| `Many marks` | The action takes one file and several are marked |
| `Read-only` | The file or volume is protected. `F2` and `F8` check the first file before asking |
| `Panel full` | The panel already lists its maximum of 512 files |
| `Dir full` | The volume can't hold any more file names |
| `Disk full` | The volume has no room |
| `Too big` | In `F9`, the files won't fit. After a copy, move or rename, the file is 8 MiB or larger |
| `No drive` | Neither drive can take the volume you chose in `F7` |
| `Not mapped` | The volume couldn't be put on the drive |
| `Clipboard error` | The clipboard couldn't be read, written or used here |
| `Cancelled` | You declined a confirmation or stopped a batch. `Esc` in a name field returns quietly |

At the prompt, `CMDR: LCD/GLCD/VDP only.` means that you started Commander on a serial terminal. `CMDR: need ABI 6.12` means that the machine's Tecos ROM is too old for it.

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
| `Write fail` with `Kept` after `F6` | The copy is complete. The source may not be | Check the copy before you delete the source |
| `Write fail` with `Kept` after `F8` | Part of the file may be gone | Press `F8` again if you still want it deleted |
| `Bad copy` | The copy didn't match its source | Check the source, remove any leftover `$$$` file and copy again |
| `Split name` after `F2` | The file is divided between two names | Press `F2` on the old name and give the same new name, before doing anything else (the same applies after `Ctrl+F6` or `Shift+F6` on one volume) |
| `Split name` after a replacement | The destination is incomplete. The source is whole | Remove what is left at the destination and copy again |

After a failed quick save, Commander names the error and stage (such as `write` or `rename`) alongside any files found on the card, then returns to the editor with `Not saved: text kept` after you press a key. Your edited text remains in memory until you leave the editor.

If you have restarted since a `Split name` from `F2`, keep both names. Neither is a complete file, and repeating the rename is no longer safe. Before trying a repair, [copy the card to an image on your PC](../tec-os/06-cards-on-the-pc.md#a-copy-before-a-change) or, in Workbench, [export the card image](../workbench/02-what-travels-in-an-image.md#an-export-and-an-import).

Commander compares the copy with the original, but Tecos can supply recently written data from memory. A match alone cannot prove the card is sound. Keep a backup on your PC. On a board, [copy the card to an image on your PC](../tec-os/06-cards-on-the-pc.md#a-copy-before-a-change). In Workbench, [export the card image](../workbench/02-what-travels-in-an-image.md#an-export-and-an-import).

The `dd` command in the board instructions makes the backup. Its block count is for the 31 MiB starter layout. For a larger layout use the full image size in 512-byte blocks. You can skip the separate verification command if you don’t have the Tecos source and its `tecvol` tool.
