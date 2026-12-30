---
title: Your first stop
parent: LIVE
nav_order: 3
nav_group: Editing and debugging with LIVE
---

# 3. Your first stop

Stop as soon as the first greeting appears. Read the count at `LEFT` before you step any further. A value of `03` means the subtraction is still to come. A value of `02` means it has already happened.

Use the card you saved in [A greeting for Mark](a-greeting-for-mark.md).
After a cold start, type `dir` at `A:WORK>`. Look for `GREET.COM`
(128 bytes) and `GREET.TBG` (768 bytes). Type `live greet` and press
Enter. Wait for `DEBUG E Edit ^S Save` to clear from the bottom row.

<!-- live:entry | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | reopen-settled -->
```text
→0100>LD A,03      .
 0102 LD (LEFT),A  .
AGAIN:             .
 0105 LD A,(LEFT)  .
```

## The next instruction

The program counter, `PC`, holds the address of the next instruction. An arrow in the first column marks it. The `>` after the address marks your selection. Try moving down a line. The selection moves while the program counter stays at `0100h`. Press `P` to bring the two together again.

Press `Fn+8` once. You’ve executed `LD A,03` and reached `0102h`. Press `R` for Registers. Find the pair `AF`. Its first two digits are `A`, now `03`. The last two digits are `F`, the flags. The letters down the right edge show zero, carry, sign and parity or overflow. A dot means the flag is clear.

<!-- live:registers | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | step-0102-regs -->
```text
 PC>0102  SP 6DFB  .
 AF 0300  BC 0000  .
 DE 0000  HL 0000  .
 IX 0000  IY 0000  .
```

Press `C` for Code and `Fn+8` once more. The store at `0102h` has copied `03` into `LEFT`. The next instruction at `0105h` will read it back.

<!-- live:store | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | step-0105-store -->
```text
 0100 LD A,03      .
 0102 LD (LEFT),A  .
AGAIN:             .
→0105>LD A,(LEFT)  .
```

![The store uses the address 011Ah to put the count beside the message.](/images/live/counter.svg)

## The test and the print call

Follow the first pass with `Fn+8`. Each row below describes one keypress, starting at `0105h`.

| Instruction executed | Result | Next address |
| --- | --- | --- |
| `LD A,(LEFT)` | `A` receives `03` | `0108h` |
| `OR A` | Zero flag clear | `0109h` |
| `JR Z,DONE` | Branch not taken | `010Bh` |
| `LD DE,MSG` | `DE` points to the greeting | `010Eh` |
| `LD C,09` | BDOS print function selected | `0110h` |

Before executing `CALL 0005`, press `R`. Check that `DE` holds `011B` and that the last two digits of `BC` are `09`. Move the selection from `PC` down two rows to `DE` and press `M` to see the bytes at that address in Memory. The first byte is `48h`, the character `H`. Press `T` for Text to read the greeting, then `C` and `P` to return to the call.

<!-- live:text | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | at-0110-text -->
```text
0118 . . .>H e l l o
0120 ,   M a r k ! .
0128 . $ . . . . . .
0130 . . . . . . . .
```

## The return address

Press `K` for Stack and note the stack pointer, `SP`. The stack is where the Z80 saves the address to return to after a call. On a call the Z80 subtracts two from `SP` and stores the address of the instruction following the call. Here that address is `0113h`. The low byte `13h` goes at the lower address and `01h` goes next. Stack shows the pair as a single word. A return takes that word off the stack and adds two to `SP`.

Press `Fn+7` to step over the call. You should see one greeting on the
video display. The stack pointer has returned to `6DFBh`. Press `C`
for Code. At `0113h` the next instruction is `LD HL,LEFT`.

Press Enter on that instruction to follow its operand into Memory.
The first row starts at `0118h`. Count across from `EC` to `C9` and
then to the selected byte at `011Ah`.

<!-- live:leftcheck | Tecos ba656075, starter 163, Books 7d0b21b | node studies/p11-books/evidence/live-163/greet.mjs | at-0113-left-mem -->
```text
 0118 EC C9>03 48  Z
 011C 65 6C 6C 6F  .
 0120 2C 20 4D 61  .
 0124 72 6B 21 0D  P
```

The count is still `03`. The call printed the greeting. The program
has yet to load the address of `LEFT` into `HL` and subtract one with
`DEC (HL)`. The next byte, `48`, is the H of the greeting.

Use `Fn+8` to step into a routine in your own program. At `CALL 0005`
the target is outside the program, so `Fn+8` steps over this call too.

Press `C`, `P` and `Fn+5`. Two more greetings appear before the LCD
shows `Program ended`. Press `Fn+0` and confirm with Enter to quit.

<!-- Checked after a cold reopen in emulation on starter 163 with the matrix keyboard, 20 × 4 LCD and 40-column VDP. -->
