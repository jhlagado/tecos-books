---
title: Make a small program
parent: Tecos
nav_order: 2
nav_group: "Using the machine"
---

# 2. Make a small program

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

BANNER prints one line. It's small enough to type in a few minutes and
it has every part a Tecos program needs. The later chapters build on the
same shape.

## The source

Start on a drive with room for your own files. This chapter uses STORE
on B:, so type `B:` and then `TED BANNER.ASM`. Press Enter if TED asks
whether to create the file. Enter these lines. The instruction lines
begin with two spaces.

<!-- The source the captures below assemble, put on B with tecvol put --text. -->
```asm
  org $0100

; Print one line to the console.
; Takes nothing. Returns to the CCP.
; Changes AF, BC, DE and HL.

START:
  ld de,MSG      ; Text for BDOS.
  ld c,9         ; $ ends the text.
  call 5
  ret            ; CCP warm boot.

MSG: db "Hello from Tecos",13,10,"$"
```

A program loads at `0100h`, so `org $0100` tells TAS where its addresses
start. `call 5` enters the BDOS, the part of Tecos that handles files and
the console. C selects the operation and DE carries its argument. BDOS
function 9 prints text up to a dollar sign. Bytes 13 and 10 end the line.
The final `ret` goes back to Tecos through the return address the ROM
placed on the stack. The ROM then warm boots and the prompt returns.

[Editing with TED](../ted/index.md) covers the editor and
[Assembling with TAS](../tas/index.md) the language.

## Build and run

Save with `Ctrl+S` and leave with `F10`. At the prompt, build the program
and run it.

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs --card banner-plain.img B: 'TAS BANNER' BANNER DIR. Complete captured console transcript. -->
```text
Tecos 0.1 HELP CMDR
B:STORE C:SYSTEM
47062 bytes free  CD
A:WORK>B:
B:STORE>TAS BANNER
BANNER.COM written

B:STORE>BANNER
Hello from Tecos

B:STORE>DIR
BANNER.ASM       384
BANNER.TBG       640
BANNER.COM       128
3 files, 1152 bytes
2068480 free on B:STORE
B:STORE>
```

`BANNER.COM` is the program. `BANNER.TBG` holds the names of its labels
for LIVE. Inside TED, `F9` builds without leaving the editor and `F5`
builds and runs. Both save the file first.

## A rejected build

A mistake stops the build. Here `BROKEN` has been added as line 14.

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs --card banner-broken.img B: 'TAS BANNER' DIR. Complete captured console transcript. -->
```text
Tecos 0.1 HELP CMDR
B:STORE C:SYSTEM
47062 bytes free  CD
A:WORK>B:
B:STORE>TAS BANNER
BANNER.ASM:14:1: unknown instruction or directive

B:STORE>DIR
BANNER.ASM       384
1 file, 384 bytes
2076672 free on B:STORE
B:STORE>
```

The message gives the file, line and column. TAS leaves no new
`BANNER.COM` behind. After `F9` or `F5`, TED opens the source again at
the reported position.

## A changed greeting

Put the source right, change the text to `Hello from Tecos!` and build
again. The old program stays in use until a build succeeds, so check that
the new text appears when you run it.

<!-- Tecos 414d3e41, ROM abf6d656, starter 135: node tools/capture.mjs --card banner-edited.img B: 'TAS BANNER !BANNER'. Complete captured console transcript. -->
```text
Tecos 0.1 HELP CMDR
B:STORE C:SYSTEM
47062 bytes free  CD
A:WORK>B:
B:STORE>TAS BANNER !BANNER
BANNER.COM written

B:STORE>BANNER
Hello from Tecos!

B:STORE>
```

The `!` separates two commands on one line. A space and `&` in its place
would run BANNER only if the build succeeded.
[Results and command chains](13-results-and-command-chains.md) shows how
a program reports success.
