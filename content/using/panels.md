---
title: Commander
parent: Using Tecos
nav_order: 3
nav_group: First session
---

# 3. Commander

At the shell you gave `copy` a file name and a destination. In Commander you can see the files on both drives and choose the one you want with the arrow keys.

At `A:WORK>` type `cmdr a: b:`. On the 40-column video display the top of the screen should look like this.

```text
  A:WORK              B:STORE
 >NOTES.TXT      128 No files
  TED.SES        128
```

The left panel lists the files on WORK. STORE is empty, so the right panel says `No files`. The pointer beside `NOTES.TXT` shows which file you can open.

On the four-line LCD you see one panel at a time. An arrow in the bottom row points to the active volume. TED uses `TED.SES` to remember your place in the file.

## A look at the note

Press `Left` to select WORK. Use `Up` and `Down` to put the pointer beside `NOTES.TXT`. Press `F3`. You should see the note you wrote in TED. You can read it here without changing it. Press `Esc` to return to the panel.

Press `F4` on the same file. This time you’re in TED. Move to the end of the last line, press `Enter` and add `Life`. Save with `Ctrl+S` and quit with `Ctrl+Q`. When Commander returns, press `F3` again to check that the note now lists three programs. Press `Esc`.

Commander chooses an editor to suit the file. `F4` on a BASIC listing opens BASIC. On an assembly file it opens TED. If you use `F3` on a machine code program, the hex viewer shows the bytes that make up the program.

## A copy on STORE

Press `Tab` to see STORE. On a fresh card it’s empty. Press `Tab` again to return to WORK. Check that the pointer is beside `NOTES.TXT`.

Press `F5`. Commander copies the file to the other panel under the same name. If it asks to replace a file, press `Esc` and check the contents of STORE before going any further.

Press `Tab` to select STORE. Find `NOTES.TXT`, press `F3` and check for `Life` on the last line. Press `Esc`. You now have a working copy on A and a spare on B.

The pointer and the star beside a file have different uses. The pointer shows the current file. `Space` marks a file with a star and moves the pointer down. When you have marked files, `F5` copies the whole group. Press `Esc` in the panel to clear the marks.

## Volumes and menus

Press `F7` to see the volumes you can put on the active drive. Press `Esc` to leave STORE in place.

Press `F9` to open the command menu. The SYSTEM menu includes **List volumes**, which runs the `vol` command you tried earlier. A volume can have its own menu in `CMDR.MNU`. When both menus are available, `Tab` switches between them. Press `Esc` to close the menu.

Press `Left` and then `F10` to leave Commander. Check for `A:WORK>`. Type `a:` if you’re on another drive. Enter `type b:notes.txt` to read the copy you just made. On the LCD the heading scrolls out of view, leaving the three names above the prompt.

The [Commander lessons](../commander/index.md) cover copying groups of files, moving them with `F6` and deleting them with `F8`. Next you’ll [save commands in a file](02-a-program-of-your-own.md) so you can run them again.
