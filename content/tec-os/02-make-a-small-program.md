---
title: Make a small program
parent: Tecos
nav_order: 2
nav_group: "Using the machine"
---

# 2. Make a small program

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

BANNER prints one line. It's small enough to type in a few minutes and
shows how to print a message and return to the prompt.

## The source

Start on a drive with room for your own files. This chapter uses STORE
on B:, so type `b:` and then `ted banner.asm`. TED opens an empty buffer
for a new name. Enter these lines. The instruction lines
begin with two spaces. A label names an address. Here `START:` marks
the first instruction and `MSG:` marks the first byte of the greeting.
When you use the address, write the name without the colon.

<!-- The source the captures below assemble, put on B with tecvol put --text. -->
```asm
  org $0100

; Print one line to the console.
; Takes nothing. Returns to Tecos.
; Changes AF, BC, DE and HL.

START:
  ld de,MSG      ; Address of text.
  ld c,9         ; $ ends the text.
  call 5
  ret            ; Back to Tecos.

MSG: db "Hello from Tecos",13,10,"$"
```

Tecos loads the program at `0100h`. With `org $0100`, TAS calculates
addresses from that starting point. `START` marks the first instruction.
The two `ld` instructions put the address of `MSG` in the register pair
DE and the number 9 in register C.

`call 5` enters the BDOS, the part of Tecos that handles files and the
console. Function 9 prints the text at `MSG` up to the dollar sign.
`db` defines the bytes of that message. The 13 and 10 after the greeting
move the cursor to the start of the next line.
The final `ret` goes back to Tecos through the return address the ROM
placed on the stack. The ROM then performs a *warm boot*, restoring
the prompt without restarting the board.

[Editing with TED](../ted/index.md) covers the editor and
[Assembling with TAS](../tas/index.md) the language.

## Build and run

Save with `Ctrl+S` and leave with `F10`. At `B:STORE>` type `tas banner`. Once TAS reports
`BANNER.COM written`, type `banner` to run it. Type `dir` to see
which files you now have.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card banner-plain.img B: 'TAS BANNER' BANNER DIR. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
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

This separate run starts with only the source file on STORE. It has
one extra line, `BROKEN`, at line 14.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card banner-broken.img B: 'TAS BANNER' DIR. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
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

Open `ted banner.asm` again. Remove `BROKEN` if you added it.
Change the greeting inside the quotes to `Hello from Tecos!`, save
with `Ctrl+S` and leave with `F10`. Type `tas banner &banner`.
The `&` runs BANNER only if TAS succeeds. If you left a mistake in
the source, you’ll see the error instead of the old greeting.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card banner-edited.img B: 'TAS BANNER !BANNER'. Complete captured console transcript. -->
<!-- Earlier unconditional run
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS BANNER !BANNER
BANNER.COM written

B:STORE>BANNER
Hello from Tecos!

B:STORE>
```
-->

Look for `Hello from Tecos!` with the new exclamation mark.
[Results and command chains](13-results-and-command-chains.md) shows how
a program reports success.
