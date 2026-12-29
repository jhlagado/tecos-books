---
title: Drives, volumes and the prompt
parent: Using Tecos
nav_order: 1
nav_group: First session
---

# 1. Drives, volumes and the prompt

In Tecos you use a file name and a drive letter to find a program on the card. Start by reading the drive letter in the prompt.

## The prompt

Start with the [starter card and keyboard](index.md#the-machine-for-these-lessons) you set up for this book. In Workbench, check the card name in **Emulator**. Once the prompt is on the four-line LCD, choose **Power cycle** to see the startup screen again. Click the LCD to type.

The startup screen names the Tecos version alongside `HELP`, a command you will use shortly. The second row lists the volumes on drives `B:` and `C:`, the third reports the available program memory in bytes and the prompt appears on the bottom row:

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

The **shell** is the program that reads your commands. It runs `dir` itself, so you can list even an empty volume. You’ll find the shell, `SHELL.COM`, on drive `C:`.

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

The first screen shows four files and their sizes in bytes.

<!-- Tecos 9657e636, starter 164, intro-164/replay.mjs, dir c: first screen -->
```text
BASC.RTL       15744
CMDR.COM       12544
CMDR.EXT         128
CMDR.MNU         256
```

A blinking block appears in the bottom-right corner of the LCD. It means the **pager** has paused the listing so you can read one screen at a time. Press `Space` to see the next screen and `Esc` to stop early. Try pressing `Space` once, then `Esc`, and wait for the prompt to return before typing anything else. While the block blinks, the pager consumes the next key you press.

A file name can have a type after a dot. In `TED.COM`, `TED` is the name and `COM` is the type. A `COM` file is a runnable program, started by typing its name alone.

When you type a command, the shell handles built-ins such as `dir`, `cd`, `copy`, `type` and `del` itself. For anything else, Tecos looks for a `.COM` program of that name on the current drive first and then on `C:`. Keeping `SYSTEM` on `C:` means both the shell and every tool stay within reach whether you are working on `WORK`, `STORE` or any other volume.

## Commander

Commander lets you work with files using function keys. The LCD shows one file list at a time and names both volumes along the bottom. At `A:WORK>` enter this command.

```text
cmdr
```

Commander opens on `WORK` and reports `No files`. The bottom row shows both work areas with a right arrow beside the active one. The `~` in this transcript represents that arrow.

```text
 No files


~A:WORK      B:STORE
```

Press `Tab` to move the arrow to `B:STORE`, then press `F10` to leave Commander. You return to `A:WORK>`, where you started. Switching panels leaves the shell drive alone.

Tecos found `CMDR.COM` on `C:`. You started it on `A:`, so it opened the file list for `WORK`.

## Help at the prompt

Typing `help` opens a scrollable list of topics:

```text
help
```

Press `Down` twice to highlight `CD Volumes`, then `Enter` to open it. Use `Down` and `Up` to read through the topic, press `Esc` to return to the topic list and press `Esc` or `F10` to return to the prompt. You can also jump straight to a topic by naming it: `help cd` opens `CD Volumes` directly, and `Esc` or `F10` returns you to the prompt.

## Exercise

Switch to `B:` and start Commander from there, then leave it with `F10`. Before typing anything else, predict which volume a plain `dir` will list. Run `dir` and check the prompt when the listing finishes.

You should see `B:STORE>`. You started Commander on `B:` and left without running a command or changing drives. Type `a:` to return to `A:WORK>` for the next chapter.
