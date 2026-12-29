---
title: A safe way back
parent: Commander
nav_order: 3
nav_group: Changing files
---

# 3. A safe way back

`STORE` holds a changed program that has never been built, and a few files that have served their purpose. In this chapter you build and run the program from the panel, tidy up and leave with the finished work on `WORK`.

Start with `B:STORE` active and the six files from Chapter 2. Leave TED’s session file, `TED.SES`, in place.

## A command from the panel

You can type a shell command without leaving Commander. Begin typing and the bottom row becomes a prompt for the active drive (`B:>` followed by your text and an underscore). Type:

```text
tas samp2
```

Press `Enter`. The panels give way to the command's output. `TAS` reports `SAMP2.COM written`, and because the command produced output Commander prints `[key]` and waits so you can read it. Commands that finish cleanly with no output return to Commander at once.

Press `Space`. The panel refreshes with `NOTES.TXT` current. Look below `SAMP2.ASM` for the two new files on `STORE`. `SAMP2.COM` is the program and `SAMP2.TBG` holds its symbols for a debugger.

If `TAS` reports an error instead, note the line number and press a key. Correct `SAMP2.ASM` with `F4`, then type the command again.

The prompt takes 39 characters. `Backspace` corrects the line and `Esc` drops it. While you are typing, `Space` puts a space in the command. Everything the [shell](../shell/05-reference.md) accepts will work here, including `!` and `&`.

## Two ways to run a program

Type the program's name as a command:

```text
samp2
```

Look for `Hello from Tecos.`, `Screen: 20 by 4` and `Built in Commander.` above `[key]`. The new message tells you that TAS used your edited source. Press `Space` to return to `B:STORE`.

Now run the same program from the file list. Press `Ctrl+Left`, then `Down` three times to select `SAMP2.COM`. Press `Enter`. You’ll see the same three lines and `[key]`. Press `Space` to return to the panel.

`Enter` depends on the type of the file. It runs a program or a script. On `SAMP2.ASM` it opens the editor.

Some commands don't bring you back. A script leaves you at the shell prompt when it ends, and so does a program stopped by a disk error or `Ctrl+C`. Type `cmdr` to return.

## A new name

`NOTES.TXT` could describe anything. Press `Ctrl+Left`, then `Down` once to select it. Press `F2`. Commander opens a four-row prompt headed `Rename NOTES.TXT`, with `NOTES.TXT_` prefilled on the `to` line, `on B:STORE` on the third row and `Enter OK` and `Esc Cancel` on the fourth.

Press `Backspace` nine times, type `samp2.txt` and press `Enter`. Commander reports `Renamed`.

`F2` won't take a name that is already on the volume. Press it again on `SAMP2.TXT` and change only the type, to `ASM`. The answer is `Exists`, and both files keep their names.

## One deletion

Deleting can't be undone. Press `Ctrl+Left`, then `Down` six times to reach `SPARE.ASM`. Check that no files are marked and press `F8`. Commander opens a four-row question showing `Delete SPARE.ASM`, `on B:STORE`, `1 file` and `Enter yes  Esc no`.

Read the name, the volume and the count. Press `Esc` this time. The bottom row says `Cancelled` and covers the current file.

Press `F8` again, check for `Delete SPARE.ASM` and confirm with a fresh `Enter`. Commander reports `Deleted` and the file is gone.

With several files marked, the first row gives the count (such as `Delete 2 files`), the second names the volume and the third names the first marked file (`First` followed by its name).

If the volume or the first file is protected, you see `Read-only` straight away. If Commander reaches a protected file later, it stops with that file intact. Files already deleted stay deleted.

If the count is higher than you expect, press `Esc` twice. The first cancels the deletion and the second clears the marks.

## The finished work

The program and its note belong on `WORK`. Press `Tab` to make `A:ASM` active and press `F7`. Press `Ctrl+Left` for the first volume, which is `WORK`, then `Enter`. The panel now shows `A:WORK`.

Press `Tab` to return to `B:STORE`. Press `Ctrl+Left`, then `Down` twice to reach `SAMP2.COM`. Press `Space` to mark it. The cursor moves to `SAMP2.TBG`. Press `Down` once to reach `SAMP2.TXT` and `Space` to mark it.

Press `Right` to check that the other volume is `A:WORK`, then press `F6`.

