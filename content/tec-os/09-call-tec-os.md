---
title: Call Tecos
parent: Tecos
nav_order: 9
nav_group: "Writing programs"
---

# 9. Call Tecos

<!-- Checked against Tecos 414d3e41 and starter 135. Captures are rerun with scripts/recapture.py. -->

A program that prints a prompt and reads an answer needs console input and
output. The BDOS supplies both through the selected console. Your program can
use the same calls whether text goes to a serial terminal or a board display.

## A COM program and its calls

`SHELL.COM` reads your command line and runs built-in commands. To run
another program, it hands control back to the console command processor
(CCP) in ROM. The CCP loads the `.COM` file at `0100h` and starts its
first instruction there. It loads the shell itself the same way.
The file contains code and literal data with no executable header. `ORG $0100`
gives labels the addresses they will have after loading.

For console and file operations, call the Basic Disk Operating System
(BDOS). In turn, the BDOS uses the Basic Input/Output System (BIOS) to
read keys, display characters and transfer data to and from the card. This division lets your program exchange text without handling
device ports. Chapter 11 explains direct BIOS calls and their different stack
and input rules. The examples here use the BDOS for both directions.

A BDOS call passes values in Z80 registers. `A`, `B`, `C` and `E` each hold a
byte while the pairs `BC`, `DE` and `HL` hold 16-bit values such as memory
addresses. Put the function number in `C` and call `0005h`. A byte argument
goes in `E` and an address or word argument in `DE`. Calls return byte results
in `A` and word results in `HL`. Thus function 2 takes a character in `E`
while function 9 takes a string address in `DE`. The definition
`BDOS EQU $0005` names the entry address in source.

![CALL 0005h enters the BDOS. Console and disk operations use BIOS entries to reach device routines or installed hooks.](/images/tec-os/bdos-layers.svg)

## Calls, returns and saved values

The program needs a return address for each call. `CALL` stores the following
instruction's address on the stack and enters the routine. `RET` removes that
address and resumes there. `SP`, the stack pointer, addresses this memory. A
call moves it down by two bytes and the matching return moves it up by two.

Program entry has a return address too. Before jumping to `0100h` the CCP
pushes `0000h` onto the inherited stack. A final `RET` reaches the warm-boot
jump at that address and ends the program. Before that final `RET`, balance every `PUSH` with a `POP` and
return from every earlier call. Otherwise the next word on the stack
may be a saved register value or another return address.

Save a value before calling the BDOS if you still need it afterwards. CP/M 2.2
guarantees no register across every BDOS call. Only the result documented for
the particular function can be used without a save. Tecos switches to an
internal stack during the call and restores your `SP` on return. That
preserves your stack position while allowing register contents to change.

`PUSH` saves a register pair and moves `SP` down by two bytes. `POP` restores
a pair and moves it up by two. Restore pairs in reverse order: `HL` then `BC`
must be popped as `BC` then `HL`. `PUSH AF` preserves `A` together with the
flags.

The inherited stack has 54 bytes below the CCP's return word. A call uses two
until it returns and two saved pairs use another four. Small programs can fit
balanced calls and saves in that allowance. Deeper nesting needs a private
stack. Chapter 11 explains where to put it and how changing `SP` affects
program exit.

## Printing a character or string

Function 2 prints the character in `E`. A text loop still needs its pointer
and count after printing each byte. This fragment saves the pointer in `HL`
and count in `B` before the call. The character is already in `A`:

```asm
  push hl
  push bc
  ld e,a
  ld c,2         ; print the character in E
  call BDOS
  pop bc
  pop hl
```

Both values are available when the loop resumes. Restoring the pairs in
reverse order also balances the stack. Chapter 10 uses this fragment in SHOW's
complete file-reading loop.

Function 9 prints several characters in a call. `DE` points to a string ending
with `$` and the terminator is omitted from output. A carriage return followed
by line feed ends a displayed line. Those bytes are 13 and 10. A zero does not
terminate this call so the string's `DB` data must include the final `"$"`.

## Reading a key or an edited line

Function 1 waits for a key, echoes it and returns its byte in `A`. For a
single-key choice the returned byte is sufficient. Function 10 collects longer
answers with line editing.

Line input needs memory for both the text and its length. Function 10 takes
the buffer address in `DE`. The first byte sets the maximum character count.
The call writes the entered count into the second byte and the characters
after it. A 20-character maximum therefore needs 22 bytes. The count gives the
returned text's length. It does not have function 9's string terminator.

Type `ted b:line.asm` and enter this program. It reads one line and
prints `GOT` whatever you type. Save with `Ctrl+S` and leave with `F10`.

