---
title: Your first stop
parent: LIVE
nav_order: 3
nav_group: Using LIVE
---

# 3. Your first stop

You’ve seen the greeting three times. To see exactly when the count changes, press `F5` in the Editor. The Debugger opens in Code, ready to execute `LD A,03`.

<!-- live:entry | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
→0100>LD A,03      .
 0102 LD (LEFT),A  .
AGAIN:             .
 0105 LD A,(LEFT)  .
```

## The next instruction

The program counter, `PC`, holds the address of the next instruction. An arrow in the first column marks it. The `>` after the address marks your selection. Try moving down a line. The selection moves while the program counter stays at `0100h`. Press `P` to bring the two together again.

Press `F8` once. You’ve executed `LD A,03` and reached `0102h`. Press `R` for Registers. Find the pair `AF`. Its first two digits are `A`, now `03`. The last two digits are `F`, the flags. The letters down the right edge show zero, carry, sign and parity or overflow. A dot means the flag is clear.

<!-- live:registers | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 PC>0102  SP 5FFB  .
 AF 0300  BC 0000  .
 DE 0000  HL 0000  .
 IX 0000  IY 0000  .
```

Press `C` for Code and `F8` once more. The store at `0102h` has copied `03` into `LEFT`. The next instruction at `0105h` will read it back.

<!-- live:store | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
 0100 LD A,03      .
 0102 LD (LEFT),A  .
AGAIN:             .
→0105>LD A,(LEFT)  .
```

![The store uses the address 011Ah to put the count beside the message.](/images/live/counter.svg)

## The test and the print call

Follow the first pass with `F8`. Each row below describes one keypress, starting at `0105h`.

| Instruction executed | Result | Next address |
| --- | --- | --- |
| `LD A,(LEFT)` | `A` receives `03` | `0108h` |
| `OR A` | Zero flag clear | `0109h` |
| `JR Z,DONE` | Branch not taken | `010Bh` |
| `LD DE,MSG` | `DE` points to the greeting | `010Eh` |
| `LD C,09` | BDOS print function selected | `0110h` |

Before executing `CALL 0005`, press `R`. Check that `DE` holds `011B` and that the last two digits of `BC` are `09`. Move the selection from `PC` down two rows to `DE` and press `A` to see the bytes at that address in Memory. The first byte is `48h`, the character `H`. Press `T` for Text to read the greeting, then `C` and `P` to return to the call.

<!-- live:text | LIVE 0a16916, Workbench ac35e2c, Pages 5c256d9 | node scripts/live-capture.mjs -->
```text
0118 . . .>H e l l o
0120 ,   M a r k ! .
0128 . $ . . . . . .
0130 . . . . . . . .
```

## The return address

A call has to leave a way back. Press `S` for Stack and note the stack pointer, `SP`. On a call the Z80 subtracts two from `SP` and stores the address of the instruction following the call. Here that address is `0113h`. The low byte `13h` goes at the lower address and `01h` goes next. Stack shows the pair as a single word. A return takes that word off the stack and adds two to `SP`.

Press `F7` to step over the whole call. You should see one new greeting on the console and the same stack pointer as before. In Code, `PC` is now at `0113h` on `LD HL,LEFT`. The count is still three. The following `DEC (HL)` will subtract one.

When tracing a routine of your own, use `F8` at its call to stop inside it. Then `S` will show the return address on top of the stack. In the Debugger, `F6` steps out of a routine by tracing until the stack pointer rises past its starting value.

Press `C`, `P` and `F5` to finish. Two more greetings should appear. Stay in the Debugger at `Program ended`.

_Checked against the LIVE test card in Tecos Workbench, 14 December 2026._
