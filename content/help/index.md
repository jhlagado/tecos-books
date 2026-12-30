---
title: Finding help
parent: Help
nav_exclude: true
folio: 2
---

# 2. Finding help

The prompt `A:WORK>` means the shell is ready for a command. It accepts upper and lower case. Press `Enter` after each command.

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

The star in `*.ASM` stands for any name before the dot. The command `dir /w *.asm` combines the two options to list assembly filenames without file sizes.

To reread the first page of Help, press `Ctrl+Up`. The `Up` and `Down` keys on their own move one line at a time.

Press `Esc` once to return to the topic list with `DIR` still selected. Press `Esc` again to leave Help. At the prompt, `dir` lists the files on drive A. On a fresh card this is an empty work area called WORK. The command `dir c:` lists the files on drive C, where Tecos keeps its programs. Press `Esc` to stop the listing at a pause.

## Straight to a topic

The command `help cd` opens `CD Volumes` directly. A single press of `Esc` returns to the prompt.

## Help inside a program

On the matrix keyboard, hold down `Fn`, press `1` and release both keys. This combination is written `Fn+1`. In TED it opens a list of editing commands. Press `Esc` to return to the text.

| Program | Keys to use after `Fn+1` |
| --- | --- |
| Commander file panels | Scroll through the keys with `Up` and `Down`. Press `Esc` to return to the panels. |
| TED editor | Use `Left` and `Right` for a page at a time or `Up` and `Down` for one line. Press `Esc` to resume editing. |
| BASIC editor | Scroll the full key list with `Up` and `Down`. Press `Esc` to return to the listing. |
| LIVE | Help covers the current prompt or error message. Use `Left` and `Right` to turn pages. |

## Long listings

When a blinking block appears in the bottom right corner of a shell listing, press any key to continue or `Esc` to stop. The [shell reference](../shell/shell-reference.md) also covers `Q` and `Ctrl+C`, which stop a listing.

A [larger display](../using/console.md) shows more of a listing between pauses.
