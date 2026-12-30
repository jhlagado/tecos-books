---
title: Build a BASIC program
parent: Tecos
nav_order: 33
nav_group: "Machine setup and exercises"
---

# 3. Build a BASIC program

BASIC keeps the listing you’re editing in memory. Saving updates the
`.BAS` file on the card. To run the program from the Tecos prompt, you also need to
compile it. For example, typing `times` runs `TIMES.COM` from the
last successful build, even if you’ve since changed `TIMES.BAS`.

## A copy of TIMES

You’ll find `TIMES.BAS` on the BASIC volume. The editor
`BASIC.COM`, compiler `BASC.COM` and runtime library `BASC.RTL` are
on drive C, the SYSTEM volume.

At `A:WORK>`, put BASIC on B and copy the listing to WORK.

```text
cd b:basic
copy b:times.bas a:
cd b:store
basic times
```

Press `F5`, enter your name and choose a number from 1 to 12. Press a key at `[Edit]` to return to the listing. The [multiplication table exercise](../basic/programs-on-the-basic-volume.md#times) shows how to shorten the table before you compile it.

## From a listing to a command

| What you want to do | Where to start |
| --- | --- |
| Run the listing in the editor with `F5` | [Running and saving a first program](../basic/running-and-saving-a-first-program.md) |
| Save a listing and build a command with `F9` | [Compiling a listing into a command](../basc/compiling-a-listing-into-a-command.md) |
| Find out why an older command still runs after an error | [Compiler errors and run-time errors](../basc/compiler-errors-and-run-time-errors.md) |

**Wait for `COM written` before testing a new build.** `F9` saves
the source before calling the compiler. If the compiler finds an
error, the card can hold your new source alongside an older executable.
Correct the error and build again.