`F6` moves files. Commander copies each one, checks the copy and only then deletes the original. The result is `Moved` with `2/2`.

Press `F10` to leave. The prompt reads `B:STORE>` because you ran a command on B. [Which drive?](04-reference.md#which-drive) shows how to check this with `dir`.

## A check from the prompt

Type `dir a:` and press `Enter`. The listing finishes in one go. Type `dir b:` and press `Enter`. The LCD fills with four names ending with `SAMP2.ASM`. Press `Space` to see `SAMP2.TBG` and the total.

| Drive | Files in directory order | Total |
| --- | --- | --- |
| `A:WORK` | `SAMP2.COM`, `SAMP2.TXT` | `2 files, 512 B` |
| `B:STORE` | `DIGTONE.INC`, `SAMPLE.ASM`, `TED.SES`, `SAMP2.ASM`, `SAMP2.TBG` | `5 files, 12160 B` |

The shell lists the files in a different order from Commander. Run the program from its new home.

```text
a:samp2
```

It should end with `Built in Commander.` again.

## After an interruption

Leave the card in place while the busy mark is flashing. If the power fails during a copy, a save or a move, you may find a file you didn't create, such as `SAMP2.$$$` or `SAMP2.BAK`. Commander writes new contents under a temporary name first, so the leftover may be a complete copy, part of one or the previous version.

Keep the file until you know what it contains.

On a board, [save and compare a whole-card image](../tec-os/06-cards-on-the-pc.md#a-copy-before-a-change) as `check.img` in a new folder. Keep any earlier backup separate. Put the original card aside. [Write the image to a spare card](../tec-os/06-cards-on-the-pc.md#writing-the-physical-card) of the same size. Use `check.img` in place of `backup.img` for both the write and the comparison. If they match, put the spare in the board and reset it. Use the spare as your working card.

In Workbench, [export the card image](../workbench/02-what-travels-in-an-image.md#an-export-and-an-import). Save it as `check.img` in a new folder and keep it unchanged. Choose **Cards → Import image…**, select the download and choose **Run in emulator** on the new entry.

1. Type `cmdr` at the prompt. Look on both volumes for the original, the destination and any temporary files.
2. For text, press `F3` and read through to the end. Check the contents against a copy you trust. For a program, use the byte comparison below.
3. If you can’t identify a complete file, keep all the versions and stop.
4. On your working card, open another volume in the opposite panel. Select the complete file, press `Ctrl+F5` and give the copy an unused name. Leave Commander, wait for the prompt and restart Tecos. Reopen Commander with `cmdr` and check the new copy again as in step 2.
5. Only when the new copy matches, use `F8` to remove the unwanted leftovers on the working card. Keep the original card and the backup intact.

### Comparing programs

On a board, leave Commander and wait for the prompt. Save and compare a fresh image of the working card under a different name each time you check a program. In Workbench, import that image. Workbench reads only the Tecos container described in the header. It rejects a truncated container. If you can’t import it or don’t have enough browser storage, keep every version and stop.

In **Cards**, select the program on its volume and choose **Download**. For comparison, use the original program or a known good copy from a backup made before the interruption. Save them in a new folder as `trial.com` and `good.com`. In that folder run `cmp trial.com good.com` on macOS or Linux, or `fc.exe /b trial.com good.com` on Windows. A match gives no output from `cmp` or a report of no differences from `fc.exe`. On a board, return the working card to the board and reset it. Type `cmdr` to continue.

The [recovery table](04-reference.md#recovery) explains the words Commander shows when it reports a failure itself.

## Exercise

Start Commander with a file already chosen:

```text
cmdr b: a:samp2.txt
```

Before you press any keys, predict which panel is active, which file is current and where `F5` would send it. Press `Right` to check.

`B:STORE` is on the left and `A:WORK` is on the right and active, with `SAMP2.TXT` current. `F5` would copy it to `B:STORE`. Press `F5`, then `Tab` to switch to `B:STORE`. From `DIGTONE.INC`, press `Down` three times to select `SAMP2.TXT`. Press `F3` and look for `Old message:` above the copied lines. Press `Esc`, then `F10` to leave.

<!-- Lesson checked against the starter 164 replay on the emulated four-line LCD and matrix keyboard, 29 December 2026. Earlier checks used starter 161 source and starter 134 on the emulated LCD. -->
