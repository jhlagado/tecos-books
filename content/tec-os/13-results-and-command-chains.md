---
title: Results and command chains
parent: Tecos
nav_order: 13
nav_group: "Writing programs"
---

# 13. Results and command chains

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

Use `tas banner &banner` to run BANNER only after a successful build.
Use `tas banner !ted banner.asm` to reopen the source even if the
build fails. `SHELL.COM` interprets both separators. The
ROM prompt that remains without it accepts `!` between programs but has no
conditional form.

## Several commands on one line

An exclamation mark, `!`, joins commands unconditionally. The shell prints a
prompt and echoes each later command before running it. This is CP/M 3's
command-chain form. The first captured line runs two commands and the second
includes empty pieces:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs 'DIR C:*.CMD!TYPE C:STARTUP.CMD' 'dir!!  ! dir b:!'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>DIR C:*.CMD!TYPE C:STARTUP.CMD
STARTUP.CMD      128
1 file, 128 bytes
8081408 free on C:SYSTEM
A:WORK>TYPE C:STARTUP.CMD
VDP.SVC
GLCD.SVC
WELCOME

A:WORK>dir!!  ! dir b:!
0 files, 0 bytes
2080768 free on A:WORK
A:WORK>dir b:
0 files, 0 bytes
2080768 free on B:STORE
A:WORK>
```

Each part of a command line is a *piece*. The shell skips empty
pieces and pieces containing only spaces. In `dir!!  ! dir b:!` only
`dir` and `dir b:` run. A line of spaces and `!` runs nothing. The shell echoes later pieces as typed
before capitalising them. The displayed `dir b:` therefore executes as
`DIR B:`.

Each piece executes as a complete command. A drive change carries
into later pieces. Here `B:` makes B current before COPY creates `NOTES.TXT`:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs 'B:!COPY C:STARTUP.CMD NOTES.TXT!DIR'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:!COPY C:STARTUP.CMD NOTES.TXT!DIR
B:STORE>COPY C:STARTUP.CMD NOTES.TXT
B:NOTES.TXT
128 bytes
B:STORE>DIR
NOTES.TXT        128
1 file, 128 bytes
2076672 free on B:STORE
B:STORE>
```

Only the current piece's tail reaches a program. Spaces immediately before a
separator are excluded. An argument cannot include `!` because it always
separates pieces. An ordinary program exit leaves the later pieces available.

A full line may contain 127 characters. That fits 32 three-letter commands
with 31 separators. History stores a typed chain of up to 93 characters once in
its original form and Up recalls the whole line. A longer line is not kept.
Script and startup lines can contain chains too. Their pieces finish before the next file
line begins.

## Conditional pieces

An ampersand after a space, `&`, makes the next piece conditional on success.
Failure skips that piece without echoing it. Skipping preserves the failure
result so another `&` also skips. On a typed line a following `!` runs the next command even after
failure. In a script, failure stops the script before the next piece.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs 'NOSUCH &DIR C:*.CMD !DIR C:*.RTL' 'DIR C:*.RTL &DIR C:*.CMD' 'NOSUCH &DIR C:*.CMD &DIR C:*.RTL'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>NOSUCH &DIR C:*.CMD !DIR C:*.RTL
NOSUCH not found

A:WORK>DIR C:*.RTL
BASC.RTL       15744
1 file, 15744 bytes
8081408 free on C:SYSTEM
A:WORK>DIR C:*.RTL &DIR C:*.CMD
BASC.RTL       15744
1 file, 15744 bytes
8081408 free on C:SYSTEM
A:WORK>DIR C:*.CMD
STARTUP.CMD      128
1 file, 128 bytes
8081408 free on C:SYSTEM
A:WORK>NOSUCH &DIR C:*.CMD &DIR C:*.RTL
NOSUCH not found

A:WORK>
```

On the first line `NOSUCH` fails. The shell skips `DIR C:*.CMD`
but runs `DIR C:*.RTL` because it follows `!`. On the second line
the first `DIR` succeeds, so the second runs too. On the last line
both listings depend on success and neither runs.

The shell treats `&` as a separator only after a space, tab or another
separator. Within a word it stays literal. `OK&TYPE` is therefore a single
name and a tail such as `/M:&HE000` reaches its program intact. In a separator
run any `!` makes continuation unconditional. A run containing only `&`
remains conditional.

A new line starts independently of the preceding result. It cannot begin with
`&` because that would depend on the previous line. The shell rejects such a
line in full and prints the form it expects. Tecos also omits CP/M 3's `:` conditional prefix and rejects a first
piece beginning with `:`:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs '&DIR *.CMD' ':DIR *.CMD'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>&DIR *.CMD
command &command

A:WORK>:DIR *.CMD
Cannot run
:DIR
A:WORK>
```

The conditional test uses a result code rather than displayed text. Built-ins
report their own failure but your program must set a return code. Chapter 10's
`SHOW NOSUCH.TXT` prints `No such file` without setting failure so a following
`&` piece still runs.

## The return code

