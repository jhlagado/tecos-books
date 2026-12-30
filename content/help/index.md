---
title: Finding help
parent: Help
nav_exclude: true
folio: 2
---

# 2. Finding help

The shell displays `A:WORK>` at the start of the **command line**. Type a command after the prompt and press `Enter` to run it. The shell accepts upper and lower case.

## The list of commands

The command `help` opens a list of topics. On the built-in LCD the list begins with these four entries.

<!-- Starter 204. node tools/capture.mjs --board lcd --screen '@start help' -->
```text
>HELP Using Help
 DIR List files
 CD Volumes
 COPY Copy files
```

The `>` marks the current topic. At first it points to `HELP Using Help`, a guide to the keys.

Press `Down` once to select `DIR List files`, then press `Enter` to open the topic.

<!-- Starter 204. node tools/capture.mjs --board lcd --screen '@start help dir' -->
```text
DIR List files
DIR lists filenames
and sizes. DIR B:
lists files on B.
```

<a id="long-listings"></a>

The example uses `B:` to specify a drive. [The starter card](../using/starter-card.md) describes the three drives and the files available on each.

`Down` scrolls the text one line at a time. Hold the key down to keep scrolling. `Up` moves back through the text. Hold `Ctrl` with either arrow to move a screen at a time.

Press `Esc` to close the topic. The list reappears with `DIR` selected. Press `Esc` again to return to the shell prompt.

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
