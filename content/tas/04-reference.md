---
title: Directives, operators, limits and errors
parent: TAS
nav_order: 4
nav_group: Reference
---

# 4. Directives, operators, limits and errors

To choose an output format, give the output file a type such as `.HEX`. For an error like `SAMPLE.ASM:49:3: unknown instruction or directive`, open line 49 at column 3 and look up the words after the last colon under **Error messages**.

## Command line and switches

```text
TAS NAME [/C]
TAS NAME OUT.TYP [/C]
```

With one filename, TAS reads `NAME.ASM` and writes `NAME.COM` (requiring `ORG $0100`) and `NAME.TBG`. With a second filename, the output type selects the format:

| Output type | Format |
| --- | --- |
| `.COM` | Executable starting at `0100h` |
| `.SVC` | Relocatable Tecos driver (`INIT`, `REMOVE` and optional `DEPS`) |
| `.HEX` | Uppercase Intel HEX data records (up to 16 bytes per record, gaps omitted for bare `DS`, `ALIGN` and forward `ORG`, terminated by `:00000001FF`) |
| Any other type | Flat binary starting at its first `ORG` |

The symbol file takes its name from the source. An explicit output drive also selects the drive for the symbols. For example, `tas a:sample b:trial.com` writes `B:TRIAL.COM` and `B:SAMPLE.TBG`. Without an output drive the symbols stay on the source drive.

The `/C` switch keeps comments and blank lines inside `NAME.TBG` for `LIVE` and `LIVEX`. TAS reserves `.TBG` and any extension starting with `$` (`$$O`, `$$D`, `$$S`, `$$H`) and refuses them on input or output.

On a failed build TAS removes its work files, leaves any earlier output untouched and exits with `FF00h` through BDOS function 108 so `&` chains stop. When `TED.SES` is present, a failure writes its diagnostic line to `TED.ERR` and a successful build deletes `TED.ERR`.

## Labels and comments

Write a label with a colon, as in `LOOP:`. It can stand alone or precede an instruction or directive. For a constant the colon is optional. Both `COUNT EQU 3` and `COUNT: EQU 3` define the same value.

A semicolon outside quotes starts a comment that runs to the end of the line. In `DB ";"` the semicolon is part of the string.

## Names, literals and operators

Names start with a letter or `_`, continue with letters, digits or `_` up to 8 characters and are case-insensitive. A name starting with `.` is private to the global label above it.

| Form | Example | Meaning |
| --- | --- | --- |
| Decimal | `12` | 12 |
| Hexadecimal | `$1F`, `0FFh` | Trailing `h` requires a leading digit (`FFh` is a symbol) |
| Binary | `%101`, `101b` | 5 |
| Character | `'A'` | 65, supporting `\0`, `\n`, `\r`, `\t`, `\'`, `\"`, `\\` and `\xHH` |
| Location counter | `$` | Current assembly address |
| Byte extraction | `LOW(X)`, `HIGH(X)` | Low or high byte of `X` |

Expressions evaluate in signed 24-bit arithmetic and results must lie in `-32768` to `65535`. The highest precedence comes first. Multiplication comes before addition. At the same level, work from left to right.

| Level | Operators |
| --- | --- |
| Prefix | `-`, `~`, `+` |
| 6 | `*`, `/`, `%` (remainder: write a space before `%` if the next character is `0` or `1`) |
| 5 | `+`, `-` |
| 4 | `<<`, `>>` (shifts) |
| 3 | `&` (bitwise AND) |
| 2 | `^` (bitwise XOR) |
| 1 | `\|` (bitwise OR) |

A forward reference may contain one undefined name plus a constant from `-128` to `+127`. Instruction byte operands must lie in `0` to `255` (`DB` takes the low byte of any in-range value).

## Directives and conditionals