BDOS function 108 reads or sets the 16-bit return code using CP/M 3's
convention. `FF00h–FFFEh` mean failure and all other values mean success. With
`DE = FFFFh` it reads the code into `HL`. Every other DE value sets it. The
read selector prevents setting `FFFFh` itself, although the shell classifies
that value as success.

The shell reads function 108 before deciding on an `&` piece. As each command
is taken the ROM processor clears the code to 0. A program therefore starts
with 0. A successful built-in leaves it unchanged, as does a CP/M 2.2 program
using no return-code call. Reset clears it too.

A command that fails sets `FF00h`. That covers missing programs, load failures,
rejected service installations, wrong operands and errors from COPY, MOVE and
DEL. Pressing Esc at a question counts as failure too. In the startup file, a
display driver that finds no display counts as success.
[Appendix J](appendix-j-command-reference.md) gives the result of each
command.

## A program that reports failure

EXISTS turns a file-open result into a command result. It opens the default
FCB at `005Ch` using Chapter 10's file calls:

```asm
; EXISTS: a failure, return code FF00h, when the file named on the command
; line isn't there.
BDOS    EQU     $0005

        ORG     $0100
        LD      DE,$005C        ; the FCB the CCP filled from the tail
        LD      C,15            ; BDOS function 15: open the file
        CALL    BDOS
        INC     A               ; A = FFh: no such file
        RET     NZ              ; it is there: the code stays 0
        LD      DE,$FF00        ; a failure
        LD      C,108           ; BDOS function 108: set the return code
        CALL    BDOS
        RET
```

Open returns `FFh` for a missing file. `INC A` turns that into zero. `RET NZ`
therefore exits on a successful open with the initial code still 0. A missing
file instead causes function 108 to set `FF00h`. EXISTS prints no text on
either path.

Save this listing as `exists.asm` and the RUN listing below as `run.asm`.
Start with a fresh image so `NOTES.TXT` from the earlier example won’t
already be on B:. Copy both sources to B: for TAS to assemble.

```sh
cp dist/starter.img chain.img
node tools/tecvol.mjs put chain.img B exists.asm --text
node tools/tecvol.mjs put chain.img B run.asm --text
```

At `B:STORE>`, `TAS EXISTS` and `TAS RUN` create `EXISTS.COM` and
`RUN.COM`. The chain `EXISTS NOTES.TXT &TYPE NOTES.TXT &DIR *.COM` displays
and lists only when the file exists. The capture repeats it before and after
COPY creates the file:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card chain.img B: 'TAS EXISTS' 'TAS RUN' 'EXISTS NOTES.TXT &TYPE NOTES.TXT &DIR *.COM' 'COPY C:STARTUP.CMD NOTES.TXT' 'EXISTS NOTES.TXT &TYPE NOTES.TXT &DIR *.COM' 'EXISTS NONE.TXT !DIR *.COM' 'EXISTS NONE.TXT &DIR *.COM !CD B: &DIR *.COM'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS EXISTS
EXISTS.COM written

B:STORE>TAS RUN
RUN.COM written

B:STORE>EXISTS NOTES.TXT &TYPE NOTES.TXT &DIR *.COM

B:STORE>COPY C:STARTUP.CMD NOTES.TXT
B:NOTES.TXT
128 bytes
B:STORE>EXISTS NOTES.TXT &TYPE NOTES.TXT &DIR *.COM

B:STORE>TYPE NOTES.TXT
VDP.SVC
GLCD.SVC
WELCOME

B:STORE>DIR *.COM
EXISTS.COM       128
RUN.COM          128
2 files, 256 bytes
2052096 free on B:STORE
B:STORE>EXISTS NONE.TXT !DIR *.COM

B:STORE>DIR *.COM
EXISTS.COM       128
RUN.COM          128
2 files, 256 bytes
2052096 free on B:STORE
B:STORE>EXISTS NONE.TXT &DIR *.COM !CD B: &DIR *.COM

B:STORE>CD B:
B:STORE 2 MiB
B:STORE>DIR *.COM
EXISTS.COM       128
RUN.COM          128
2 files, 256 bytes
2052096 free on B:STORE
B:STORE>
```

EXISTS is silent but the command processor still prints its normal
post-program new line. At first the failure skips TYPE and DIR without echo.
Once COPY creates NOTES.TXT both conditional pieces run.

`EXISTS NONE.TXT !DIR *.COM` runs DIR despite failure. In the final chain the
first conditional DIR skips. `!CD B:` then runs successfully, resetting the
result to 0 so the final `&DIR *.COM` executes.

Set a failure code whenever your program's task fails, including after
printing an error. Function 45 may return BDOS errors for the program to
handle but it does not set the shell result for you. A returned disk error
permits the program and line to continue. Default-mode errors instead
terminate the program and cancel the remaining pieces.

<a id="ends-that-drop-the-line"></a>

## Cancellation of the remaining commands

An ordinary `RET`, `JP 0000h` or BDOS function 0 preserves later pieces across
warm boot. The following events cancel them:

- `^C` is typed while a line read with function 10 is empty. At the
  shell's prompt there is already no remaining piece.
- `^C` ends the `[more]` pause in a TYPE or DIR listing.
- A key ends a BDOS error in the default error mode.
- A write fails at warm boot. The data stays queued for another attempt.
- A reset clears the pending commands.

Reset restarts startup from its beginning. After the other cancellations the
shell takes the next line of an open script if the command's result was
success. Otherwise the script stops, and the shell waits for typed input.

Tecos has no drive D. TAS cannot open a file there. The key `x` ends the default
BDOS error and the following CD is cancelled:

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs '@start TAS D:X !CD' '@key x'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>TAS D:X !CD

Bdos Err On D: Select
A:WORK>
```

