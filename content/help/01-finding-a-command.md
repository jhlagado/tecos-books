---
title: Finding a command
parent: Help
nav_order: 1
nav_group: On the machine
---

# 1. Finding a command

You want to see which files are on the current drive. Type `help` and press `Enter`. On the four-line LCD you’ll see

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

Use `Ctrl+Up` to go back a page, or `Up` and `Down` on their own to move a line at a time.

Press `Esc` once to return to the topic list with `DIR` still selected. Press `Esc` or `F10` (`Fn+0`) to leave Help, then type `dir` at the prompt. On a fresh card `WORK` reports `0 files, 0 B`, while the supplied files sit on other volumes.

## Straight to a topic

Type `help cd` and press `Enter` to open `CD Volumes` directly. Because you skipped the topic menu, a single press of `Esc` or `F10` returns you straight to the prompt.

Next, [look up a key while you’re editing](02-keys-in-a-program.md).

_Checked against Tecos starter 161 (source) and starter 134 (emulated TEC-1G), 29 December 2026._
