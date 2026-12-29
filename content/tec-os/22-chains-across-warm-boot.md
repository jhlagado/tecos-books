---
title: Chains across a warm boot
parent: Tecos
nav_order: 22
nav_group: "Inside Tecos"
---

# 22. Chains across a warm boot

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

In `tas banner &banner`, TAS overwrites the shell in memory. When TAS
finishes, a fresh copy of the shell must find `banner` and check the
build result. The shell saves the line and its position in resident
memory. The ROM records why it loaded the shell in the same area.
[Chapter 13](13-results-and-command-chains.md) explains when the second command runs.

<a id="where-the-line-is-kept"></a>

## Retained command state

Warm boot clears CCP scratch and BDOS state, `BCF3h–BE4Bh`. The handoff area begins
at the next byte and runs to `BEFFh`. Only cold boot clears it. `src/shell.inc`
gives its layout for the shell and `src/ram.asm` gives the same bytes for the ROM:

| Address | Bytes | Contents |
| --- | ---: | --- |
| `BE4Ch` | 1 | Shell state. Bit 0 is set while the shell is selected |
| `BE4Dh` | 1 | Why the ROM loaded the shell, or that a program should run |
| `BE4Eh` | 1 | Origin of the current command: `FFh` for startup, otherwise 0 |
| `BE4Fh` | 1 | Set while a prompt reads a line, to allow history |
| `BE50h` | 1 | Shell loads since a line was last taken or run |
| `BE51h` | 1 | SYSTEM's drive, 1 for A |
| `BE52h` | 2 | Address of the next piece, or zero |
| `BE54h` | 2 | Address of the piece to run |
| `BE58h` | 36 | The open script's FCB |
| `BE7Ch` | 1 | Offset in the script's current record |
| `BE7Dh` | 1 | Script state, or zero when none is open |
| `BE7Eh` | 130 | Line buffer: capacity, count and 128 bytes of text |

A high byte of zero in a piece address means there is none. The return code used by
`&` is separate, in the word that function 108 reads and sets. It also survives warm
boot.

## The line and tail limits

A command line holds up to 127 characters. Typed lines, script lines and function
47 all use the same buffer. A script line longer than 127 is cut there and the rest
is read past.

A name consumes at least a character, leaving at most 126 tail characters.
`PREPPAGE` places the tail at `0081h` and appends zero. At maximum length that zero
occupies `00FFh`. Another character would overwrite the loaded program at `0100h`.

## Shell load reasons

The event byte at `BE4Dh`, `CHPOS` in the ROM's source, has one bit for each reason:

| Bit | Set by | The shell's response |
| ---: | --- | --- |
| 0 | Function 47 | Take the new line in place of the old one |
| 1 | `^C`, a disk error or a failed write | Drop the rest of the line |
| 2 | The ROM found no such program | Try a script of that name, then report `NAME not found` if the script is absent |
| 3 | Cold boot | Open `STARTUP.CMD` |
| 4 | The shell itself | None. The ROM runs the piece at `BE54h` |
| 5 | The ROM refused the file | Report `Cannot run` and the name |
| 6 | A MON-3 program without its service | Report `MON3 unavailable` |

With none set, a command has ended normally and the shell continues.

To start TAS, the shell separates `tas banner` from the rest of the
line, saves the position of the next piece, sets bit 4 and warm boots. The ROM clears the event, loads the
program over the shell and enters it. When the program ends, warm boot runs again
and the ROM loads a new shell, which finds the recorded place. A built-in command
needs no trip through the ROM's loader, but it too ends by continuing at the same
point.

## The next command source

The shell looks for work in this order:

1. The next piece of the current line
2. The next line of the open script, `STARTUP.CMD` included
3. A line typed at the prompt

The shell finishes the current line before reading the next one. It echoes
a typed or function 47 command after a prompt. For an ordinary script you
see each command just before it runs. During startup you see only the
output from those commands. This card’s startup file has three lines:

