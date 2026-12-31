---
title: J. Command reference
parent: Tecos
nav_order: 110
nav_group: "Reference"
---

# Appendix J. Command reference

Use the [Shell reference](../shell/shell-reference.md) for command forms,
keys and messages. This appendix explains how the shell parses a name,
selects a program and handles a failure partway through a command.

## The shell and the ROM prompt

The ROM loads `C:SHELL.COM`. The shell runs as a
transient program and takes no resident service pages. At cold startup
it reads `C:STARTUP.CMD` without echoing the commands. The stock file
runs only `WELCOME`. Workbench can
[adjust the display commands](appendix-i-web-page.md#startup-preparation).

A warm boot reloads the selected shell and resumes pending work.
It skips the startup file. Type `WELCOME` to see the Tecos version and available program space again.
Type `CD` to see which volume is on each drive.

`EXIT` abandons the rest of the line and returns to the ROM prompt.
Installed services stay in memory. The prompt still shows the drive
and volume. You can change drives, run programs and separate them
with `!`. The shell supplies the built-in commands, conditional `&`
and scripts. Type `C:SHELL.COM` to start it again.

### Recovery from a missing shell

For `Cannot run SHELL.COM` or `Repair SYSTEM from B`, follow
[Shell recovery](appendix-d-error-messages.md#shell-recovery).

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
`ECHO`, `EXIT`, `MOVE`, `PAUSE`, `SERVICES`, `TYPE`, `UNLOAD`, `VIEW` and
`WELCOME`. A built-in takes precedence over a file of the same name.
The shell folds ordinary command words and arguments to upper case.
`ECHO` and `PAUSE` keep the case of their text. The ROM folds the
whole command tail to upper case, including a command passed to
`SHELL.COM` at the recovery prompt.

### Drives and program lookup

Follow the [shell search order](../shell/shell-reference.md#the-search-order)
when two files share a name. If the service is already loaded, Tecos doesn’t need to read its file.

A COM file on SYSTEM takes precedence over a script of the same name
on WORK. Include `.cmd` to run the script on WORK.
`NAME.` selects only `NAME.COM`. A drive prefix restricts file lookup
to that drive. If Tecos finds an executable but cannot load it, the
search stops.

At the ROM prompt, `NAME?` indicates a refused command. In the shell,
check the usage line for an operand error. A message ending in
`not found` means the search failed. For `Cannot run`, check the type
and contents of the named file.

### CD

See [Drives and volumes](../shell/shell-reference.md#drives-and-volumes) for the forms of `CD`.
Selecting the volume already on a drive does nothing. If a change
fails, check the drive with `cd b:` for B: or `cd a:` for A:.
A failure before the change leaves the old volume in place. A read
error while selecting the new volume can occur after the change.
A running script cannot change the volume on the drive holding its file.

<a id="dir-and-type"></a>

### DIR and VIEW

The four-line LCD uses shorter summary labels. Sizes count 128-byte records through the last
logical record, including padding and any gaps in a sparse file.

At a prompt on the LCD, graphics LCD or video display, `DIR` opens a
list of files. Enter on the heading opens the volume list. On a file,
Enter offers the command for editing and Ctrl+Enter runs it directly.
Programs and scripts run by name. Other types use their entry in
`C:TECOS.EXT`. A file without an association opens as text. Shift+Enter
offers the drive and filename with the cursor in front. Esc discards
the command and returns to the selected row. Esc in the list returns
to the prompt. Enter on either total leaves the pointer there.

`VIEW file` and its alias `TYPE file` display text up to Ctrl+Z or the end of the file. On a
display it loads up to 16 KB at a time. Enter at `[Enter for more]`
replaces the text with the next part.

Both commands use the [listing keys](../shell/shell-reference.md#keys).
On serial, in scripts and in command chains they print plain text
without stopping.

### COPY

For the source and destination forms see [Files](../shell/shell-reference.md#files).
A destination such as `B:.TXT` lacks a name. Supply the full name or
just `B:`. A file cannot replace itself. Each successful transfer
reports the destination and decimal byte count including record padding.

**Patterns can include hidden files.** `COPY`, `MOVE` and `DEL` collect
the matching names before they start. `DIR` omits files with the system
attribute, so its listing can be shorter than the set the command acts on.

Use the [replacement keys](../shell/shell-reference.md#keys) to accept, skip
or stop. A batch keeps the changes it has already made.

On a serial terminal, wait for each `>` before typing. The shell discards
anything that arrives earlier and shows the question again. Any other key
at the second `>` also returns to the question.

A replacement copy needs room for both versions at once. If the
directory or volume fills during the copy, the shell discards the
incomplete copy and keeps the old target. If the card keeps refusing
writes, inspect any temporary files such as `SHELL000.TMP` and
`SHELL000.BAK` before retrying.

### MOVE

On one volume MOVE changes the directory name without copying data.
Across drives, `MOVE B:TEST.ASM A:` copies the file and closes the
destination before deleting the source. If deletion fails, both copies
remain. A read-only file can be copied. It cannot be moved, replaced
or deleted. The same restrictions apply to the running script.

### DEL

One confirmation covers every match, including hidden files.
Check the count before using the [delete keys](../shell/shell-reference.md#keys).
A failure stops the batch. The shell reports how many files it deleted
and how many remain.

With no matches there is no question. At the prompt this counts as
failure. In a script `No matches` lets optional cleanup continue.

### CLS, ECHO and PAUSE

See [Lines and scripts](../shell/shell-reference.md#lines-and-scripts) for
the command forms. At `PAUSE`, Esc signals failure. Ctrl+C also
drops the rest of the line.

### CON

[Displays and services](../shell/shell-reference.md#displays-and-services) lists the console names and widths.

`CRT` selects the VDP. `UC1` uses the graphics LCD or the character
LCD. `BAT` reads from serial and discards output. To see a prompt
again from BAT, type `con tty` on the serial terminal and press Enter. A device name may
end in a colon. Only `CRT` and `VDP` take a width. The shell can load
the VDP and GLCD services from SYSTEM when first needed.

### Resident services

Use the [shell service commands](../shell/shell-reference.md#displays-and-services) to inspect or remove installed services. The loader releases them in reverse installation order. [Chapter 25](loading-and-removing-services.md) explains when removal can fail.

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
[BASC](../basc/index.md) sections.

## Several commands

Enter, Ctrl+J or filling the 127-byte line ends input. Ctrl+C on an empty
line warm boots. Once you have typed text the line editor ignores Ctrl+C.
`!` separates commands anywhere. Put a space or tab before a
conditional `&`. Inside a word, `&` is text. A group of adjacent
separators counts as one. Any `!` in the group makes the next command
unconditional. A leading `&` gives `command &command`.
[Chapter 22](chains-across-a-warm-boot.md#finding-and-taking-a-piece)
shows how the shell splits the line.

The shell tests the result returned through BDOS function 108.
`FF00h` through `FFFEh` indicate failure. A skipped command leaves the
result unchanged. In `A &B &C`, failure of A skips both B and C.
In `A &B !C`, C still runs. A new typed line starts independently.
See [Results and command chains](results-and-command-chains.md).

## Scripts

Type `C:STARTUP.CMD` to run the starter's startup file as an ordinary
script. At `A:WORK>`, typing `STARTUP.CMD` alone looks on WORK.
The shell ignores arguments after a script name and finishes the
calling line before it reads the script. For example,
`DEMO.CMD ARG !ECHO Ready` prints `Ready` before the first command
in `DEMO.CMD`.

The shell reads 128-byte records until Ctrl+Z, a zero byte or the end
of the file. CR, LF and CR LF each end a line. Only the first 127
characters count. A semicolon in column one marks a comment. The shell
skips blank lines and lines containing only blanks and `!`. Outside
cold startup it echoes each command it runs.

A failed command stops the script, even before a `!` on the same line.
`Line n failed` counts from one, including comments and blank lines.
Esc at a replacement or deletion question stops the script too.
Starting a second script gives `Script already open`. Changing the
volume holding the running script gives `Script drive in use`.

[Chapter 22](chains-across-a-warm-boot.md) explains how the shell
finds its place again after a program ends.
