---
title: Commands at startup
parent: Tecos
nav_order: 8
nav_group: "Using the machine"
---

# 8. Commands at startup

A message that appears once when you turn on the machine can tell you
whether your startup commands ran. You’ll add one to a practice card,
deliberately stop the script on its fourth line and restore the
original file.

## A short file of commands

On starter 135 the ROM starts `C:SHELL.COM`. The shell reads
`STARTUP.CMD` in user area 0 on SYSTEM, even when A: holds a volume
other than WORK. At `A:WORK>` type `type c:startup.cmd` to read the file
without running it. On an unmodified card you’ll see the three lines
shown in [Chapter 4](04-work-with-files.md#read-a-text-file).

`VDP.SVC` tries the video display first. `GLCD.SVC` gives way if the
VDP is already in use. An absent display can be passed over quietly
during startup. `WELCOME` clears the console and shows the version,
drive assignments and free program space.

## Display commands in the file

Workbench prepares a copy of the card for your chosen screen. You may
see `CON VDP 40` or `CON GLCD` in place of the service lines. The
character LCD needs no display line. See
[Appendix I](appendix-i-web-page.md#startup-preparation) before
changing the display commands yourself.

For the exercise use the Tecos checkout with its built ROM and starter
image. Run all the PC commands from the root of that checkout.
You’ll keep the practice files in a new directory beneath it. They use the serial machine model directly, so
Workbench won’t rewrite the practice file.

## A deliberate failure

From the Tecos directory, make a new directory for the experiment.
If it already exists, choose a fresh name. Keep the original card and
the backup file untouched.

```sh
mkdir startup-practice
cp dist/starter.img startup-practice/practice.img
node tools/tecvol.mjs get startup-practice/practice.img C STARTUP.CMD startup-practice/original.bin
```

Save these five lines as `startup-practice/practice.txt`, including the
empty second line and a line ending after the last command.

```text
; Startup practice

echo First marker
NOSUCH !echo Same line
echo Last marker
```

Put the text on the copy, read it back and compare it with the file
you wrote. Stop if a command reports an error or `cmp` finds a difference.

```sh
node tools/tecvol.mjs put startup-practice/practice.img C startup-practice/practice.txt STARTUP.CMD --text
node tools/tecvol.mjs get startup-practice/practice.img C STARTUP.CMD startup-practice/check.txt --text
cmp startup-practice/practice.txt startup-practice/check.txt
```

Start the model with the practice image. The final argument, `tas`,
runs the assembler after startup so you can check whether returning
from a program runs the script again.

```sh
node tools/capture.mjs --board serial --card startup-practice/practice.img tas
```

Look for this part of the startup output.

<!-- Tecos 414d3e41, starter 135, serial. From Tecos run node ../origo/studies/p11-books/evidence/files-startup-135/replay.mjs | failure from First marker -->
```text
First marker

NOSUCH not found

Line 4 failed
A:WORK>
```

The semicolon makes the first line a comment. The blank line counts
as line two. The shell runs `echo First marker` on line three without
echoing the command itself. On line four it can’t find `NOSUCH`.
Neither `Same line` nor `Last marker` appears. A failed command stops
the script, even before a `!` on the same line.

## Program exits and resets

With no filename, TAS prints its usage and returns to the prompt.
Check that `First marker` appears only once, before the TAS message. The return from TAS
causes a warm boot. The shell resumes without opening the startup file
again. Reset starts the cold boot sequence again. A recognised reset
can retain your drive assignments. SYSTEM stays on C: on this card.

Typing `c:startup.cmd` at a shell prompt runs the file as an ordinary
script. This time you see the commands echoed as they run. The shell
can read more than one 128-byte record. It uses the first 127
characters of each line. See [Scripts](appendix-j-command-reference.md#scripts)
for line endings and error handling.

## Bypassing a bad startup file

A missing command leaves you at a usable prompt. A program that hangs
during startup may prevent you from getting that far. On a TEC-1G,
leave the hex keypad NMI jumper off and hold a hex keypad key through
reset until the prompt appears. This bypasses both the shell and the
startup file. [Appendix G](appendix-g-tec-1g.md#the-hex-keypad-and-its-nmi)
explains the signal and the remaining hardware check.

The ROM prompt can look just like the shell prompt. Try `dir`.
A reply of `DIR?` means the shell’s directory command is unavailable.
With a working shell file, type `c:shell.com type c:startup.cmd` to
inspect the file from the ROM prompt. If the shell itself cannot
start, follow [the shell recovery procedure](appendix-j-command-reference.md#recovery-from-a-missing-shell).

## Restore the original

With the model stopped, put the saved binary file back. Omit `--text`
to keep every byte, including the padding in the last record.

```sh
node tools/tecvol.mjs put startup-practice/practice.img C startup-practice/original.bin STARTUP.CMD
node tools/tecvol.mjs get startup-practice/practice.img C STARTUP.CMD startup-practice/restored.bin
cmp startup-practice/original.bin startup-practice/restored.bin
node tools/capture.mjs --board serial --card startup-practice/practice.img tas
```

Check that the welcome screen returns and the line 4 error is gone.
Keep the original backup until you’ve seen the restored card start.

_The startup, warm return and keypad bypass were checked in the
TEC-1G model with a serial console. Physical keypad timing remains
to be checked._