The shell's own commands handle a missing drive themselves. `DIR D: !CD` prints
`No such drive D:` and CD still runs.

At `[more]`, Esc or `Q` stops the current listing while allowing its next
piece to run. `^C` instead cancels the remainder of the line.

## A program that supplies the next command

An editor's build action needs to save the source, execute the assembler and
reopen the editor. BDOS function 47 supplies that sequence as a replacement
command line when the current program ends. CP/M 3 names this operation *chain
to program*.

Place a zero-terminated line in memory and select its address as DMA with
function 26. Function 47 validates and copies the line immediately, then ends
the program through warm boot. It replaces all remaining commands from the
original line. If the call returns, Tecos rejected the line.

Warm boot first writes any queued blocks. If a write fails, Tecos keeps the
data for another attempt and drops the replacement line. An accepted line may
therefore never execute.

RUN uses its own command tail as the replacement:

```asm
; RUN: end by running the rest of the command line as a command.
BDOS    EQU     $0005

        ORG     $0100
        LD      DE,$0081        ; the command tail, ended by a 0
        LD      C,26            ; BDOS function 26: set the DMA address
        CALL    BDOS
        LD      C,47            ; BDOS function 47: chain to the command
        CALL    BDOS
        LD      DE,NOTRUN       ; back here only if it was rejected
        LD      C,9
        CALL    BDOS
        RET
NOTRUN: DB      "Not run",13,10,"$"
```

The tail's text begins at `0081h` and the command processor has appended a
zero. Its leading space is permitted and skipped, so `RUN DIR` supplies
` DIR`. Function 26 receives the text address rather than the length byte at
`0080h`.

Later pieces were never part of that tail. In `RUN CD B:!DIR *.COM`, RUN
supplies ` CD B:` only. Replacing the original line removes its later DIR.

Here RUN.COM is the only program on B:. Your listing includes any other
COM files you’ve built there. Watch which commands run after `CD B:`
and `NOSUCH`. Neither should produce a second listing.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card chain.img B: 'TAS RUN' 'RUN DIR *.COM' 'RUN CD B:!DIR *.COM' 'RUN NOSUCH!DIR *.COM' RUN. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS RUN
RUN.COM written

B:STORE>RUN DIR *.COM

B:STORE>DIR *.COM
RUN.COM          128
1 file, 128 bytes
2064384 free on B:STORE
B:STORE>RUN CD B:!DIR *.COM

B:STORE>CD B:
B:STORE 2 MiB
B:STORE>RUN NOSUCH!DIR *.COM

B:STORE>NOSUCH
NOSUCH not found

B:STORE>RUN

B:STORE>
```

A supplied command is echoed after its prompt. A missing or unloadable program
fails just as typed input does. RUN with no
argument supplies an empty line, ending the program without another command
before the next prompt.

The replacement may contain up to 127 characters including `!` and `&`. Its
first piece executes independently of the departing program's result. The
shell then applies the ordinary piece rules. An initial `&` is rejected.
Immediate copying permits source text in memory that the next program will
reuse. Tecos ignores the E parameter used by CP/M 3's function 47. The
drive comes from `0004h` as on an ordinary exit.

At the ROM prompt the supplied line can name programs separated by `!`. An `&`
there is part of the tail.

A line must contain a zero within its first 128 bytes and no preceding CR or
LF. Otherwise function 47 returns `A = FFh` and preserves the original line.
RUN would then print `Not run`. A CCP-prepared tail satisfies these conditions
because it has a terminator and contains neither line-ending byte.

Service INIT and REMOVE routines may also call function 47. Acceptance still
causes warm boot, with installation or removal consequences described in
Chapter 14. Chapter 22 traces how the copied text survives warm boot and
reaches the shell.

## TED's build and return

TED uses function 47 for its build keys. F9 saves the file and supplies a line
that runs TAS and then TED. The `!` separator reopens TED whether the build
succeeds or fails. The new invocation restores the file and position from
`TED.SES`, and a failed build opens at the error. F5 does the same and then
runs the program if the build succeeded.
[A diagnostic with an address](../ted/03-a-diagnostic-with-an-address.md)
follows both keys from end to end.

The load-drive byte at `0050h`, explained in Chapter 11, identifies TED's tool
drive. With the tools on C and the source on B, TED supplies
`C:TAS HELLO.ASM!C:TED`. The files stay on their separate drives and each
return to the editor is a new invocation through the shell.
