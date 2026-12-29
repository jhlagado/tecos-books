---
title: TED
has_children: true
nav_exclude: true
---

# Editing with TED

TED is the text and assembly editor for Tecos on the TEC-1G. It edits files up to 65,535 bytes directly on the storage card, remembers the source file you are building and chains straight to `TAS` to assemble and run your program without losing your place.

You’ll need to be able to run a command at the Tecos prompt and switch volumes. Copy `SAMPLE.ASM` to `A:WORK`, find its greeting and save a second version. In Chapter 3 you’ll build that version with `TAS` and check the greeting on the screen.

## Keys on the TEC-1G

This book names computer function keys such as `F1`, `F5`, `F9` and `F10`. On the TEC-1G matrix keyboard hold `Fn` and press the digit, so `Fn+1` is `F1`, `Fn+5` is `F5`, `Fn+9` is `F9` and `Fn+0` is `F10`. On a serial terminal TED reads the standard escape sequences for those keys.

The matrix keyboard has no forward `Delete` key. Whenever a step asks you to delete the character under the cursor, press `Right` and then `Backspace`.

Every confirmation prompt discards queued input before reading your answer. On the matrix keyboard release `Enter` and press it again to confirm.

## Chapters

1. [Find the change](01-find-the-change.md)
2. [Keep a second version](02-keep-a-second-version.md)
3. [A diagnostic with an address](03-a-diagnostic-with-an-address.md)
4. [Keys, limits and error codes](04-reference.md)
