---
title: A safe way back
parent: Commander
nav_order: 3
nav_group: Changing files
---

# 3. A safe way back

`STORE` holds a changed program that has never been built, and a few files that have served their purpose. In this chapter you build and run the program from the panel, tidy up and leave with the finished work on `WORK`.

Start with `B:STORE` active and the five files from Chapter 2. If you used TED, you may also see its session file, `TED.SES`. Leave it in place.

## A command from the panel

You can type a shell command without leaving Commander. Begin typing and the bottom row becomes a prompt for the active drive (`B:>` followed by your text and an underscore). Type:

```text
tas samp2
```

Press `Enter`. The panels give way to the command's output. `TAS` reports `SAMP2.COM written`, and because the command produced output Commander prints `[key]` and waits so you can read it. Commands that finish cleanly with no output return to Commander at once.

Press `Space`. The panel refreshes with `NOTES.TXT` current. Scroll down to find the two new files on `STORE`. `SAMP2.COM` is the program and `SAMP2.TBG` holds its symbols for a debugger.

If `TAS` reports an error instead, note the line number and press a key. Correct `SAMP2.ASM` with `F4`, then type the command again.

The prompt takes 39 characters. `Backspace` corrects the line and `Esc` drops it. While you are typing, `Space` puts a space in the command. Everything the [shell](../shell/05-reference.md) accepts will work here, including `!` and `&`.

## Two ways to run a program

Type the program's name as a command:

```text
samp2
```

It writes to the display, lights `123456` on the seven-segment display for about a second and beeps. Look for `Built in Commander.` as the last line before `[key]`.

The new message tells you that TAS used your edited source. Press a key to return to `B:STORE`.

There is a shorter way. Make `SAMP2.COM` current and press `Enter`. The program runs, but Commander returns the moment it ends, with no wait at `[key]`. Use plain `Enter` for a program that waits for you itself, and type the name when you need to read the output.

`Enter` depends on the type of the file. It runs a program or a script. On `SAMP2.ASM` it opens the editor.

Some commands don't bring you back. A script leaves you at the shell prompt when it ends, and so does a program stopped by a disk error or `Ctrl+C`. Type `cmdr` to return.

## A new name

`NOTES.TXT` could describe anything. Make it current and press `F2`. Commander opens a four-row prompt headed `Rename NOTES.TXT`, with `NOTES.TXT_` prefilled on the `to` line, `on B:STORE` on the third row and `Enter OK` and `Esc Cancel` on the fourth.

Press `Backspace` nine times, type `samp2.txt` and press `Enter`. Commander reports `Renamed`.

`F2` won't take a name that is already on the volume. Press it again on `SAMP2.TXT` and change only the type, to `ASM`. The answer is `Exists`, and both files keep their names.

## One deletion

Deleting can't be undone. Make `SPARE.ASM` current, check that no files are marked and press `F8`. Commander opens a four-row question showing `Delete SPARE.ASM`, `on B:STORE`, `1 file` and `Enter yes  Esc no`.

Read the name, the volume and the count. Press `Esc` this time, and check that `SPARE.ASM` is still listed.

Press `F8` again, then confirm with a fresh `Enter`. Commander reports `Deleted` and the file is gone.

With several files marked, the first row gives the count (such as `Delete 2 files`), the second names the volume and the third names the first marked file (`First` followed by its name).

If the volume or the first file is protected, you see `Read-only` straight away. If Commander reaches a protected file later, it stops with that file intact. Files already deleted stay deleted.

If the count is higher than you expect, press `Esc` twice. The first cancels the deletion and the second clears the marks.

## The finished work

The program and its note belong on `WORK`. Press `Tab` to make `A:ASM` active and press `F7`. Press `Ctrl+Left` for the first volume, which is `WORK`, then `Enter`. The panel now shows `A:WORK`.

Press `Tab` to return to `B:STORE`. Mark `SAMP2.COM` and `SAMP2.TXT` with `Space`. Press `Right` to check that the other volume is `A:WORK`, then press `F6`.

`F6` moves files. Commander copies each one, checks the copy and only then deletes the original. The result is `Moved` with `2/2`.

Press `F10` to leave. The prompt reads `B:STORE>`.

## A check from the prompt

Check both directories from `B:STORE>`.

```text
dir a:
dir b:
```

On the four-line LCD, `dir a:` finishes in one go. When the block blinks at the bottom right during `dir b:`, press `Space` to finish the listing. Check the files against this table.

| Drive | Files |
| --- | --- |
| `A:WORK` | `SAMP2.COM`, `SAMP2.TXT` |
| `B:STORE` | `SAMPLE.ASM`, `DIGTONE.INC`, `SAMP2.ASM`, `SAMP2.TBG` |

Press `Space` if a listing waits with a blinking block in the corner. Then run the program from its new home:

```text
a:samp2
```

It should end with `Built in Commander.` again.

## After an interruption

Leave the card in place while the busy mark is flashing. If the power fails during a copy, a save or a move, you may find a file you didn't create, such as `SAMP2.$$$` or `SAMP2.BAK`. Commander writes new contents under a temporary name first, so the leftover may be a complete copy, part of one or the previous version.

Don't delete it yet. Work through these steps:

1. Leave the card unchanged and make an image of it on a PC.
2. Look at both volumes. An interrupted copy leaves its source whole.
3. Inspect text files with `F3`. For a program, compare the bytes with a known good copy before running it.
4. Copy the complete one to another volume and check it there.
5. Remove the leftovers.

The [recovery table](04-reference.md#recovery) explains the words Commander shows when it reports a failure itself.

## Exercise

Start Commander with a file already chosen:

```text
cmdr b: a:samp2.txt
```

Before you press any keys, predict which panel is active, which file is current and where `F5` would send it. Press `Right` to check.

`B:STORE` is on the left and `A:WORK` is on the right and active, with `SAMP2.TXT` current. `F5` would copy it to `B:STORE`. Press `F5`, then `Tab` to switch to `B:STORE`. On starter 134, press `Down` twice from `SAMPLE.ASM` to select `SAMP2.TXT`. If you have extra files, follow the names until the triangle reaches `SAMP2.TXT`. Press `F3` and look for `Old message:` above the copied lines. Press `Esc`, then `F10` to leave.

_Checked against Tecos starter 161 (source) and starter 134 (emulated four-line LCD and matrix keyboard), 29 December 2026._
