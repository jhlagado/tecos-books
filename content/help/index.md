---
title: Finding help
parent: Help
nav_exclude: true
folio: 2
---

# 2. Finding help

When you see `A:WORK>`, the shell is ready. You can type commands in upper or lower case. Press `Enter` after each command.

## The list of commands

To find the command for listing files, type `help` at `A:WORK>` and press `Enter`. The first four topics fill the LCD.

<!-- Tecos 29ad356e | starter 196 | 20 × 4 LCD, matrix at A:WORK> | help Enter -->
```text
>HELP Using Help
 DIR List files
 CD Volumes
 COPY Copy files
```

The `>` marks the current topic. The first topic, `HELP Using Help`, explains how to move through Help.

Press `Down` once. The list scrolls and `>DIR List files` appears on the top row. Press `Enter`. The first page gives an example using drive B. Tecos uses the letters A, B and C to refer to three separate areas of the SD card. Hold `Ctrl` and press `Down` to read the next page.

<!-- Tecos 29ad356e | starter 196 | 20 × 4 LCD, matrix at A:WORK> | help Enter Down Enter Ctrl+Down -->
```text
DIR *.ASM lists
assembly files.
DIR /W lists
filenames only.
```

The star in `*.ASM` stands for any name before the dot. You can combine the two examples. `DIR /W *.ASM` lists the filenames of assembly programs without showing their sizes.

To reread the first page of Help, press `Ctrl+Up`. The `Up` and `Down` keys on their own move one line at a time.

Press `Esc` once to return to the topic list with `DIR` still selected. Press `Esc` again to leave Help, then type `dir` at the prompt. On a fresh card, drive A gives you an empty work area called WORK. Try `dir c:` to list the files on drive C, where Tecos keeps its programs. Press `Esc` to stop the listing when it pauses.

## Straight to a topic

Type `help cd` and press `Enter` to open `CD Volumes` directly. Because you skipped the topic menu, a single press of `Esc` returns you straight to the prompt.

## Help inside a program

In a program such as TED, hold down `Fn` on the matrix keyboard, press `1` and release both keys. This combination is written `Fn+1`. In TED it opens a list of editing commands. Press `Esc` to return to your text.

| Where you’re working | Keys to use after `Fn+1` |
| --- | --- |
| Commander file panels | Scroll through the keys with `Up` and `Down`. Press `Esc` to return to the panels. |
| TED editor | Use `Left` and `Right` for a page at a time or `Up` and `Down` for one line. Press `Esc` to resume editing. |
| BASIC editor | Scroll the full key list with `Up` and `Down`. Press `Esc` to return to the listing. |
| LIVE | Open help while the prompt or error is still on screen. The topic matches what you were doing, and `Left` and `Right` turn longer pages. |

## Long listings

When a blinking block appears in the bottom right corner of a shell listing, press any key to continue or `Esc` to stop. The [shell reference](../shell/05-reference.md) also covers `Q` and `Ctrl+C`, which stop a listing.

If you have a larger display, you can [switch to it now](../using/console.md) before you explore the starter card.