```sh
printf 'DIR C:*.CMD &TYPE C:STARTUP.CMD\nGLCD.SVC &CD\nCON\n' > startup.cmd
cp dist/starter.img start.img
node tools/tecvol.mjs put start.img C startup.cmd --text --force
```

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card start.img. Complete captured console transcript. -->
```text
Tecos 0.1 for TEC-1G
A: WORK
B: STORE
C: SYSTEM


STARTUP.CMD      128
1 file, 128 bytes
8081408 free on C:SYSTEM

DIR C:*.CMD &TYPE C:STARTUP.CMD
GLCD.SVC &CD
CON





WORK        A: 2 MiB
STORE       B: 2 MiB
SYSTEM      C: 8 MiB
ASM         2 MiB
BASIC       2 MiB
CMDR-SRC    2 MiB
TED-SRC     2 MiB
TAS-SRC     2 MiB
BASIC-SRC   2 MiB
UTIL-SRC    2 MiB
LIVE-SRC    2 MiB
TECOS-SRC   2 MiB

CON: TTY
A:WORK>
```

The three commands visible below the file size are the contents of
`STARTUP.CMD`. You see them because `DIR` succeeded and `TYPE` printed
the file, even though startup runs without echoing commands. This serial board has no
graphics LCD. In a startup line a display driver with no display counts as success,
so CD still runs.

## Finding and taking a piece

A new line first loses any leading blanks and `!`. An empty line needs no command. A
line that begins with `&` would depend on an unrelated result, so the shell refuses
it with `command &command`.

`split` ends the current piece and saves the next position before execution. `!` ends
the piece anywhere. `&` ends it only after a space or tab, and elsewhere it stays as
text. A zero replaces the first blank before the separator. The splitter then skips
the whole following run of blanks, `&` and `!`. Any `!` in the run makes the next
piece unconditional. A run containing only `&` makes it conditional, recorded in bit
5 of the state byte.

`runPart` clears the return code and the load counter. It folds the piece to upper
case, except the text after ECHO and PAUSE. A drive selection, a built-in or a
`.CMD` name runs in the shell. Everything else goes to the ROM as described in
[Chapter 21](21-from-prompt-to-program.md).

Arguments stop at the piece boundary. A loaded program receives its own piece's
tail and none of the later pieces.

## The result before the next piece

The shell tests the old result before it clears it. Function 108 with `DE = FFFFh`
returns the code. `FF00h–FFFEh` mean failure and every other value means success.

A failing code skips a conditional piece without echoing it. The code stays, so
another `&` piece is skipped too. A piece after `!` runs.

All commands share one code. The shell stores zero before each piece and failure for
its own refusals. The ROM stores zero for each piece at its recovery prompt and
`FF00h` when it cannot start a program. A program that leaves the code alone
therefore returns success.

In a script the shell checks for failure before taking the next piece.
A failure stops the script even if `!` follows on the same line. The
shell prints `Line` with its number and `failed`, closes the script
and returns to the prompt.

![The shell tests the previous result for an ampersand continuation. An exclamation mark permits continuation regardless of that result.](/images/tec-os/command-chain.svg)

## Cancellation instead of continuation

`CHDROP` in the BDOS sets event bit 1 and warm boots. The next shell clears the
position, so the rest of the line is dropped. Four things lead there or set the same
bit:

- `^C` on an empty input line ends the program
- `^C` at the pager's pause stops the listing
- The key after a default-mode disk error ends the program. Chapter 20 explains the
  four causes
- Warm boot could not write every waiting block

Function 45 can select a returned error instead. The program then handles the error
itself and its remaining pieces stay available. Warm boot restores the default for
the next program.

Dropping a line leaves its script open, unless the dropped command also set a failure
code. `^C` at PAUSE closes the script. Reset clears the whole area, so no line
survives it.

## A replacement line from function 47

Function 47 lets a program name the next command line. `FNCHAIN` reads the text at
the DMA address twice, first to validate and then to copy.

Validation looks at up to 128 bytes. A zero accepts the line. A CR or LF before it,
or no zero at all, returns `A = FFh` and changes nothing. On acceptance the whole 128
bytes are copied to the line buffer, event bit 0 is set and the program ends through
warm boot. The copy finishes during the call, so the text may lie in memory that the
next program will use.

The new line replaces the old one and all its later pieces. Its first piece runs
whatever the calling program's result was. It may contain separators, and later
pieces follow the rules above. If the warm boot cannot write every waiting block,
the new line is dropped as well.

At the recovery prompt function 47 still works. The ROM cuts the line at `!` but has
no `&` rule.