| Directive | Effect |
| --- | --- |
| `ORG value` | Sets the origin before bytes are emitted, or advances forward with zero fill |
| `BSS value` | Reserves uninitialised RAM at `value` before the output image without emitting bytes |
| `DB item,...` | Emits byte values and quoted strings |
| `DW value,...` | Emits 16-bit words, low byte first (no strings) |
| `DS count` | Reserves `count` zero bytes (omitted as a gap in `.HEX`) |
| `DS count,fill` | Emits `count` bytes of `fill` |
| `ALIGN n` | Advances to the next multiple of positive `n` with zeros (omitted as a gap in `.HEX`) |
| `CSTR "text"` | Emits text followed by a zero byte |
| `PSTR "text"` | Emits a length byte followed by text |
| `ISTR "text"` | Emits text with bit 7 set on the last byte |
| `NAME EQU value` | Defines a constant whose value must already be known |
| `END` | Compatibility no-op (takes no operand) |
| `%INCLUDE "FILE"` | Includes another source file from the drive holding the main source file |
| `%IF expr` / `%IF a == b` | Assembles the following lines when non-zero or equal |
| `%ELSE` / `%ENDIF` | Balances `%IF` within the same file |

A backslash `\` outside quotes and comments separates multiple instructions or directives on one line. Labels, `EQU` and `%` directives may appear only at the start of a line.

## Limits

| Limit | Value |
| --- | --- |
| Symbol name length | 8 characters |
| Image span | Up to top of memory (65,279 bytes from `0100h`) |
| Symbols and pending references | About 2,750 symbols alone with the whole transient program area (TPA) available (each pending reference takes 11 bytes until resolved) |
| Include nesting | 9 files deep (root plus 8 nested includes) |
| Total source files in one build | 255 files |
| Source line length (code before `;`) | 128 characters (comments may be any length) |
| Lines per file | 65,535 lines |
| Conditional nesting | 16 deep in active code, 255 deep in untaken branches |

## Error messages

Errors print as `FILE:line:col: message` (apart from usage).

| Message | Cause |
| --- | --- |
| `usage: TAS INPUT.ASM [OUTPUT.TYP]` | Invoked with no input filename |
| `expected a label, instruction or directive` | Unexpected token at the start of a statement or after `\` |
| `unknown instruction or directive` | Unrecognised mnemonic or directive |
| `name too long` | Identifier exceeds 8 characters |
| `invalid number` | Malformed numeric literal or value over 16 bits |
| `invalid string or character` | Unterminated quote or unknown escape sequence |
| `expected an expression` | Missing operand expression |
| `value out of range` | Value outside operand, 24-bit arithmetic or `-32768..65535` range |
| `forward reference too complex` | More than one undefined name or offset outside `-128..+127` |
| `must be known here` | Forward reference in `EQU`, `ORG`, `DS`, `ALIGN` or `%IF` |
| `symbol already defined` | Duplicate label or equate in the same scope |
| `undefined symbol` | Global label never defined by the end of the root file |
| `private label not defined before this global label` | Private `.name` used in a scope without a matching definition |
| `private label before any global label` | Private `.name` used or defined before the first global label |
| `relative jump out of range` | `jr` or `djnz` target lies outside `-128..+127` bytes |
| `unexpected text` | Extra tokens at the end of a statement or on a `%` line |
| `out of memory` | Symbol table and pending references met the 4 KiB image window |
| `line too long` | Code before `;` exceeds 128 characters |
| `cannot open file WSBASE.ASM` | TAS could not open the named file. For a missing include, the line number points to the `%INCLUDE` directive. |
| `invalid %INCLUDE` | Malformed `%INCLUDE` filename |
| `include cycle` | A file directly or indirectly includes itself |
| `includes too deep` | Nesting exceeds 9 files or total source files exceed 255 |
| `directive not supported` | Refused directive such as `INCBIN`, `%DEFINE` or `%LINE` |
| `division by zero` | `/` or `%` with a zero right-hand operand |
| `expression too deep` | Expression nesting exceeded the stack limit |
| `disk write failed` | Card full or write error on output or work file |
| `not relocatable` | Address arithmetic that `.SVC` relocation cannot represent |
| `COM output selected. COM must start at 0100H.` | `.COM` output has an origin other than `0100h` |
| `ORG goes backward` | `ORG` moves below the current assembly address |
| `INIT and REMOVE required` | `.SVC` driver is missing an `INIT` or `REMOVE` label |
| `operands are not valid` | Check the operand combination and any known byte value. `ld a,300` and `ld a,-1` both fail. Use `$FF` for −1. An oversized byte from a later label gives `value out of range` |
| `unbalanced %IF` | Missing `%ENDIF` or unmatched `%ELSE`/`%ENDIF` in a file |
| `read-only` | Target output or `.TBG` file is marked read-only |
| `source read failed` | Disk read error while reading a source file |
| `rename failed` | Could not rename temporary work file to final output |
