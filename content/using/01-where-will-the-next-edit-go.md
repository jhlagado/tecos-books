---
title: Where will the next edit go?
parent: Using Tecos
nav_order: 1
nav_group: First session
---

# 1. Where will the next edit go?

Under MON 3 a program lives at an address in memory. Under Tecos it lives in a named file on the card, so the first question to settle is where a new file will land. In this chapter you read the prompt, look at an empty work area and find the tools that came with the card.

## The prompt

Put the starter card in and switch on. The startup screen names the Tecos version and mentions `HELP` and `CMDR`, two commands you will meet shortly. The second row shows the volumes on drives `B:` and `C:`. The third shows the available program memory and mentions `CD`, the command that lists volumes. The prompt appears on the last row.

```text
A:WORK>
```

The prompt has two parts. `A:` is a **drive**, a place where Tecos looks for files. `WORK` is a **volume**, a named collection of files on the card. The prompt says that drive `A:` currently shows the volume called `WORK`.

The `>` means Tecos is waiting for a command. A new file goes to the drive in the prompt unless you name another one, so the next edit will go to `WORK`.

## An empty work area

`dir` lists the files on the current drive. Type it and press `Enter`:

```text
dir
```

![The WORK prompt before and after DIR on the 20 by 4 LCD.](/images/sessions/work-dir.svg)

`0 files, 0 B` means `WORK` is empty. The third row shows 2,080,768 bytes free and the fourth row is a new prompt.

This raises a puzzle. `WORK` is empty, yet Tecos found something that knows how to list files. The commands you type must be stored somewhere else.

## Three drives

Tecos has three drives and each has a job.

| Drive | Volume | Use |
| --- | --- | --- |
| `A:` | `WORK` | The files you are working on |
| `B:` | `STORE` | A second work area, used here for backup copies |
| `C:` | `SYSTEM` | The tools |

Type a drive letter and a colon to move to that drive. Go to `B:`, then return:

```text
b:
a:
```

The prompt changes to `B:STORE>` and back to `A:WORK>`. Moving between drives changes where Tecos looks. The files stay where they are.

## The tools on SYSTEM

You can list a drive without moving to it. Give its letter after `dir`:

```text
dir c:
```

The first screen lists `STARTUP.CMD`, `SHELL.COM`, `HELP.COM` and `VOL.COM`, with their sizes in bytes.

A block blinks in the bottom-right corner of the LCD. This is the **pager**. A listing longer than the screen waits there so that you can read it. Press `Space` for the next screen and `Esc` to stop the listing. Press `Space` once now, then `Esc`.

Wait for the prompt before typing another command. While the block is blinking, the pager takes the next key.

Each name has two parts. `TED` in `TED.COM` is the name of the file and `COM` is its type. A `COM` file is a program, and you run it by typing its name alone.

When you type a command, Tecos looks for a program of that name on the current drive and then on `C:`. The tools on `SYSTEM` are therefore available from `WORK`, from `STORE` or from any other volume. `C:` always holds `SYSTEM` so that they stay within reach.

## Commander

`CMDR` is Commander, a program that shows your files on the screen and lets you work on them with keys instead of typed commands. Start it from `A:WORK>`:

```text
cmdr
```

`No files` appears because Commander opened on `WORK`. The bottom row shows both work areas, with a marker beside the active one:

```text
 No files


~A:WORK      B:STORE
```

Press `Tab` to move the marker to `B:STORE`. Hold `Fn` and press `0` to leave. You are back at `A:WORK>`, where you started.

Commander came from `C:` but opened on `A:`. The tool and the work have separate homes, and most of what you do in Tecos follows that pattern.

## Help at the prompt

`help` opens a list of topics:

```text
help
```

Press `Down` twice to select `CD Volumes`, then `Enter` to open it. Use `Down` to read the last line and `Up` to return to the top. Press `Esc` to return to the topic list and `Esc` again to return to the prompt. Try `help cd` to open the same topic directly. From there, `Esc` returns to the prompt.

## Exercise

Move to `B:` and start Commander from there. Leave it with `Fn+0`. Before you type anything else, predict which volume a plain `dir` will list. Then run `dir` and check the prompt when the listing ends.

You should see `B:STORE>`, because leaving a program returns you to the drive you started it from. Type `a:` to go back to `A:WORK>` for the next chapter.

_Checked on the emulated TEC-1G with starter 134, 20 × 4 LCD and matrix keyboard, 28 December 2026._
