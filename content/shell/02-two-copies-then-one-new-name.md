---
title: Copying and renaming files
parent: Shell
nav_order: 13
folio: 13
---

# 13. Copying and renaming files

<!-- Tecos 42b5396d, starter 134, emulated 20 × 4 LCD and matrix keyboard. -->

Two files on different volumes can have the same name and different contents. The examples in this chapter create such a pair, identify each file by its output, rename one and copy several files with a single command.

Start at `A:WORK>` with `SAMPLE.ASM` and `DIGTONE.INC` from Chapter 12 and `STORE` on `B:`.

## A second copy

`copy` takes the file to copy first and the destination second. A drive letter alone keeps the same name:

```text
copy sample.asm b:
copy digtone.inc b:
```

The two copies of `SAMPLE.ASM` are now identical. Switch to `B:` and open the copy there in TED.

```text
b:
ted sample.asm
```

1. Press `Ctrl+F`, type `from Tecos` and press `Enter`. The cursor stops on `from` inside the greeting.
2. Type `again ` with a space after it. The greeting now reads `Hello again from Tecos.`
3. Press `Ctrl+S` to save and `Ctrl+Q` to quit.

## The copy that changed

A `dir` listing doesn't distinguish the two files. Both are listed as `SAMPLE.ASM` with 4,480 bytes, because sizes at the prompt are rounded up to a multiple of 128. Building and running each one shows the difference.

At `B:STORE>`, build and run the edited copy:

```text
tas sample
sample
```

`TAS` writes a program called `SAMPLE.COM` beside the source. Running it prints the edited greeting:

```text
Hello again from Tecos.
Screen: 20 by 4
Back to the prompt.
```

On the four-line LCD the greeting wraps onto a second line. By the time the prompt returns, only `os.` is still visible.

The program also writes `Hello from SAMPLE` straight onto the second row of the LCD, shows `123456` on the digits and beeps. That LCD row is replaced as the prompt returns.

Return to `A:` and build the other copy:

```text
a:
tas sample
sample
```

This one prints `Hello from Tecos.` The current drive determined which source `TAS` read and which `SAMPLE.COM` ran.

## A new name

`move` renames a file. Rename the edited source on `B:` before moving it to `A:`, where the name `SAMPLE.ASM` is already in use.

```text
b:
move sample.asm samp2.asm
```

```text
B:SAMP2.ASM
4480 bytes
```

As with `copy`, the existing file comes first. Within a volume `move` only changes the file's name in the directory, so the text is not copied and no extra space is needed.

With another drive as the destination, `move` transfers the file there:

```text
move samp2.asm a:
```

The pattern `samp*.asm` finds files whose names start with `SAMP` and end in `.ASM`. Use it to check both drives:

```text
dir samp*.asm
a:
dir samp*.asm
```

`B:` reports `0 files, 0 B`. `A:` lists both `SAMPLE.ASM` and `SAMP2.ASM`. At `A:WORK>`, enter `tas samp2`. When the build finishes, enter `samp2`. It prints `Hello again from Tecos.`, which confirms that the renamed and moved file contains the edit.

<a id="a-move-that-cant-finish"></a>

## An incomplete move

Moving to another volume takes three steps. Tecos copies the file, closes the copy and only then deletes the original. A failure before the last step leaves the original in place. On a full volume the move ends like this:

```text
B:SAMPLE.ASM
Disk full
```

`dir a:` still lists `SAMPLE.ASM`. The incomplete copy on `B:` has been removed. When the copy succeeds but the original can't be deleted, the message is `Both files remain`.

## Several files at once

A name containing `*` or `?` is a **pattern**. `*` stands for the rest of the name or type and `?` stands for one character. A pattern lets `copy`, `move` and `del` work on several files.

Create a third file whose name also begins with `SAMP`:

```text
copy sample.asm samp1.txt
```

`WORK` now has three files that begin with `SAMP` and hold source text. The pattern `samp*.asm` matches only two of them, because the third has the type `TXT`. Check the names with `dir` before copying:

```text
dir samp*.asm
copy samp*.asm b:
```

```text
B:SAMPLE.ASM
4480 bytes
B:SAMP2.ASM
4480 bytes
```

Tecos reports each file as it is copied. With a pattern the destination is a drive alone, and each copy keeps its own name.

## Files already there

Run the same command a second time. Both files are already on `B:`, so Tecos stops at the first:

```text
B:SAMPLE.ASM
Enter replace
N skip  A all
Esc cancel
```

The top row names the file that would be replaced. Four keys are available:

| Key | Effect |
| --- | --- |
| `Enter` | Replace this file and go on |
| `N` | Keep this file and go on |
| `A` | Replace this file and every later one without asking |
| `Esc` | Stop here |

On a serial terminal, press `Y` at the first `>` and `Enter` at the second to replace the file. `N` and `Esc` work at either `>`. `A` appears only when the command covers several files, and it needs no `Y`.

Press `N`. `SAMPLE.ASM` is kept and the question returns for `SAMP2.ASM`. Press `Esc`.

![The replace question for each file, answered with N and then Esc.](/images/sessions/shell-replace.svg)

`Esc` cancels the rest of the command. Any file already copied stays copied. Run the command once more and press `A`. Both files are replaced with one key press.

Tecos writes the replacement completely before removing the old file. Until then the volume needs room for both.

<a id="exercise"></a>

## A copy under a new name

At `A:WORK>`, enter `copy samp2.asm b:greet.asm`. Check that the destination is `B:GREET.ASM` before confirming. Switch to B with `b:`, then enter `tas greet` followed by `greet`.

The expected output is `Hello again from Tecos.` The output `Hello from Tecos.` means that `SAMPLE.ASM` was copied instead of `SAMP2.ASM`. To correct this, return to `A:` and type `copy samp2.asm b:greet.asm`. Check for `B:GREET.ASM` before confirming. Switch to `B:`, run `tas greet` and then `greet` again. Enter `a:` to return to `A:WORK>`.
