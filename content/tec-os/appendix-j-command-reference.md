---
title: J. Command reference
parent: Tecos
nav_order: 110
nav_group: "Reference"
---

# Appendix J. Command reference

<!-- Command reference checked against Tecos 414d3e41 and starter 135. -->

At `A:WORK>`, type `cd` to see the volumes on the card or `help`
to look up a command. To find a file on another drive, include the
drive in the command. For example, `dir c:*.com` lists programs on
SYSTEM and leaves you on WORK.

## The shell and the ROM prompt

On starter 135 the ROM loads `C:SHELL.COM`. The shell runs as a
transient program and takes no resident service pages. At cold startup
it reads `C:STARTUP.CMD` without echoing the commands. The stock file
tries `VDP.SVC`, then `GLCD.SVC`, then runs `WELCOME`. Workbench can
[adjust the display commands](appendix-i-web-page.md#startup-preparation).

A warm boot reloads the selected shell and resumes pending work.
It skips the startup file. Type `WELCOME` to see the version, drive
assignments and available program space again.

`EXIT` abandons the rest of the line and returns to the ROM prompt.
Installed services stay in memory. The prompt still shows the drive
and volume. You can change drives, run programs and separate them
with `!`. The shell supplies the built-in commands, conditional `&`
and scripts. Type `C:SHELL.COM` to start it again.

### Recovery from a missing shell

If the ROM reports `Cannot run SHELL.COM`, it tries to start Commander
from SYSTEM. Use Commander to copy a known good `SHELL.COM` to SYSTEM.
If Commander also fails, the ROM displays a repair command.

On starter 135, first make sure B: holds a working `SHELL.COM`.
At the ROM prompt type `B:SHELL.COM COPY B:SHELL.COM C:`. The first
name runs the good shell for one command. The second names the file
to copy. C: is the destination. If asked to replace an existing file,
check the destination before [confirming](#copy). Reset after the copy
succeeds. On an older card check which drive holds SYSTEM before
copying anything.

## Names and patterns

A file reference has an optional drive, a name of up to eight characters
and an optional type of up to three. A full stop separates the name and type as in `B:NOTES.TXT`. With no drive the reference uses the current drive.
With no type its three stored type bytes are spaces.

Spaces separate arguments. These thirteen characters are rejected inside
name and type fields:

```text
< > , ; : [ ] % | ( ) / \
```

A colon belongs to the optional drive prefix. A full stop or equals sign
ends the current field. A field longer than its limit is rejected.

`?` matches one character, including a padding space. `*` fills the rest of its
field with question marks. Thus `G*.*` is `G???????.???`. Text after a star in
the same field is ignored so `D*X` and `D*` select the same pattern. A short
field is padded with spaces. `????.COM` therefore matches names of up to four
characters with type COM, not every name ending in COM.

`DIR` and `DEL` take patterns. `COPY` and `MOVE` accept a source
pattern when the destination is a drive alone. `TYPE`, a program
name and a named destination each require a single name.

## Command forms

The shell recognises `CD`, `CLS`, `CON`, `COPY`, `DEL`, `DIR`,
`ECHO`, `EXIT`, `MOVE`, `PAUSE`, `SERVICES`, `TYPE`, `UNLOAD` and
`WELCOME`. A built-in takes precedence over a file of the same name.
The shell folds ordinary command words and arguments to upper case.
`ECHO` and `PAUSE` keep the case of their text. The ROM folds the
whole command tail to upper case, including a command passed to
`SHELL.COM` at the recovery prompt.

### Drives and program lookup

A bare drive letter followed by a colon selects that drive. `B:`
takes you to STORE on a fresh starter card. `A:` takes you back to WORK.

For a bare program name the search proceeds in this order.

| Type | Where Tecos looks |
| --- | --- |
| `.COM` | Current drive, then SYSTEM |
| `.SVC` | Current drive, then SYSTEM, with a ready resident service available for reuse |
| `.MN3` | Current drive, then SYSTEM |
| `.CMD` | Current drive only, under the shell |

A `.COM` on SYSTEM takes precedence over a `.CMD` of the same name
on WORK. Include `.cmd` to run the script on WORK.
`NAME.` selects only `NAME.COM`. A drive prefix restricts file lookup
to that drive. If Tecos finds an executable but cannot load it, the
search stops.

At the ROM prompt, `NAME?` indicates a refused command. In the shell,
check the usage line for an operand error. A message ending in
`not found` means the search failed. For `Cannot run`, check the type
and contents of the named file.

### CD

| Command | Effect |
| --- | --- |
| `CD` | List the card's volumes in order, with sizes and drive assignments |
| `CD B:` | Show the volume and size on B: |
| `CD ASM` | Put ASM on the current drive |
| `CD B:BASIC` | Put BASIC on B: and keep the current drive selected |

A: and B: can each hold a 2 MiB or 8 MiB volume. C: holds SYSTEM.
Changing a volume leaves its files intact. To release a volume, put
another one on its drive. A volume can be on only one drive at a time.
If `CD` reports that BASIC is on B:, type `B:` to use it there.

Selecting the volume already on a drive does nothing. If a change
fails, check the drive with `cd b:` for B: or `cd a:` for A:.
A failure before the change leaves the old volume in place. A read
error while selecting the new volume can occur after the change.
A running script cannot change the volume on the drive holding its file.

### DIR and TYPE

`DIR [pattern]` lists visible files with their sizes, then gives the
count, total bytes and free space. `DIR B:` lists B: from any drive.
An empty listing still gives the free space. The four-line LCD uses
shorter summary labels. Sizes count 128-byte records through the last
logical record, including padding and any gaps in a sparse file.

`DIR /W [pattern]` fits as many names as possible on each row and
omits the summary. An empty wide listing gives `No matches`.

`TYPE file` displays text up to Ctrl+Z or the end of the file.
Both commands pause at a screenful. Look for `[more]` on the serial
terminal or a marker in the bottom right corner on the other displays.
Press Space to continue, Esc or Q to stop the listing or Ctrl+C to
stop the listing and abandon the rest of the command line.

### COPY

`COPY source destination` requires both operands. On a fresh starter
card, type `CD ASM` on A: before trying these examples.

| Command | Effect |
| --- | --- |
| `COPY SAMPLE.ASM B:` | Copy one file to STORE under its original name |
| `COPY SAMPLE.ASM B:TRIAL.ASM` | Give the copy a different name |
| `COPY *.ASM B:` | Copy all matching files under their original names |

A destination such as `B:.TXT` lacks a name. Supply the full name or
just `B:`. A file cannot replace itself. Each successful transfer
reports the destination and decimal byte count including record padding.

**Patterns can include hidden files.** `COPY`, `MOVE` and `DEL` collect
the matching names before they start. `DIR` omits files with the system
attribute, so its listing can be shorter than the set the command acts on.

When a writable destination exists, the shell asks before replacing it.
Release any held key first. If you tried the first copy above and
then `copy *.asm b:`, the pattern includes `SAMPLE.ASM` again.
Press `N` to keep the copy already on B: and continue.

| Answer | Matrix keyboard | Serial terminal |
| --- | --- | --- |
| Replace this file | Enter | Y at the first `>`, then Enter at the second |
| Skip this file | N | N |
| Replace this file and all later matches | A | A, offered only when a pattern matches several files |
| Stop and keep the changes already made | Esc | Esc |

On a serial terminal, wait for each `>` before typing. The shell discards
anything that arrives earlier and shows the question again. Any other key
at the second `>` also returns to the question.

A replacement copy needs room for both versions at once. If the
directory or volume fills during the copy, the shell discards the
incomplete copy and keeps the old target. If the card keeps refusing
writes, inspect any temporary files such as `SHELL000.TMP` and
`SHELL000.BAK` before retrying.

### MOVE

`MOVE source destination` renames a file on the same volume.
For example, `MOVE B:TRIAL.ASM B:TEST.ASM` changes the name on B:.
Include both drive prefixes when B: is not the current drive.

Across drives, `MOVE B:TEST.ASM A:` copies the file and closes the
destination before deleting the source. If deletion fails, both copies
remain. A read-only file can be copied. It cannot be moved, replaced
or deleted. The same restrictions apply to the running script.

### DEL

`DEL pattern` asks once before deleting any matches, even for a
single file. Check the drive and the name or count. On the matrix
keyboard, press a fresh Enter to delete or Esc to cancel. On a serial
terminal, press Y at the first `>` and Enter at the second. Esc cancels
at either one. For example, `DEL B:TRIAL.ASM` names one disposable copy.
If the count surprises you, cancel and use a more specific name. A failure stops the batch. The shell reports how many
files it deleted and how many remain.

With no matches there is no question. At the prompt this counts as
failure. In a script `No matches` lets optional cleanup continue.

### CLS, ECHO and PAUSE

`CLS` clears the screen. `ECHO text` prints the text. `PAUSE text`
displays the text and waits for a key. With no text it displays
`[more]`. Esc signals failure. Ctrl+C also drops the rest of the line.

### CON

`CON` shows the current console. Use `CON LCD` for the character LCD,
`CON GLCD` for the graphics LCD or `CON TTY` for the serial terminal.
`CON VDP 32`, `CON VDP 40` and `CON VDP 80` select the VDP width.

`CRT` selects the VDP. `UC1` uses the graphics LCD or the character
LCD. `BAT` reads from serial and discards output. To see a prompt
again from BAT, type `con tty` on the serial terminal and press Enter. A device name may
end in a colon. Only `CRT` and `VDP` take a width. The shell can load
the VDP and GLCD services from SYSTEM when first needed.

### Resident services

`SERVICES` lists installed services newest first, with their sizes
in 256-byte pages. `UNLOAD` removes the newest service. Check the
list before removing one.

`MON3.SVC` installs the MON-3 service. `LIVE.SVC` also enters the
application when installed. A unique, ready service with an entry
record can start again without rereading its file. See
[Appendix H](appendix-h-service-file-format.md#the-execution-record).

## Programs on the starter card

The programs on SYSTEM are available while you work on A: or B:.
`CMDR` opens Commander. `TED` starts the text editor and `TAS` runs
the assembler. TED records the project's `.ASM` root in `TED.SES`.
F9 builds the root. F5 builds it before running the result with an
empty command tail.

For the MON-3 example, select A: and type `CD ASM`. Assemble the
source with `TAS HELLO3 HELLO3.MN3`. Install `MON3.SVC` and type
`HELLO3`. Tecos loads the image at `4000h`. If you see
`MON3 unavailable`, check `SERVICES`. A matching `.MN3` file takes
precedence over a script even when MON-3 is unavailable.

On ASM, `LIVE HELLO` opens the supplied `HELLO.COM` and `HELLO.TBG`
project. On the BASIC volume, try `BASIC TIMES` and press F5 to run it. SYSTEM holds
the interpreter `BASIC.COM`, the compiler `BASC.COM` and its runtime
`BASC.RTL`. See the [BASIC](../basic/index.md) and
[BASC](../basc/index.md) manuals.

## Several commands

A line holds up to 127 characters. Enter, Ctrl+J or filling the line
ends input. Left and Right move the cursor. Backspace and Delete remove
the preceding character. Up recalls an older command and Down a newer
one. Ctrl+C on an empty line warm boots. Once you have typed text the
line editor ignores Ctrl+C.

| Typed at the shell prompt | When the second command runs |
| --- | --- |
| `TAS X !TED X.ASM` | Even if assembly fails |
| `TAS X &X` | Only if assembly succeeds |

`!` always separates commands. An `&` within a word is text. Use a
space or tab before a conditional `&`. Adjacent separators count as
one, and any `!` makes the group unconditional. A leading `&` gives
the usage message `command &command`.

The shell tests the result returned through BDOS function 108.
`FF00h` through `FFFEh` indicate failure. A skipped command leaves the
result unchanged. In `A &B &C`, failure of A skips both B and C.
In `A &B !C`, C still runs. A new typed line starts independently.
See [Results and command chains](13-results-and-command-chains.md).

## Scripts

Type `C:STARTUP.CMD` to run the starter's startup file as an ordinary
script. At `A:WORK>`, typing `STARTUP.CMD` alone looks on WORK.
The shell ignores arguments after the script name. It finishes the
other pieces on the calling line before reading the first script line.
For example, `DEMO.CMD !ECHO Ready` prints the message before the
commands in `DEMO.CMD` run.

The shell reads 128-byte records until Ctrl+Z, a zero byte or the
end of the file. CR, LF and CR LF end a line. The shell keeps the
first 127 characters of each line. Put `;` in the first column for a
comment. Blank lines and lines containing only blanks and `!` are
skipped. Outside cold startup the shell echoes each piece it runs.

**A failed command stops the entire script.** Even a following `!`
cannot continue it. `Line n failed` counts physical lines from one,
including comments and blank lines. Esc at a replacement or deletion
question stops the script. An attempt to start a second script gives
`Script already open`. Changing the volume holding the running
script gives `Script drive in use`.
