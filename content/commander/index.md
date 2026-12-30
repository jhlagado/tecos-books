---
title: Working in Commander
parent: Commander
nav_exclude: true
folio: 19
---

# 19. Working in Commander

At the shell you copied a file by typing its name and the destination drive. In Commander you select the file in one panel and choose the destination in the other. You can see both directories side by side on a 40-column video display. On the four-line LCD you switch between panels with `Tab`.

Start with a spare starter card with empty WORK and STORE volumes. Keep your earlier work on its own card. The examples use the four-line LCD and matrix keyboard. To leave Commander from the file panels, press `Fn+0`.

## Two panels, one display

At `A:WORK>`, type the following command and press `Enter`.

```text
cmdr
```

`WORK` is empty on a fresh card, so the top row reads `No files` above two blank rows. The bottom row names both volumes, `A:WORK` on the left and `B:STORE` on the right, with a right arrow beside `A:WORK`.

The arrow marks the **active panel**, which is the one your keys act on. The other panel is the destination for a copy or a move.

Press `Tab`. The arrow moves to `B:STORE`, which is empty too. Press `Tab` again to return to `A:WORK`.

The volume row gives way to a file as soon as you press another key. To show the volume row again without switching panels, press the `Left` arrow key when the left panel is active or the `Right` arrow key when the right panel is active.

## Drive letters and panels

With `A:WORK` active, press `Fn+7`. Leave the list open.

The supplied assembly programs are on a volume called `ASM`. On the LCD the first four rows show `A:WORK` tagged `Left` with the selection arrow beside it, `B:STORE` tagged `Right`, `C:SYSTEM` and unmounted `ASM`. A volume on a drive shows its letter, and `Left`, `Right` or `Both` shows which panel has it. The selection arrow marks the volume that `Enter` will choose.

Read `A:WORK` as “drive A currently holds the volume called WORK”.
Each panel shows whatever volume is mounted on its drive. Both panels can even show the same drive, as in the first row of the table below: if you choose `STORE` on the left, both panels view the same `B:STORE` volume.

`Fn+7` lists the available volumes. The table shows three possible
choices, each starting with `A:WORK` on the left and `B:STORE` on the
right.

| Choose | Left panel | Right panel | Shell after `Fn+0` |
| --- | --- | --- | --- |
| STORE | `B:STORE` | `B:STORE` | `A:WORK>` |
| SYSTEM | `C:SYSTEM` | `B:STORE` | `A:WORK>` |
| BASIC | `A:BASIC` | `B:STORE` | `A:BASIC>` |

STORE and SYSTEM already have drives, so Commander uses those drives
where they are. BASIC needs a drive, so in this example Commander
puts it on A. Choosing WORK later restores it to A, and switching
volumes leaves the files on both volumes intact.

## A volume for the panel

The list is longer than the LCD. Press `Down` until rows begin to scroll, then `Esc`. You’re back at `No files` with the bottom row blank. Press `Left` to check that `A:WORK` is still active and `B:STORE` is on the right.

Press `Fn+7` again, press `Down` three times to reach `ASM` and press `Enter` once. Commander switches `A:` from `WORK` to `ASM`. The files on `WORK` stay intact. The first three files in alphabetical order are `DEMO.ASM` (15,232 bytes), `DIGTONE.INC` (1,024 bytes) and `HELLO.COM` (128 bytes). The hollow triangle is beside `DEMO.ASM`. The bottom row shows `A:ASM` active and `B:STORE` on the right.

## The current file

Each row gives a file's name and its size in bytes, rounded up to a multiple of 128. Files of a million bytes or more are shown in `K`. The hollow triangle marks the **current file**. `Fn+3` views that file and `Fn+4` edits it, even when you’ve marked other files.

`Fn+5` copies, `Fn+6` moves and `Fn+8` deletes the marked files in the active panel. If you haven’t marked any files there, each of these keys acts on the current file.

Use these keys to move through the list.

| Keys | Move |
| --- | --- |
| `Up`, `Down` | One file |
| `Ctrl+Up`, `Ctrl+Down` | One page, which is four files on the LCD |
| `Ctrl+Left`, `Ctrl+Right` | First and last file |

Press `Ctrl+Left` to return to `DEMO.ASM`, then `Down` eight times to reach `SAMPLE.ASM` (4,480 bytes). Before any action that writes to the card, check three things in the same order:

1. The active panel
2. The current file, or the marked ones
3. The volume in the other panel

Press `Left` to check both volumes. The volume row covers the last file on the LCD. `SAMPLE.ASM` is still current.

## Reading a file

With `SAMPLE.ASM` current, press `Fn+3`. The viewer opens at the top of the file. The arrows move through it, and `Ctrl` with an arrow moves by a page or to the start or end of a line. Try typing `x`. The bottom row says `View only` and the file stays unchanged.

Look for the message that reports the screen size. Press `Ctrl+F`, type `Screen` with a capital `S` and press `Enter`. The cursor moves to the first match and the bottom row shows `Match   Esc Back`.

`Down` goes to the next match and `Up` to the one before. The search tells capitals from small letters, so `Print the screen size` doesn't count. There are two matches. `Down` on the second reports `No more hits`.

Press `Esc` to end the search and `Esc` again to return to the panel.

<a id="files-the-viewer-refuses"></a>

## Reading bytes in HEX

Press `Ctrl+Left`, then `Down` twice to reach `HELLO.COM`. Press `Fn+3`. The heading `HEX RO A:HELLO.COM` tells you that you’re looking at the program’s bytes in hexadecimal and that the file is read-only. Press `Esc` to return.

Commander also uses HEX when a file is too large for its text viewer. The viewer needs room for the whole file, a little over 18,000 bytes on the LCD.

## Other displays

The GLCD shows one panel of six files, with both volumes on the top row and a command prompt at the bottom. The VDP at 32 columns also shows one panel, 21 files deep. At 40 and 80 columns the VDP shows both panels side by side, each 21 files deep. On every VDP width the command prompt sits above a bottom row listing the keyboard shortcuts.

On these displays the active volume's name is in inverse video and stays in view, with any marked count in brackets beside it. A file row uses two gutter columns, putting `*` for a marked file first and `>` for the current file beside it. When both panels are visible, `-` marks the current file in the inactive panel. The viewer and the quick editor both fill the GLCD or VDP.

## Help in Commander

Press `Fn+1` to see one action per line. The LCD shows four lines at a time.
Press `Down` to scroll past the entry for quitting Commander. The next four shortcuts start with
`Ctrl` and offer the selected filename. Scroll further for the four
`Shift` shortcuts, which start with a blank name. Press `Up` to go back
a line or `Esc` to return to the panels. The viewer and editor have
their own Help lists.

## Exercise

Press `Fn+7`, then `Down` once and `Enter` to choose `BASIC`. Use `Down` to select `CAVERNS.BAS`. Check the size, 25,728 bytes, before opening the viewer.

Press `Fn+3` and check for `HEX RO A:CAVERNS.BAS`. Press `Esc` to leave HEX. Press `Fn+4` to read the [game in BASIC](../basic/04-language.md#caverns). Press `Ctrl+Q` to return to Commander.

Press `Fn+7`. The list starts at `BASIC`, with `ASM` just above the visible rows. Press `Up` once, then `Enter`. Press `Left` to check that `A:ASM` is active and `B:STORE` is on the right.

<!-- Earlier exercise checked against the starter 164 replay on the emulated four-line LCD and matrix keyboard, 29 December 2026. Earlier checks used starter 161 source and starter 134 on the emulated LCD. -->
