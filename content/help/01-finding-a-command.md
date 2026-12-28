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

Use `Ctrl+Up` to go back a page. For a single line at a time use `Up` or `Down` on its own.

Press `Esc` once. You’re back at the list with `DIR` selected. Press `Esc` again and type `dir` at the prompt. On a fresh card you’ll see `0 files, 0 B`. That’s the count for WORK. There are files on other volumes on this card.

## Straight to a topic

Type `help cd` and press `Enter`. The heading reads `CD Volumes`. This time one press of `Esc` takes you straight back to the prompt. You went directly to the topic, so there’s no menu to leave.

Next, [look up a key while you’re editing](02-keys-in-a-program.md).

_Checked against starter 134 on the emulated TEC-1G, 28 December 2026._
