---
title: Rebuild TAS on the machine
parent: TAS
nav_order: 3
nav_group: Self-hosting
---

# 3. Rebuild TAS on the machine

The starter card has an assembler on `SYSTEM` and its source on `TAS-SRC`. Build a second assembler from that source. You’ll change one word in its message so you can tell which copy is running before and after installation.

<!-- Tecos 42b5396d, starter 134, 40-column VDP and matrix keyboard. From A:WORK> run the commands below in order on one disposable image. Export before editing. For the cancellation result, change MSG.ASM line 115, build, type install and press Esc at Install? after releasing Enter. -->

Use a fresh **practice card** for this chapter. The installation exercise changes the assembler on `C:`. Keep your working card separate.

## Building a second assembler

Start at `A:WORK>`. Mount the source volume and read its build instructions.

```text
cd a:tas-src
type build.cmd
build
```

The command in `BUILD.CMD` is `C:TAS TAS TAS.COM`. The first name selects the assembler on `C:`. The second names `TAS.ASM` on the current drive, `A:`. The last tells TAS where to write the program. Wait for the prompt and check for errors before going on.

Run `dir tas.*`. Look for the source, the new `TAS.COM` and its symbol file, `TAS.TBG`. The directory counts whole 128-byte records. On starter 162 the 94 records of `TAS.COM` occupy 12,032 bytes on disk, with 11,960 program bytes and 72 bytes of padding.

## Running the local copy

Keep `TAS-SRC` on `A:`. The sample and its include file are on the `ASM` volume. Mount it on `B:` and ask the new assembler to build a program there.

```text
cd b:asm
a:tas b:sample b:sampnew.com
b:sampnew
```

Look for `Hello from Tecos.` and the screen dimensions. On the 40-column VDP the size is `40 by 24`. The program is `B:SAMPNEW.COM`. Its symbols are in `B:SAMPLE.TBG`, named after the source.

## Comparing the programs

At `A:TAS-SRC>` run `a:tas tas tas2.com`. This time the assembler you just built reads the same source and writes a second program, `TAS2.COM`.

Before editing anything, export the practice card as `practice.img`. On a computer with [Node.js](https://nodejs.org/) and the [Tecos tools](../tec-os/appendix-f-tecvol.md), put the image and the following program, `compare.mjs`, in the Tecos checkout beside the `tools` folder.

```js
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

function program(volume, name) {
  const bytes = execFileSync(process.execPath, [
    'tools/tecvol.mjs', 'get', 'practice.img', volume, name
  ])
  assert.equal(bytes.length, 12032)
  return bytes.subarray(0, 11960)
}

const original = program('SYSTEM', 'TAS.COM')
assert.deepEqual(program('TAS-SRC', 'TAS.COM'), original)
assert.deepEqual(program('TAS-SRC', 'TAS2.COM'), original)
console.log(createHash('sha256').update(original).digest('hex'))
```

Run `node compare.mjs` from the folder containing `practice.img`. It checks each file’s length, then compares the first 11,960 bytes and leaves out the padding. If either comparison fails, stop here. Otherwise compare the printed hash with the two halves in `BUILD.CMD`, read together. You’ve checked the program bytes of all three copies.

## A change you can see

Return to the practice card. At `A:TAS-SRC>`, type `ted msg.asm`. Press `Ctrl+G`, type `115` and press `Enter`. On the `DB` line change only `usage` to `USAGE`. The similar line above it is a comment. Save with `Ctrl+S` and leave TED with `F10`.

Run `build` again. **If the build fails, stop.** An older `TAS.COM` can still be on `A:`. Correct the error and rebuild before continuing.

Type `a:tas` without arguments. Its message should now contain `USAGE`. Type `c:tas` and check that it still says `usage`. Those five letters tell you which copy is running.

## Installing and restoring TAS

`INSTALL.CMD` assembles the installation program, `SETUP.COM`. SETUP installs the existing `A:TAS.COM`. It skips an identical copy with `Nothing to change`, which is why you made the change first.

1. Type `install`. Check the proposed replacement and press `Esc`. You’ll see `Cancelled` followed by `Line 2 failed`. That line of the script stopped because you declined the installation. Run `c:tas` again. You should still see `usage`.
2. Type `install` again. Check the filename, release the keys and press `Enter`. The previous assembler stays on `C:` as `TAS.OLD`.
3. Reset the machine. Type `cd a:tas-src`, then `c:tas`. This time look for `USAGE`.
4. Type `revert` and press `Enter` to swap the two copies on `C:`. Run `c:tas` again and check for `usage`.

Keep `SETUP.COM` until you’ve checked the original. If the new assembler can’t build SETUP for `REVERT.CMD`, run `setup /r` on `A:TAS-SRC` to use the existing copy.

After a power cut or `Rename failed`, keep both `.OLD` and `.SWP`. Check the card and read `README.TXT` on `TAS-SRC` before retrying. Confirm a pending `.SWP` swap only if you started a revert. Repeating a completed revert swaps the copies back.

## Cleaning up

Once the original is running again, type `clean` on `A:TAS-SRC`. `CLEAN.CMD` removes the local TAS and SETUP programs and their symbol files. Use `dir tas.*` and reopen `MSG.ASM` to check that your sources and the edit remain. Remove the extra comparison copy separately with `del tas2.com` after checking the name.

[Chapter 4](04-reference.md) lists the directives, operators, limits and error messages.
