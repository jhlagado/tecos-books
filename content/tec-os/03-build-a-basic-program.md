---
title: Build a BASIC program
parent: Tecos
nav_order: 3
nav_group: "Using the machine"
---

# 3. Build a BASIC program

BASIC keeps the listing you’re editing in memory. Saving updates the
`.BAS` file on the card. To run the program from the Tecos prompt, you also need to
compile it. For example, typing `times` runs `TIMES.COM` from the
last successful build, even if you’ve since changed `TIMES.BAS`.

## A copy of TIMES

On starter 135, `TIMES.BAS` is on the BASIC volume. The editor
`BASIC.COM`, compiler `BASC.COM` and runtime library `BASC.RTL` are
on drive C, the SYSTEM volume.

Start with [A program of your own](../using/02-a-program-of-your-own.md).
You’ll copy `TIMES.BAS` to WORK, run it and shorten the multiplication
table from twelve rows to six. [Tomorrow’s session](../using/03-tomorrows-session.md)
shows how to check the saved copy after switching off.

## From a listing to a command

| What you want to do | Where to start |
| --- | --- |
| Run the listing in the editor with `F5` | [Running and saving a first program](../basic/01-what-survives-a-run.md) |
| Save a listing and build a command with `F9` | [Compiling a listing into a command](../basc/01-which-version-did-i-build.md) |
| Find out why an older command still runs after an error | [Compiler errors and run-time errors](../basc/02-why-did-f5-work.md) |

**Wait for `COM written` before testing a new build.** `F9` saves
the source before calling the compiler. If the compiler finds an
error, the card can hold your new source alongside an older executable.
Correct the error and build again.

The [BASIC manual](../basic/index.md) covers editing and recovery.
The [BASC manual](../basc/index.md) covers compilation from the editor
and the Tecos prompt.