```asm
BDOS equ $0005

  org $0100

; Read a line, print GOT and return.
; Takes input from the console.
; Returns through the CCP's word.
; Changes AF, BC, DE and HL.

START:
  ld de,BUF      ; Line input buffer.
  ld c,10        ; BDOS edits the line.
  call BDOS
  ld de,GOT      ; Fixed GOT message.
  ld c,9         ; $ ends this string.
  call BDOS
  ret            ; CCP warm boot.

GOT: db 13,10,"GOT",13,10,"$"
BUF: db 20,0
  ds 20
```

`BUF` contains the two control bytes and room for 20 characters. After input
the program reloads `DE` and `C` for function 9 because their earlier values
need not survive. `GOT` supplies a fixed acknowledgement. The input remains in
`BUF` and is not printed again. The final `RET` uses the CCP's inherited
return word.

Type `b:` and `tas line` to build LINE.COM. Type `line` and press Enter.
The program waits without printing a prompt. Type `HELLO` and press Enter.

<!-- Tecos ba656075, ROM b5edbc11, starter 163: node tools/capture.mjs --card line.img B: 'TAS LINE' '@start LINE' HELLO. Complete captured console transcript. -->
```text
Tecos 0.1 HELP
B:STORE C:SYSTEM
47062 bytes free
A:WORK>B:
B:STORE>TAS LINE
LINE.COM written

B:STORE>LINE
HELLO
GOT

B:STORE>
```

The displayed `HELLO` is function 10's input echo. Its buffer receives count 5
and the five letters. In memory the first byte is still 20, the
second is now 5 and the third holds `H`. Function 9 then prints `GOT` and the final `RET` reaches
warm boot through `0000h`.

Return, line feed or a full buffer ends function 10's input. Left and Right
move within the line and new characters go in at the cursor. Backspace and
Delete both remove the character before it. A `^C` ends the program only on an
empty line. It is ignored within a nonempty line, as are the other CP/M 2.2
editing keys such as `^X` and `^R`. Up and Down recall commands at the prompt
only. A program's function-10 call ignores them.

## Input while output is running

Functions 1, 2 and 9 expand tabs to the next eight-column stop measured from
the last carriage return. Function 10 shows a tab as one space.

Functions 2 and 9 also check for a key before each printed character. They
keep the first one they find for the next BDOS console read and carry on
printing. That includes `^S`, `^C` and `^P`, which CP/M 2.2 would act on
during output. Tecos leaves them for the program to read. There is room for
one key only, so a stream typed while the program is busy is lost after the
first character.

If your program prints more than a screenful, pause between pages. The ROM's pager,
services 19 and 20 in [Appendix B](appendix-b-rom-services.md), stops at each
screenful and works on every display.

## Direct input and the console functions

An interactive program can use function 6 to handle keys without echo or line
editing. With `E = FFh` it polls input, returning a waiting byte in `A` or
zero. The call neither waits nor echoes. Every other value of `E` is printed
directly without BDOS tab expansion or the check for a waiting key. Both forms
suit a full-screen program but the selected console still interprets its own
control bytes. Chapter 17 explains that terminal processing.

Function 11 checks readiness while leaving input available for a later BDOS
read. It returns `A = 1` when a key is waiting and 0 otherwise. Internally it
can read the key and retain it in the BDOS reserve. These calls cover the
console operations used here:

| Function | Name | Takes | Returns |
| --- | --- | --- | --- |
| 1 | Console input | nothing | `A`: the next key, which is also printed |
| 2 | Console output | `E`: the character | nothing |
| 6 | Direct console I/O | `E`: FFh to read or a character to print | for FFh, `A`: the key or 0 if none is waiting |
| 9 | Print string | `DE`: the string, ended by `$` | nothing |
| 10 | Read console buffer | `DE`: the buffer | the line in the buffer |
| 11 | Console status | nothing | `A`: 1 if a key is waiting, else 0 |

Appendix A gives the full register and result contracts for every BDOS
function.

## Returning to the prompt

An ordinary exit restores the starting drive for the next prompt,
in user area 0. An unavailable drive falls back to A.

With the inherited stack balanced, a top-level `RET` ends the program through
warm boot. A jump to `0000h` or BDOS function 0 has the same destination.
Console input and error handling also reach warm boot in these cases:

- `^C` while a function-10 line is empty.
- A key pressed after a default-mode BDOS error such as
  `Bdos Err On B: Bad Sector`.

Both pass through the BDOS abort path, which drops the rest of a command
chain as Chapter 13 explains. Chapter 10 describes disk errors and the modes
that return them to your program.

Warm boot rebuilds the low-memory jumps and restarts the CCP while retaining
installed services and console selection. It flushes pending card writes
before another program loads. A failed write stops the command chain
(see [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error)).
Warm boot can’t close a file your program left open.
Chapter 16 traces the sequence.
