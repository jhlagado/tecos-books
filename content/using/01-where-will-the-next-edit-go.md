---
title: Drives, volumes and the prompt
parent: Using Tecos
nav_order: 1
nav_group: First session
---

# 1. Drives, volumes and the prompt

Under MON 3 a program lives at an address in memory. Under Tecos it lives in a named file on the storage card, so the first thing to settle is where a new file will land. In this chapter you read the prompt, inspect an empty work area and find the tools that came with the card.

## The prompt

Insert the starter card and switch on. The startup screen names the Tecos version alongside `HELP`, a command you will use shortly. The second row lists the volumes on drives `B:` and `C:`, the third reports the available program memory in bytes and the prompt appears on the bottom row:

```text
A:WORK>
```

`A:` is a **drive**, a slot where Tecos looks for files, and `WORK` is a **volume**, a named collection of files on the card. Together they tell you that drive `A:` currently holds the volume called `WORK`.

The `>` shows that Tecos is ready for a command. Unless you name another drive, any new file goes to the drive in the prompt, so your next edit will land on `WORK`.

## An empty work area

To see what is on the current drive, type `dir` and press `Enter`:

```text
dir
```

![The WORK prompt before and after DIR on the 20 by 4 LCD.](/images/sessions/work-dir.svg)

`0 files, 0 B` confirms that `WORK` is empty. The third row reports 2,080,768 bytes free and a fresh prompt appears on the fourth.

`WORK` has no files at all, yet `dir` still ran. `dir` is a **built-in command** inside the shell itself (`SHELL.COM`), and the shell lives on another drive alongside the rest of the system tools.

## Three drives

Tecos gives you three drives, each with a distinct role.

| Drive | Volume | Use |
| --- | --- | --- |
| `A:` | `WORK` | The files you are working on |
| `B:` | `STORE` | A second work area, used here for backup copies |
| `C:` | `SYSTEM` | The tools |

Typing a drive letter followed by a colon switches to that drive. Move to `B:` and back again to watch the prompt follow you:

```text
b:
a:
```

The prompt changes to `B:STORE>` and then returns to `A:WORK>`. Switching drives changes where Tecos looks without moving any files.

## The tools on SYSTEM

You can inspect another drive without leaving `A:` by giving its letter after `dir`:

```text
dir c:
```

The first screen lists `STARTUP.CMD`, `SHELL.COM`, `HELP.COM` and `VOL.COM` with their sizes in bytes.

A blinking block appears in the bottom-right corner of the LCD. That block is the **pager**, which holds a long listing one screen at a time so you can read it. Press `Space` to see the next screen and `Esc` to stop early. Try pressing `Space` once, then `Esc`, and wait for the prompt to return before typing anything else. While the block blinks, the pager consumes the next key you press.

Every file name has two parts separated by a dot. In `TED.COM`, `TED` is the name and `COM` is the type. A `COM` file is a runnable program, started by typing its name alone.

When you type a command, the shell handles built-ins such as `dir`, `cd`, `copy`, `type` and `del` itself. For anything else, Tecos looks for a `.COM` program of that name on the current drive first and then on `C:`. Keeping `SYSTEM` on `C:` means both the shell and every tool stay within reach whether you are working on `WORK`, `STORE` or any other volume.

## Commander

`CMDR` is Commander, a file manager that displays two volumes side by side and lets you act on files with function keys instead of typed commands. Start it from `A:WORK>`:

```text
cmdr
```

Commander opens on `WORK` and reports `No files`. The bottom row shows both work areas with a marker beside the active one:

```text
 No files


~A:WORK      B:STORE
```

Press `Tab` to move the marker to `B:STORE`, then hold `Fn` and press `0` (`F10`) to leave Commander. You return to `A:WORK>`, where you started.

Commander ran from `C:` but opened on `A:`. Separating the tools from your work is the pattern Tecos follows throughout.

## Help at the prompt

Typing `help` opens a scrollable list of topics:

```text
help
```

Press `Down` twice to highlight `CD Volumes`, then `Enter` to open it. Use `Down` and `Up` to read through the topic, press `Esc` to return to the topic list and press `Esc` or `Fn+0` (`F10`) to return to the prompt. You can also jump straight to a topic by naming it: `help cd` opens `CD Volumes` directly, and `Esc` or `Fn+0` returns you to the prompt.

## Exercise

Switch to `B:` and start Commander from there, then leave it with `Fn+0`. Before typing anything else, predict which volume a plain `dir` will list. Run `dir` and check the prompt when the listing finishes.

You should see `B:STORE>`, because leaving a program returns you to the drive you launched it from. Type `a:` to return to `A:WORK>` for the next chapter.

_Checked against Tecos starter 161 (source) and starter 134 (emulated 20 × 4 LCD and matrix keyboard), 29 December 2026._
