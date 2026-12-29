---
title: Program files, HEX output and bytes
parent: TAS
nav_order: 1
nav_group: Building programs
---

# 1. Program files, HEX output and bytes

<!-- Tecos 42b5396d, starter 134, 20 × 4 LCD and matrix keyboard. Text exercises only. The VDP figures have separate capture records. -->

When you type `tas sample` at the Tecos prompt, the assembler reads your text file and writes machine code to disk. In this chapter you check which files TAS creates, trace a single character from source to one exact byte offset in the output and build non-`.COM` outputs including Intel HEX and a MON-3 binary.

## From SAMPLE.ASM to SAMPLE.COM and SAMPLE.TBG

Start at `A:WORK>` with a fresh starter card. On the four-line LCD, `cd` fills three screens. Press `Space` at each pause until the prompt returns. Mount `ASM` on `B:` and copy `SAMPLE.ASM` and its include file `DIGTONE.INC` onto `A:WORK`:

```text
cd
cd b:asm
copy b:sample.asm a:
copy b:digtone.inc a:
dir
```

`dir` shows only the two source files:

```text
SAMPLE.ASM      4480
DIGTONE.INC     1024
2 files, 5504 B
2068480 free
```

`SAMPLE.ASM` ends with `%INCLUDE "DIGTONE.INC"`. TAS looks for includes on the drive holding the main source file. Keep `DIGTONE.INC` beside `SAMPLE.ASM`, even when you run TAS from another drive.

Now assemble `SAMPLE.ASM` and check `dir` again. On the LCD, press `Space` after the four filenames to see the totals.

```text
tas sample
dir
```

TAS defaults the input extension to `.ASM` and the output extension to `.COM`, prints `SAMPLE.COM written` and writes two files beside the source:

```text
SAMPLE.ASM      4480
DIGTONE.INC     1024
SAMPLE.TBG      2048
SAMPLE.COM       384
4 files, 7936 B
2060288 free
```

`SAMPLE.COM` is the executable program starting at `0100h` (384 bytes on disk in 128-byte CP/M records). `SAMPLE.TBG` is the version-4 symbol and statement file read by `LIVE`. During assembly TAS stages output under temporary work files (`SAMPLE.$$O`, `SAMPLE.$$D` and `SAMPLE.$$S`) and renames or removes them automatically when assembly succeeds.

Run `sample` from `A:WORK>`:

```text
sample
```

On a 40-column VDP display the program prints:

```text
Hello from Tecos.
Screen: 40 by 24
Back to the prompt.
```

At the same time it writes `Hello from SAMPLE` to row 2 of the LCD, scans `123456` on the seven-segment display and sounds a short tone.

![Assembling SAMPLE.ASM with TAS and running SAMPLE on a 40-column VDP display.](/images/sessions/tas-sample.svg)

## Predicting one changed byte

To see how source text maps directly to machine-code bytes, use TED to write `ONE.ASM` on `A:WORK`. The first line sets the origin. The four instructions that follow produce eight bytes.

```asm
  ORG $0100
  ld e,'A'
  ld c,2
  call 5
  ret
```

Before assembling, count the bytes from `ORG $0100`:

- `ld e,'A'` encodes as two bytes: opcode `1Eh` at `0100h` and the ASCII value of `'A'` (`41h`) at `0101h`.
- `ld c,2` encodes as `0Eh 02h` at `0102h` and `0103h`.
- `call 5` encodes as `CDh 05h 00h` at `0104h` to `0106h`.
- `ret` encodes as `C9h` at `0107h`.

The whole program is 8 bytes long (one 128-byte CP/M record on disk). Assemble and run it, then emit an Intel HEX copy so you can read the exact bytes at the prompt:

```text
tas one
one
tas one one.hex
type one.hex
```

`one` prints `A`, and `type one.hex` prints:

```text
:080100001E410E02CD0500C9ED
:00000001FF
```

Read the first record left to right: `:08` is the byte count (8), `0100` is the load address, `00` is the data-record type, `1E410E02CD0500C9` are the eight instruction bytes you predicted and `ED` is the record checksum. `:00000001FF` marks the end of the file.

Now predict what changes if you replace `'A'` with `'B'` (`$42`). Byte `0101h` should move from `41` to `42`, the checksum should drop by one from `ED` to `EC` and every other byte should stay identical.

Copy `ONE.ASM` to `ONEB.ASM` (or edit `ONE.ASM`), change `'A'` to `'B'`, assemble to Intel HEX and inspect it:

```text
tas oneb oneb.hex
type oneb.hex
```

The output confirms the prediction:

```text
:080100001E420E02CD0500C9EC
:00000001FF
```

In this example you saw two TAS literal forms: `$0100` for hexadecimal and `'A'` for a character constant. TAS also accepts trailing `h` for hexadecimal when preceded by a digit (`041h`, because `FFh` without a leading digit is a symbol name), `%01000001` or `01000001b` for binary and escapes such as `\r`, `\n`, `\t` and `\xHH` inside quotes.

![Intel HEX output for ONE.ASM and ONEB.ASM showing the single byte change from 41 to 42 at 0101h.](/images/sessions/tas-one-hex.svg)

## Flat outputs, comments in TBG and other origins

A `.COM` file on Tecos must start at `0100h`. Copy `M3DEMO.ASM` (a MON-3 LCD program whose `ORG` is `$4000`) from `B:` onto `A:WORK` and try assembling it without a second filename:

```text
copy b:m3demo.asm a:
tas m3demo
```

TAS refuses the build. On the four-line LCD the start of a long message can scroll out of view. Here is the full diagnostic.

```text
M3DEMO.ASM:18:1: COM output selected. COM must start at 0100H.
```

Supply an explicit output filename with a non-`.COM` extension to build a flat binary at `$4000`:

```text
tas m3demo m3demo.mn3
```

TAS prints `M3DEMO.MN3 written` and creates `M3DEMO.MN3` alongside `M3DEMO.TBG`. Any output extension other than `.COM`, `.SVC` (relocatable Tecos driver) or `.HEX` (Intel HEX) produces a flat image at its first `ORG`. TAS reserves `.TBG` and any extension starting with `$` and refuses them on input or output.

By default `TAS` records statements and symbols in `.TBG` without comments or blank lines. Add `/C` on the command line when you want `LIVE` or `LIVEX` to preserve comments and blank lines in the `.TBG` file:

```text
tas sample /c
dir sample.tbg
```

Compare the size with the first listing. The comments and blank lines in `SAMPLE.ASM` bring `SAMPLE.TBG` from 2,048 to 5,504 bytes. The program in `SAMPLE.COM` stays byte for byte the same.

With one output byte verified and multiple output formats working, continue to [Chapter 2](02-where-does-a-label-point.md) to trace how TAS resolves labels, relative branches and build-time conditions in a single pass.
