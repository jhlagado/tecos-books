---
title: The tools
aside: false
sidebar: false
---

# The tools

## Editing and debugging in LIVE

Open the [LIVE test card in Workbench](https://workbench.tec-os.org/live/)
and type `live greet.env` at the Tecos prompt. [Using LIVE](../live/index.md)
shows how to enter the program, find a label, step through a loop and
change the program while it is stopped.

## On the standard starter card

| Tool | File | What it does | Where to learn it |
| --- | --- | --- | --- |
| The shell | `SHELL.SVC` | Adds `COPY`, `DEL`, `SERVICES`, `.CMD` scripts and a `DIR` with file sizes to the prompt | [Tecos book, chapters 1 to 8](../tec-os/01-first-session.md) |
| TED | `TED.COM` | Edits text, and builds and runs a program | [Make a small program](../tec-os/02-make-a-small-program.md) |
| TAS | `TAS.COM` | Assembles Z80 source into a `.COM` program | [Make a small program](../tec-os/02-make-a-small-program.md) and [Call Tecos](../tec-os/09-call-tec-os.md) |
| BAZ and BAZC | `BAZ.COM`, `BAZC.COM`, `BAZC.RTL` | BAZ runs a BASIC program as you write it; BAZC compiles a finished one into a faster `.COM` file | [Build a BASIC program](../tec-os/03-build-a-basic-program.md), with BAZC |
| MON3 | `MON3.SVC` | Runs TEC-1G programs written for the MON-3 monitor | [Programs on the starter card](../tec-os/appendix-j-command-reference.md#programs-on-the-starter-card) |

Books on TED, on Z80 programming with TAS, on BASIC and on MON3 are being
written. They will appear on the [library shelf](../index.md) as each is
ready.

You can also run the standard starter card in the
[Tecos Viewer](https://jhlagado.github.io/tecos-viewer/).
