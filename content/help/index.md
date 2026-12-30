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

<!-- Tecos 42b5396d | starter 134 | 20 × 4 LCD, matrix at A:WORK> | help Enter -->
```text
>HELP Keys
 DIR List files
 CD Volumes
 COPY Copy files
```

The `>` points to the topic you’ll open with `Enter`. Press `Down` once. The list scrolls and `>DIR List files` appears on the top row. Press `Enter`. The first page tells you how to list the files on drive B. Hold `Ctrl` and press `Down` to read the next page.

<!-- Tecos 42b5396d | starter 134 | 20 × 4 LCD, matrix at A:WORK> | help Enter Down Enter Ctrl+Down -->
```text
DIR *.ASM lists all
assembly files.
DIR /W names only.
Esc ends a listing.
```

In `DIR *.ASM`, the star matches any name with the type `ASM`. Use `DIR /W` for a shorter list without file sizes. To reread the first page press `Ctrl+Up`. The `Up` and `Down` keys on their own move one line at a time.

Press `Esc` once to return to the topic list with `DIR` still selected. Press `Esc` again to leave Help, then type `dir` at the prompt. On a fresh card `WORK` reports `0 files, 0 B`, while the supplied files sit on other volumes.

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

Try `cd` to see the [volumes on the starter card](../using/01-where-will-the-next-edit-go.md).
