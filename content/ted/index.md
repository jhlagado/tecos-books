---
title: Assembly language programming
has_children: true
nav_exclude: true
---

# Assembly language programming

In this book you’ll change the greeting in a Z80 program and run your own version on the TEC-1G. You’ll use TED to edit the source file and TAS to assemble the instructions into machine code. In the last part of the book you’ll use LIVE to stop a program, inspect its registers and change an instruction while the program is in memory.

## Editing with TED

Start with a copy of `SAMPLE.ASM` on `A:WORK`. You’ll find the two greetings in the file and save your changes under a new name. In the third lesson you’ll run TAS from TED. If TAS reports an error, you can go straight to the line in the editor.

If you haven’t copied files between volumes before, start with [Using Tecos](../using/index.md).

## Keys on the TEC-1G

This book names computer function keys such as `F1`, `F5`, `F9` and `F10`. On the TEC-1G matrix keyboard hold `Fn` and press the digit, so `Fn+1` is `F1`, `Fn+5` is `F5`, `Fn+9` is `F9` and `Fn+0` is `F10`. On a serial terminal TED reads the standard escape sequences for those keys.

The matrix keyboard has no forward `Delete` key. Whenever a step asks you to delete the character under the cursor, press `Right` and then `Backspace`.

Every confirmation prompt discards queued input before reading your answer. On the matrix keyboard release `Enter` and press it again to confirm.

<a id="chapters"></a>

## TED lessons and reference

1. [Find the change](01-find-the-change.md)
2. [Keep a second version](02-keep-a-second-version.md)
3. [A diagnostic with an address](03-a-diagnostic-with-an-address.md)
4. [Keys, limits and error codes](04-reference.md)

## Assembling with TAS

The [TAS lessons](../tas/index.md) start at the Tecos prompt. You’ll assemble the sample program there and trace a change in the source to the bytes in the program. You can then use the same tools to rebuild the assembler.

1. [Program files, HEX output and bytes](../tas/01-what-did-tas-make.md)
2. [Labels, branches and build switches](../tas/02-where-does-a-label-point.md)
3. [Rebuild TAS on the machine](../tas/03-rebuild-tas-on-the-machine.md)
4. [Directives, operators, limits and errors](../tas/04-reference.md)

## Editing and debugging with LIVE

In the [LIVE lessons](../live/index.md) you’ll write a new program that prints a greeting three times. You’ll stop it inside the loop and watch the counter change. Then you’ll change the instruction that sets the counter and see when the new value takes effect.

1. [A greeting for Mark](../live/01-greeting.md)
2. [The Editor](../live/02-editor.md)
3. [Your first stop](../live/03-first-stop.md)
4. [Breakpoints and the loop counter](../live/04-breakpoints.md)
5. [A change during a run](../live/05-changes.md)
6. [Giving the count a name](../live/06-constants.md)
7. [Keys, limits and fault finding](../live/07-reference.md)
