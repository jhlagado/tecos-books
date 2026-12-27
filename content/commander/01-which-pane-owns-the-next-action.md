---
title: Which pane owns the next action?
parent: Commander
nav_order: 1
nav_group: Finding files
---

# 1. Which pane owns the next action?

Commander has two panels, and the LCD has room for only one of them. Before you press a key that changes a file, you need to know which panel is active, which file is current and which volume is on the other side. In this chapter you settle those three things, put a different volume in a panel and read a file without any risk of changing it.

## Two panels, one display

At `A:WORK>`, type the following command and press `Enter`.

```text
cmdr
```

`WORK` is empty on a fresh card, so the top row reads `No files` above two blank rows. The bottom row names both volumes, `A:WORK` on the left and `B:STORE` on the right, with a right arrow beside `A:WORK`.

The arrow marks the **active panel**, which is the one your keys act on. The other panel is the destination for a copy or a move.

Press `Tab`. The arrow moves to `B:STORE`, which is empty too. Press `Tab` again to return to `A:WORK`.

The volume row gives way to a file as soon as you press another key. To see it again without changing panels, press the arrow for the side you are on. `Left` selects the left panel and `Right` selects the right one.

## What the drive letter means

Read `A:WORK` as “drive A currently holds the volume called WORK”.
A panel shows a volume through a drive. Left and Right are the two
places you can look. They can even show the same drive.

Starting from `A:WORK>` on a fresh card, here’s what happens if you
open `F7` on the left, choose one volume and press `Enter` once.
Each example starts from the same setup.

| Choose | Left panel | Right panel | Shell after `F10` |
| --- | --- | --- | --- |
| STORE | `B:STORE` | `B:STORE` | `A:WORK>` |
| SYSTEM | `C:SYSTEM` | `B:STORE` | `A:WORK>` |
| BASIC | `A:BASIC` | `B:STORE` | `A:BASIC>` |

STORE and SYSTEM already have drives. Commander uses those drives
where they are. BASIC needs a drive, so in this example Commander
puts it on A. Select WORK again to bring it back. The switch leaves
the files on both volumes intact.

If both panels show STORE, there is still only one copy of STORE.
Pressing `F5` asks for a new filename so you can make a second copy
beside the original.

## A volume for the panel

The supplied assembly programs are on a volume called `ASM`. With `A:WORK` active, press `F7`.

Commander opens the full list of volumes on the card. On the LCD the first four rows show `A:WORK` tagged `Left` with the selection arrow beside it, `B:STORE` tagged `Right`, `C:SYSTEM` and unmounted `ASM`. A volume on a drive shows its letter, `Left` and `Right` (or `Both`) show which panel has it and the arrow marks the volume that `Enter` will choose.

The list is longer than the LCD (starter 132 carries twelve volumes). Press `Down` until rows begin to scroll, then `Esc`. You’re back at `No files` with the bottom row blank. Press `Left` to check that `A:WORK` is still active and `B:STORE` is on the right.

Press `F7` again, move down to `ASM` and press `Enter` once. Commander switches `A:` from `WORK` to `ASM`. The files on `WORK` stay intact. The panel fills with the first three files on `ASM`: `HELLO.COM` at `128`, `HELLO.TBG` at `384` and `SAMPLE.ASM` at `4480`, with a hollow triangle beside `HELLO.COM`. The bottom row shows the arrow beside `A:ASM` with `B:STORE` on the right.

`B:STORE` is still on the other side. `C:` always holds `SYSTEM`, so it stays on that drive.

## The current file

Each row gives a file's name and its size in bytes, rounded up to a multiple of 128. Files of a million bytes or more are shown in `K`. The hollow triangle marks the **current file**. `F3` views that file and `F4` edits it, even when you’ve marked other files.

`F5` copies, `F6` moves and `F8` deletes the marked files in the active panel. If you haven’t marked any files there, each of these keys acts on the current file.

Try these keys on `ASM`, which has 19 files:

| Keys | Move |
| --- | --- |
| `Up`, `Down` | One file |
| `Ctrl+Up`, `Ctrl+Down` | One page, which is four files on the LCD |
| `Ctrl+Left`, `Ctrl+Right` | First and last file |

Finish on `SAMPLE.ASM`. Before any action that writes to the card, check three things in the same order:

1. The active panel
2. The current file, or the marked ones
3. The volume in the other panel

`Left` answers the first and third here, because it shows the volume row and keeps the current file where it was.

## Reading a file

With `SAMPLE.ASM` current, press `F3`. The viewer opens at the top of the file. The arrows move through it, and `Ctrl` with an arrow moves by a page or to the start or end of a line. Try typing `x`. The bottom row says `View only` and the file stays unchanged.

Look for the message that reports the screen size. Press `Ctrl+F`, type `Screen` with a capital `S` and press `Enter`. The cursor moves to the first match and the bottom row shows `Match   Esc Back`.

`Down` goes to the next match and `Up` to the one before. The search tells capitals from small letters, so `Print the screen size` doesn't count. There are two matches. `Down` on the second reports `No more hits`.

Press `Esc` to end the search and `Esc` again to return to the panel.

## Files the viewer refuses

Move to `HELLO.COM` and press `F3`. It holds machine code, so Commander stays in the panel and reports `Not text` on the bottom row. The file is unchanged. The same check protects a program if you press `F4`, the editing key, by mistake.

A text file can also be too long. The viewer and editor hold the whole file in memory, with room for about 17,000 bytes (a little over 18,000 on the LCD). The exercise has an example.

## Other displays

The GLCD shows one panel of six files, with both volumes on the top row and a command prompt at the bottom. The VDP at 32 columns also shows one panel, 21 files deep. At 40 and 80 columns the VDP shows both panels side by side, each 21 files deep. On every VDP width the command prompt sits above a bottom row listing the function keys.

On these displays the active volume's name is in inverse video and stays in view, with any marked count in brackets beside it. A file row uses two gutter columns, showing `>` for the current file and `*` for a marked one. When both panels are visible, `-` marks the current file in the inactive panel. The viewer fills the GLCD or VDP, while the editor keeps its four-row, 20-column window.

Press `F1` to see one action per line. The LCD shows four lines at a time.
Press `Down` to scroll past `F10 Quit`. The next four shortcuts start with
`Ctrl` and offer the selected filename. Scroll further for the four
`Shift` shortcuts, which start with a blank name. Press `Up` to go back
a line or `Esc` to return to the panels. The viewer and editor have
their own Help lists.

## Exercise

Put `BASIC` in the left panel and try to view `CAVERNS.BAS`. Predict the answer from its size in the panel. Then restore `ASM` to the left panel.

The file is 28,288 bytes and Commander reports `File too large`. [TED](../ted/index.md) opens files of that size. You have finished when `Left` shows `A:ASM` on the left and `B:STORE` on the right.

_I checked the original exercises on starter 128, the F1 lists on starter 131 and the one-Enter volume switch on starter 132 using the emulated TEC-1G with the four-line LCD and matrix keyboard, 27 December 2026._
