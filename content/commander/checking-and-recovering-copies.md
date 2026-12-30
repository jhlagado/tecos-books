---
title: Checking and recovering copies
parent: Commander
nav_order: 22
folio: 22
---

# 22. Checking and recovering copies

The edited source on `STORE` is ready to assemble. Commander can run the assembler and the resulting program from the file panel. The final move transfers the program and its accompanying note to `WORK`.

Start with `B:STORE` active and the six files from Chapter 21. Leave TED’s session file, `TED.SES`, in place.

## A command from the panel

Typing a shell command in Commander opens a prompt for the active drive on the bottom row. On drive B the row shows `B:>` followed by the command and an underscore. Enter the following command to assemble the program.

```text
tas samp2
```

Press `Enter`. On success, TAS reports `SAMP2.COM written` and the shell displays `[Press a key]`. The result stays on screen until the next keypress. Commands that finish cleanly with no output return to Commander at once.

Press `Space`. The panel refreshes with `NOTES.TXT` current. Two new files appear below `SAMP2.ASM` on `STORE`. `SAMP2.COM` is the program and `SAMP2.TBG` holds its symbols for a debugger.

If `TAS` reports an error instead, note the line number and press a key. Correct `SAMP2.ASM` with `Fn+4`, then type the command again.

The prompt takes 39 characters. `Backspace` corrects the line and `Esc` drops it. At the command prompt, `Space` puts a space in the command. The prompt accepts the full [shell](../shell/shell-reference.md) syntax, including `!` and `&`.

## Two ways to run a program

The program name is also a shell command.

```text
samp2
```

The program prints `Hello from Tecos.`, `Screen: 20 by 4` and `Built in Commander.` above `[Press a key]`. The last line confirms that TAS assembled the edited source. Press `Space` to return to `B:STORE`.

To run the same program from the file list, press `Ctrl+Left`, then `Down` three times to select `SAMP2.COM`. Press `Enter`. The same three lines appear, followed by `[Press a key]`. Press `Space` to return to the panel.

`Enter` depends on the type of the file. It runs a program or a script. On `SAMP2.ASM` it opens the editor.

A completed script returns to the shell prompt. The same applies to a program stopped by a disk error or `Ctrl+C`. Type `cmdr` to return.

## A new name

Renaming the note to match the program makes the two files easier to identify. Press `Ctrl+Left`, then `Down` once to select `NOTES.TXT`. Press `Fn+2`. Commander opens a four-row prompt headed `Rename NOTES.TXT`, with `NOTES.TXT_` prefilled on the `to` line, `on B:STORE` on the third row and `Enter OK` and `Esc Cancel` on the fourth.

Press `Backspace` nine times, type `samp2.txt` and press `Enter`. Commander reports `Renamed`.

`Fn+2` won't take a name that is already on the volume. Press it again on `SAMP2.TXT` and change only the type, to `ASM`. The answer is `Exists`, and both files keep their names.

## One deletion

Deleting can't be undone. Press `Ctrl+Left`, then `Down` six times to reach `SPARE.ASM`. Check that no files are marked and press `Fn+8`. Commander opens a four-row question showing `Delete SPARE.ASM`, `on B:STORE`, `1 file` and `Enter yes  Esc no`.

Read the name, the volume and the count. Press `Esc` this time. The bottom row says `Cancelled` and covers the current file.

Press `Fn+8` again, check for `Delete SPARE.ASM` and confirm with a fresh `Enter`. Commander reports `Deleted` and the file is gone.

With several files marked, the first row gives the count (such as `Delete 2 files`), the second names the volume and the third names the first marked file (`First` followed by its name).

If the volume or the first file is protected, Commander immediately reports `Read-only`. If Commander reaches a protected file later, it stops with that file intact. Files already deleted stay deleted.

If the count exceeds the number of files intended for deletion, press `Esc` twice. The first cancels the deletion and the second clears the marks.

## The finished work

The program and its note belong on `WORK`. Press `Tab` to make `A:ASM` active and press `Fn+7`. Press `Ctrl+Left` for the first volume, which is `WORK`, then `Enter`. The panel now shows `A:WORK`.

