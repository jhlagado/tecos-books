---
title: Labels, branches and build switches
parent: TAS
nav_order: 2
nav_group: Building programs
---

# 2. Labels, branches and build switches

<!-- Tecos 42b5396d, starter 134, 20 × 4 LCD and matrix keyboard. Text exercises only. The VDP figures have separate capture records. -->

TAS is a one-pass assembler. When it reads `jr DONE` before it has seen `DONE:`, it emits a placeholder displacement, remembers the pending fixup and patches the byte as soon as `DONE:` is defined. In this chapter you calculate a relative displacement by hand, reuse private loop labels safely across routines, switch build options with `%IF` and guard against running a stale `.COM` after a failed build.

## Tracing a relative branch

Create `SKIP.ASM` on `A:WORK`:

```asm
  ORG $0100
  jr DONE
  ld e,'X'
  ld c,2
  call 5
DONE:
  ld e,'!'
  ld c,2
  call 5
  ret
```

Before assembling, calculate the displacement byte of `jr DONE`. `jr` is two bytes (`18h` followed by a signed 8-bit offset measured from the address of the instruction immediately after `jr`). Here `jr DONE` occupies `0100h` and `0101h`, so the address after `jr` is `0102h`. Between `0102h` and `DONE:` sit `ld e,'X'` (2 bytes), `ld c,2` (2 bytes) and `call 5` (3 bytes), a total of 7 bytes. `DONE` therefore sits at `0109h` and the displacement must be `0109h - 0102h = 07h`.

Assemble `SKIP.ASM` as both Intel HEX and `.COM`, inspect the bytes and run it:

```text
tas skip skip.hex
type skip.hex
tas skip
skip
```

On the four-line LCD, the first record wraps across three rows. Press `Space` at the pause to see the final record. Do the same for `type skip2.hex` below. Here are the three records from `type skip.hex`.

```text
:1001000018071E580E02CD05001E210E02CD050057
:01011000C925
:00000001FF
```

The first two bytes are `18 07`, matching your hand calculation, and `skip` prints `!` because `jr DONE` jumped straight over the `'X'` call.

Now predict what happens if you insert one `nop` (`00h`) just before `DONE:`. `DONE:` moves forward by one byte to `010Ah`, so `18 07` must become `18 08` and `skip` must still print `!`.

Copy `SKIP.ASM` to `SKIP2.ASM`, add `nop` before `DONE:`, assemble and check:

```text
tas skip2 skip2.hex
type skip2.hex
```

The HEX record reads:

```text
:1001000018081E580E02CD0500001E210E02CD0556
:0201100000C924
:00000001FF
```

`18 07` became `18 08`, confirming that TAS patched the forward reference once `DONE:` was reached. Because `jr` takes a signed 8-bit displacement (`-128` to `+127`), TAS prefers it for nearby targets and stops with `relative jump out of range` when a target lies farther away and needs a three-byte `jp`.

Forward references in TAS allow one undefined name plus a constant offset from `-128` to `+127`, such as `jp TABLE+4`. An `EQU` value must already be known where it stands, otherwise TAS stops with `must be known here`.

## Private labels, conditions and chained statements

Longer programs often repeat short loop names such as `.loop` in several routines. TAS names can be up to 8 characters of letters, digits and underscores, case-insensitive. Any name starting with `.` is private to the global label above it. Each new global label closes the previous private scope and opens a fresh one, while an `EQU` leaves the current scope open.

Create `LOOP1.ASM` on `A:WORK` using two separate `.loop:` labels, a `%IF` build switch and `\` to chain short statements onto one line:

```asm
MODE      EQU   1

  ORG $0100

START:
  call PRINTA
  call PRINTB
  ret

PRINTA:
  ld b,3
.loop:
  push bc
%IF MODE
  ld e,'A' \ ld c,2 \ call 5
%ELSE
  ld e,'a' \ ld c,2 \ call 5
%ENDIF
  pop bc
  djnz .loop
  ret

PRINTB:
  ld b,2
.loop:
  push bc
  ld e,'!' \ ld c,2 \ call 5
  pop bc
  djnz .loop
  ret
```

Three TAS features work together here:

- Both `PRINTA:` and `PRINTB:` define `.loop:` without colliding, because `PRINTB:` closes `PRINTA:`'s private scope. Using a `.name` before any global label is refused with `private label before any global label`.
- `%IF MODE` assembles the uppercase `'A'` branch when `MODE` is non-zero and the `%ELSE` branch when `MODE` is zero. `%IF` also supports `==` between two known expressions and nests up to 16 levels deep.
- Backslash `\` separates instructions or directives on a single line left to right (`ld e,'A' \ ld c,2 \ call 5`). Inside quotes `\` keeps its escape meaning. Labels, `EQU` and `%` directives cannot follow `\`.

Predict the output with `MODE EQU 1`: three `A` characters followed by two exclamation marks (`AAA!!`). Assemble and run in one chained command:

```text
tas loop1 &loop1
```

`tas` writes `LOOP1.COM` and the `&` operator runs `loop1`, printing `AAA!!`.

Now copy `LOOP1.ASM` to `LOOP0.ASM`, change `MODE EQU 1` to `MODE EQU 0`, predict `aaa!!` and run:

```text
tas loop0 &loop0
```

The screen prints `aaa!!`, showing that the `%ELSE` branch assembled in place of the `%IF` branch.

## Breaking a reference and guarding against stale binaries

Copy `LOOP1.ASM` to `LOOPBAD.ASM` and change `djnz .loop` in `PRINTA:` to `djnz .missing`. Predict what will happen when you run `tas loopbad &loopbad`: when TAS reaches `PRINTB:`, it closes `PRINTA:`'s scope, sees that `.missing` was never defined and exits with `FF00h` so `&loopbad` does not run.

Run it:

```text
tas loopbad &loopbad
```

TAS prints:

```text
LOOPBAD.ASM:23:1: private label not defined before this global label
```

On the four-line LCD the filename and position may have scrolled away by the time the prompt returns. Line 23 is `PRINTB:`, the global label that closed the scope. Notice that `loopbad` did not execute. If an earlier `LOOPBAD.COM` had already existed on `A:WORK`, TAS would have left it intact on disk and deleted its temporary `$$O`/`$$D` work files. Running `loopbad` on a separate line after a failed build would silently run that older binary. Chaining with `&` (or pressing `F5` in TED) prevents a failed build from executing stale code.

![Assembling and running LOOP1, LOOP0 and the failing LOOPBAD with & chaining on a 40-column VDP display.](/images/sessions/tas-loop-err.svg)

Repair `.missing` back to `.loop`, rerun `tas loopbad &loopbad` and confirm `AAA!!` prints again. When you are ready to tidy up scratch files, `del loopbad.asm` confirms the filename and waits for a fresh `Enter` before deleting it.

With single-file and conditional builds mastered, move to [Chapter 3](03-rebuild-tas-on-the-machine.md) to rebuild TAS itself on the TEC-1G.
