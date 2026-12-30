---
title: Commands and error messages
parent: BASC
nav_order: 3
folio: false
nav_group: Reference
---

# Commands and error messages {#_3-commands-and-error-messages}

- [The BASC command](#the-basc-command)
- [A missing destination](#a-missing-destination)
- [Errors with a BASIC line number](#errors-with-a-basic-line-number)
- [Source and command errors](#source-and-command-errors)
- [Files and recovery](#files-and-recovery)
- [Errors after a successful build](#errors-after-a-successful-build)

## The BASC command

At the Tecos prompt type `basc [drive:]name[.bas]`. The square brackets enclose parts you can leave out. Give one file name. BASC uses the current drive unless you specify another one.

| Command | Source | Command produced | To run it |
| --- | --- | --- | --- |
| `basc tri` | `TRI.BAS` | `TRI.COM` | `tri` |
| `basc b:trial.bas` or `basc b:trial` | `B:TRIAL.BAS` | `B:TRIAL.COM` | `b:trial` |

Check the destination with `dir` first. A successful build replaces an existing writable command of the same name. Use a fresh name for a trial. Keep `BASC.RTL` on the same drive as `BASC.COM`. On the starter card both are on `C:SYSTEM`.

The shell command reads the saved file. For an older Microsoft BASIC listing, [import a copy in BASIC](../basic/basic-language-reference.md#classic-listings) and save the converted program before compiling it. In BASIC, `Fn+9` saves changes first and returns you to the editor after compilation. A source error takes you to the offending row, even if two rows have the same number. Use `Ctrl+Shift+S` before `Fn+9` to build under another name.

Wait for `COM written` at the prompt or `COM WRITTEN` in the editor before trying the new command. After a failed build you may still have the previous command. Compare the answers as in [Chapter 2](compiler-errors-and-run-time-errors.md).

## A missing destination

Check that `B:GO.BAS` and `B:GO.COM` are free or choose another name. Open `basic` and enter this listing.

```basic
10 goto 30
20 print 42
```

Save it as `b:go.bas` with `Ctrl+S`, quit with `Fn+0` and type `basc b:go`. The message is `?UNDEF'D STATEMENT ERROR IN 10`. The number in the message tells you where the jump starts. The missing line is `30`.

Open `basic b:go`, change `goto 30` to `goto 20`, save and quit. Repeat `basc b:go`. After `COM written`, run `b:go`. It prints `42`.

## Errors with a BASIC line number

For an unnumbered line, `ROW` gives its position counting from 1 at the top of the file. Include comments and blank rows in your count. BASC checks the whole file, including lines beyond `END`. Correct the first error and compile again. A missing destination may only come to light after you’ve fixed a syntax error elsewhere.

| Message before `ERROR IN` | Cause and remedy |
| --- | --- |
| `?SYNTAX` | A statement is incomplete or has unexpected text. Check punctuation, brackets and spaces between keywords and names. Remove a line that contains only its number. |
| `?UNDEF'D STATEMENT` | A branch names a missing line or label. Check every destination in `GOTO`, `GOSUB`, `IF` and `ON`, including unused choices. |
| `?DUPLICATE LABEL` | Define each label once. Capital letters make no difference. |
| `?NAME TOO LONG` | Shorten the name to 16 characters or fewer throughout the program. |
| `?TYPE MISMATCH` | A string occurs where a number belongs or vice versa. Use `A$="7"` for text or `A=7` for a number. |
| `?NOT IMPLEMENTED` | A reserved word such as `RUN` has no operation in this BASIC. Remove it. Use `Fn+5` to run the listing. |
| `?OVERFLOW` | A number is too large or has too many digits. Check the decimal point and exponent. Use at most nine significant digits and three exponent digits. |
| `?FORMULA TOO COMPLEX` | The compiler ran out of space for the expression. Calculate part of it on a separate line and use the result in the next calculation. |

## Source and command errors

| Message | Cause and remedy |
| --- | --- |
| `Usage: BASC [d:]name` | The command lacks a valid source name. Give one name, for example `basc b:trial`. |
| `Bad line number` | Use a number from 0 to 63999 or leave the number out. |
| `Duplicate line` | This number repeats the previous numbered line, even if unnumbered rows intervene. Change one and check jumps to it. |
| `Line numbers must ascend` | A number is lower than the previous numbered line. Skip any unnumbered rows between them. Move or renumber the line and check the destinations. |
| `Invalid source byte` | The file contains a non-text byte. Check that you chose the listing. Save imported text as plain ASCII with ordinary quotes and line endings. |
| `Source changed` | The two compiler passes disagree. Keep the same card and source in place, reopen the saved listing and retry. If it recurs with unchanged input, keep the file and report the failure. |
| `Capacity exceeded` | Check for lines over 255 bytes, deep nesting or too many names. Split long lines and simplify expressions. A large command may exceed available memory. Check for old temporary files too. |
| `TPA too small` | There is too little program memory to start BASC itself. Retry on the standard starter setup with its normal memory allocation. |

## Files and recovery

| Message | Cause and remedy |
| --- | --- |
| `Build NAME.BAS` | BASIC has saved the listing and is starting BASC. Wait for the result. |
| `Save as .BAS` | Use `Ctrl+Shift+S` to save the listing with a `.BAS` extension and try `Fn+9` again. |
| `No BASC.COM` | BASIC can’t open the compiler. Check for `BASC.COM` on SYSTEM. |
| `Runtime library BASC.RTL not found` | Put `BASC.RTL` on the same drive as `BASC.COM`. |
| `Runtime library BASC.RTL does not match` | Restore the compiler and library together from the same starter card. |
| `Cannot load BASIC.COM` | BASIC could not load the interpreter and returns to editing. Save your work and check that `BASIC.COM` is available on the drive you started it from. |
| `Cannot reload BASIC.COM.` | With the card still in place, press a key other than `Esc` to retry. If you removed the card, reset the machine. Both `Esc` and a reset lose the whole program in memory. |
| `Output is read-only` | BASC reserves `BASIC`, `BASC`, `BASE`, `BASEC`, `BAZC` and `BAZ` as command names. An existing `.COM` can also be write-protected. Use Save As to give the listing another name, then build that copy. |
| `File I/O failed` | A file operation failed. Check the source drive and name, the runtime library, write access and free space on the destination. Inspect any retained files before retrying. |
| `Final close failed`, `Source close failed`, `Temporary close failed` | BASC could not close the named kind of file during cleanup. Read the earlier error first. Preserve the card contents and check the files on a copy. |
| `Temporary retained:` | The name that follows identifies a file left after a failed build. Record every name and back up the files before rebuilding. |

With two retained names the first is the new output, possibly incomplete. The second, with the extension `.$$B`, is the old command moved aside during replacement. Keep that backup until you’ve built and tested a fresh copy. Don’t run a partial file.

## Errors after a successful build

A running command returns to Tecos on an unhandled error. Open the source with `basic` and the same file name, correct the line and rebuild. Check the syntax in the [BASIC reference](../basic/basic-language-reference.md).

| Message | Cause and remedy |
| --- | --- |
| `?OVERFLOW` | A calculation exceeded the numeric range. Check the input and reduce the size of intermediate results. |
| `?DIVISION BY ZERO` | Test the divisor before dividing, as in [Chapter 2](compiler-errors-and-run-time-errors.md#a-zero-denominator). |
| `?ILLEGAL QUANTITY` | Check argument ranges, for instance a negative square root or a character code outside 0 to 255. |
| `?UNDEF'D FUNCTION` | Execute the matching `DEF FN` or `DEF CALL` first. Check the service name and version for a native call. |
| `?NEXT WITHOUT FOR`, `?RETURN WITHOUT GOSUB` | A loop or subroutine has no matching start. Check jumps into the middle of the code and put `END` before subroutines. |
| `?BAD SUBSCRIPT`, `?REDIM'D ARRAY` | Check the number and bounds of the subscripts. Run `DIM` once before the first use. |
| `?OUT OF DATA` | Supply enough `DATA` items for all the reads or use `RESTORE` to read them again. |
| `?STRING TOO LONG` | Shorten the result to 255 characters or split it between strings. |
| `?OUT OF MEMORY` | Reduce array sizes, stored text or the depth of calls. Check that subroutines return. |
| `?FILE I/O` | Check the channel, mode and file. Reading past the end also gives this error. Check how many values the writer saved. |

<!-- Starter 164, Tecos 9657e636, apps/basec/src/card/{data,errors,scan,return}.asm and docs/differences.md. LCD matrix trial on a disposable STORE volume, BASC B:GO with GOTO 30, then reopen, save GOTO 20, BASC B:GO and B:GO. -->