Press `Tab` to return to `B:STORE`. Press `Ctrl+Left`, then `Down` twice to reach `SAMP2.COM`. Press `Space` to mark it. The cursor moves to `SAMP2.TBG`. Press `Down` once to reach `SAMP2.TXT` and `Space` to mark it.

Press `Right` to check that the other volume is `A:WORK`, then press `Fn+6`.

`Fn+6` moves files. Commander copies each one, checks the copy and only then deletes the original. The result is `Moved` with `2/2`.

Press `Fn+0` to leave. The prompt reads `B:STORE>` because the last command ran on B. [The current drive](commander-reference.md#which-drive) shows how to check this with `dir`.

## A check from the prompt

Type `dir a:` and press `Enter`. The listing finishes in one go. Type `dir b:` and press `Enter`. The LCD fills with four names ending with `SAMP2.ASM`. Press `Space` to see `SAMP2.TBG` and the total.

| Drive | Files in directory order | Total |
| --- | --- | --- |
| `A:WORK` | `SAMP2.COM`, `SAMP2.TXT` | `2 files, 512 B` |
| `B:STORE` | `DIGTONE.INC`, `SAMPLE.ASM`, `TED.SES`, `SAMP2.ASM`, `SAMP2.TBG` | `5 files, 12160 B` |

The shell lists the files in a different order from Commander. Run the program from drive A.

```text
a:samp2
```

The output should end with `Built in Commander.` again.

## After an interruption

Leave the card in place while the busy mark is flashing. If the power fails during a copy, a save or a move, the card may contain an extra file such as `SAMP2.$$$` or `SAMP2.BAK`. Commander writes new contents under a temporary name first, so the leftover may be a complete copy, part of one or the previous version.

Keep the file until its contents have been verified.

Switch off the TEC-1G and [save and compare a whole-card image](../tec-os/cards-on-the-pc.md#a-copy-before-a-change) as `check.img` in a new folder. Keep any earlier backup separate. Put the original card aside. [Write the image to a spare card](../tec-os/cards-on-the-pc.md#writing-the-physical-card) of the same size. Use `check.img` in place of `backup.img` for both the write and the comparison. If they match, put the spare in the board and reset it. Use the spare as the working card.

1. Type `cmdr` at the prompt. Check both volumes for the original, the destination and any temporary files.
2. For text, press `Fn+3` and read through to the end. Check the contents against a known good copy. For a program, use the byte comparison below.
3. If no version can be verified as complete, keep all the versions and stop.
4. On the working card, open another volume in the opposite panel. Select the complete file, press `Ctrl+Fn+5` and give the copy an unused name. Leave Commander, wait for the prompt and restart Tecos. Reopen Commander with `cmdr` and check the new copy again as in step 2.
5. Only when the new copy matches, use `Fn+8` to remove the unwanted leftovers on the working card. Keep the original card and the backup intact.

### Comparing programs

Leave Commander, wait for the prompt and switch off. Make a fresh image of the working card. On the computer, use [tecvol get](../tec-os/appendix-f-tecvol.md) to extract the program from the image as `trial.com`. Extract the original from a known good backup as `good.com`. Leave out `--text` to preserve every byte.

In the folder with both files, run `cmp trial.com good.com` on macOS or Linux, or `fc.exe /b trial.com good.com` on Windows. If the files match, `cmp` prints nothing and `fc.exe` reports no differences. If they differ, keep both files.

The [recovery table](commander-reference.md#recovery) explains the words Commander shows when it reports a failure itself.

<a id="exercise"></a>

## Starting Commander with a file selected

The following command starts Commander with a file selected.

```text
cmdr b: a:samp2.txt
```

Press `Right` to display the volumes and check the direction of the `Fn+5` copy.

`B:STORE` is on the left and `A:WORK` is on the right and active, with `SAMP2.TXT` current. `Fn+5` would copy it to `B:STORE`. Press `Fn+5`, then `Tab` to switch to `B:STORE`. From `DIGTONE.INC`, press `Down` three times to select `SAMP2.TXT`. Press `Fn+3` and check for `Old message:` above the copied lines. Press `Esc`, then `Fn+0` to leave.

<!-- Lesson checked against the starter 164 replay on the emulated four-line LCD and matrix keyboard, 29 December 2026. Earlier checks used starter 161 source and starter 134 on the emulated LCD. -->
