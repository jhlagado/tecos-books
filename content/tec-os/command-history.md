---
title: Command history
parent: Tecos
nav_order: 23
nav_group: "Operating system internals"
---

# 23. Command history

Press Up at the prompt to recall the last command. The ROM keeps up
to 95 bytes of history. When a new line would push part of an old one
out of that space, the ROM drops the whole old line. BDOS function 10 supplies
the editing keys, storage and recall in `src/cpm/bdos.asm`. The shell and the ROM's
recovery prompt therefore share one history.

## Lines kept newest first

History occupies `HISTBUF`, 97 bytes at `BC92h–BCF2h`, just below the span that warm
boot clears. The newest line comes first and each line ends with a zero. Two further
zeros after the 95 bytes end the last entry.

Count one byte per character and one for the final zero. For example,
`DIR` takes four bytes. The ROM keeps each line of 1 to 93 characters,
including repeats. Longer lines run but you can’t recall them.

## Lines from the prompt

Only prompt input enters the history. Applications also use function 10, so the
shell and the recovery prompt mark their own read with `HFLAG = FFh`. The mark is
used once. Completing the line reads it and clears it, so later application input
has history disabled.

Abandoning an empty prompt with `^C` goes to warm boot instead. The CCP clears
`HFLAG` before the next command runs.

A typed chain is stored whole, including `!` and `&`. Taking its pieces from the line
buffer stores nothing more. Function 47, script and startup lines never pass through
the marked read. Cold boot clears the history.

Type `CON VDP 40` and then `WELCOME` to show the greeting on the VDP.
Type `con` and press Enter. Press Up and then Enter again. Both
commands appear in lower case because function 10 saves the line
before the shell converts it to capitals.

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --board vdp 'CON VDP 40' WELCOME --screen con $'@start \x1b[A'. Full screen; trailing empty rows omitted. -->
```text
Tecos 0.1
For help, type HELP.
46080 bytes RAM free
A:WORK>con
CON: VDP
A:WORK>con
CON: VDP
A:WORK>
```

## Insertion and the oldest line

`hstKeep` first checks the length. It then moves the existing bytes up by the new
line's length plus one, starting from the far end so that nothing is overwritten
before it is copied. Bytes past the end drop off. The new text and its zero go to the
front.

The move may have cut the oldest surviving line. Its zero was then among the bytes
lost. The last loop works back from the end of the 95 bytes, clearing each one until
it meets a zero. That zero ends the previous whole line. If the move cut nothing, the
last byte is already zero and the loop stops at once.

## Recall in the line buffer

Function 10 reads the arrow keys' escape sequences. Left and Right move within the
line for any program. Up and Down act only while `HFLAG` is set. `HISTPOS` counts
which line is shown: 0 for the one being typed and 1 for the newest.

Each new line starts at 0. Up adds one to `HISTPOS`. At 1 the ROM
reads the first entry in `HISTBUF`. At 2 it skips one entry and reads
the next. An empty entry means there is none that old, so the count returns to its
previous value and the oldest line stays shown. Down subtracts one. At 0 it gives an
empty line.

Recall replaces the text being edited. The old text is erased from the screen, the
entry is copied to the caller's buffer and drawn, and the cursor moves to its end. A
line longer than the buffer is cut to fit. You can edit the recalled line before
Return. The stored copy does not change.

Select `CON VDP 40` first. After two more commands, two presses of Up and Return select CON in this capture:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --board vdp 'CON VDP 40' WELCOME --screen CON 'TYPE C:STARTUP.CMD' $'@start \x1b[A\x1b[A'. Full screen; trailing empty rows omitted. -->
```text
Tecos 0.1
For help, type HELP.
46080 bytes RAM free
A:WORK>CON
CON: VDP
A:WORK>TYPE C:STARTUP.CMD
WELCOME

A:WORK>CON
CON: VDP
A:WORK>
```

`@start` sends its keys together with Return and shell notation `$'\x1b[A'` supplies
the bytes of the Up key.

## Warm boot and reset

Warm boot keeps the history. A normal exit, function 0 and `^C` at an empty prompt all
use it. Here Up after `^C` still recalls CON:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs CON '^C' $'@start \x1b[A'. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>CON
CON: TTY
A:WORK>
A:WORK>CON
CON: TTY
A:WORK>
```

Reset clears the workspace, history included. A recognised reset keeps only the drive
assignments. In this capture Up and Return after reset give an empty line:

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs CON @reset $'@start \x1b[A'. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>
A:WORK>
```

Leaving the shell with EXIT keeps the history, because it belongs to the ROM. Up and
Down recall the same lines at the recovery prompt.
