---
title: Rebuild TAS on the machine
parent: TAS
nav_order: 3
nav_group: Self-hosting
---

# 3. Rebuild TAS on the machine

The starter card has an assembler on `SYSTEM` and its source on `TAS-SRC`. Build a second assembler from that source. You’ll change one word in its message so you can tell which copy is running before and after installation.

<!-- Tecos 42b5396d, starter 134, 40-column VDP and matrix keyboard. From A:WORK> run the commands below in order on one disposable image. Export before editing. For the cancellation result, change MSG.ASM line 115, build, type install and press Esc at Install? after releasing Enter. -->

Use a [practice copy of a fresh starter card](../workbench/exporting-and-importing-a-card-image.md#a-practice-card) for this chapter. Open the copy in **Cards**, choose **Run in emulator** and check the card name in **Emulator**. The installation exercise changes the assembler on `C:`. Keep your working card separate.

## Building a second assembler

Start at `A:WORK>`. Mount the source volume and read its build instructions. Press `Space` if the listing pauses.

```text
cd a:tas-src
type build.cmd
```

The command in `BUILD.CMD` is `C:TAS TAS TAS.COM`. The first name selects the assembler on `C:`. The second names `TAS.ASM` on the current drive, `A:`. The last tells TAS where to write the program.

Type `build`. Allow about 1 minute 45 seconds at 4 MHz. The command stays on screen while TAS works. Wait for `TAS.COM written` and the prompt. If you see an error, stop here.

<!-- Tecos 9657e636, starter 164, LCD matrix. cd a:tas-src then build, about 412 million cycles from typing the command to the prompt. dir tas.* then install on the unedited volume. -->

Run `dir tas.*`. Look for the source, the new `TAS.COM` and its symbol file, `TAS.TBG`. The directory counts whole 128-byte records. The 94 records of `TAS.COM` occupy 12,032 bytes including padding.

## Running the local copy

Keep `TAS-SRC` on `A:`. The sample and its include file are on the `ASM` volume. Mount it on `B:` and ask the new assembler to build a program there.

```text
cd b:asm
a:tas b:sample b:sampnew.com
b:sampnew
```

Look for `Hello from Tecos.` and the screen dimensions. On the 40-column VDP the size is `40 by 24`. The program is `B:SAMPNEW.COM`. Its symbols are in `B:SAMPLE.TBG`, named after the source.

## Comparing the programs

At `A:TAS-SRC>`, type `install`. Do this before editing the source. The script builds a program called SETUP that compares your new `TAS.COM` with the one on SYSTEM. **If it offers to replace the assembler, press `Esc` and stop.** Check that you used the original source on a fresh practice card.

For identical copies you’ll see `Checking`, then `Nothing to change` and `Line 2 failed`. The last message comes from the script. SETUP declined to install an identical copy, so the shell stopped at line 2. You can go on to make a change.

## A change you can see

At `A:TAS-SRC>`, type `ted msg.asm`. Press `Ctrl+G`, type `115` and press `Enter`. On the `DB` line change only `usage` to `USAGE`. The similar line above it is a comment. Save with `Ctrl+S` and leave TED with `Fn+0`.

Run `build` again. **If the build fails, stop.** An older `TAS.COM` can still be on `A:`. Correct the error and rebuild before continuing.

Type `a:tas` without arguments. Its message should now contain `USAGE`. Type `c:tas` and check that it still says `usage`. Those five letters tell you which copy is running.

## Installing and restoring TAS

`INSTALL.CMD` assembles the installation program, `SETUP.COM`. SETUP installs the existing `A:TAS.COM`. It skips an identical copy with `Nothing to change`, which is why you made the change first.

1. Type `install`. At `Install? (0 same)`, `0 same` means none of the installed files match the replacements. Check the proposed replacement and press `Esc`. You’ll see `Cancelled` followed by `Line 2 failed`. That line of the script stopped because you declined the installation. Run `c:tas` again. You should still see `usage`.
2. Type `install` again. Check the filename, release the keys and press `Enter`. The previous assembler stays on `C:` as `TAS.OLD`.
3. Reset the machine. Type `cd a:tas-src`, then `c:tas`. This time look for `USAGE`.
4. Type `revert` and press `Enter`. Release the key and wait while TAS rebuilds SETUP. At `Swap with .OLD?`, press `Enter` again. Wait for `Swapped`. Run `c:tas` again and check for `usage`.

Keep `SETUP.COM` until you’ve checked the original. If the new assembler can’t build SETUP for `REVERT.CMD`, run `setup /r` on `A:TAS-SRC` to use the existing copy.

After a power cut or `Rename failed`, keep both `.OLD` and `.SWP`. [Export the practice card](../workbench/exporting-and-importing-a-card-image.md#an-export-and-an-import) and import it as a separate copy. Run that copy in the emulator. Type `dir c:tas.*` to see which names remain. If `TAS.COM` is present, run `c:tas` and look for `usage` or `USAGE`. If you can’t identify the running assembler, keep the export and start the exercise again on a fresh practice card. Confirm a pending `.SWP` swap only if you started a revert. Repeating a completed revert swaps the copies back.

## Cleaning up

Once the original is running again, type `clean` on `A:TAS-SRC`. `CLEAN.CMD` removes the local TAS and SETUP programs and their symbol files. Use `dir tas.*` and reopen `MSG.ASM` to check that your sources and the edit remain.

[Chapter 4](directives-operators-limits-and-errors.md) lists the directives, operators, limits and error messages.

In [Editing and debugging with LIVE](../live/index.md) you’ll stop a program between instructions and inspect the registers.
