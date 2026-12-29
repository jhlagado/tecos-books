---
title: BASIC language reference
parent: BASIC
nav_order: 4
nav_group: Reference
---

# 4. BASIC language reference

Each listing below is a separate program. At the Tecos prompt type `basic`, enter one listing and press `F5`. Press `Space` at `[Edit]` to return to the listing. Before starting the next example, press `F10`, answer `N` at the save prompt to discard the example and type `basic` again. Save first if you want to keep your changes.

[Chapter 3](03-reference.md) lists the editor keys. To compile a saved program, use the [BASC command](../basc/03-reference.md).

- [Lines, names and values](#lines-names-and-values)
- [PRINT, INPUT and the keyboard](#print-input-and-the-keyboard)
- [Strings, LEFT$ and CHR$](#strings)
- [Arithmetic and functions](#arithmetic-and-functions)
- [FOR, NEXT, GOSUB and RETURN](#loops-and-subroutines)
- [IF, GOTO and ON](#branches)
- [DIM, DATA and READ](#arrays-and-data)
- [ON CHANGE and YIELD](#changes)
- [Files and serial input](#files-and-serial-input)
- [Error handling](#error-handling) and [ERR numbers](#run-errors)
- [Memory, ports and machine code](#memory-ports-and-machine-code)

## Lines, names and values

Number the lines from 0 to 63999 in increasing order. Leave gaps so you can insert lines. `F5` runs them from top to bottom. `F9` and `BASC` check the order and stop at a lower number. A line can hold up to 255 bytes. A colon separates statements on the same line. `REM` starts a comment that takes up the rest of the line. You can also use an apostrophe after the number or a statement, as in `10 PRINT 42 ' Answer`.

```basic
10 LET A=3:REM BASE
20 B=4
30 PRINT A+B
```

The answer is `7`. You can leave out `LET`, as on line 20. The expression to the right of `=` gives the new value, so `A=A+1` adds one to `A`.

| Form | Meaning |
| --- | --- |
| `A=3.5` | A 32-bit floating-point number. BASIC displays up to seven significant digits. |
| `A%=12` | A signed integer from −32768 to 32767. Conversion rounds down. |
| `A$="TEA"` | A string of up to 255 characters. Two quotes together, `""`, give the empty string. |
| `SWAP A,B` | Exchange two values of the same type. Either can be an array element. |
| `DEFINT A-C`, `DEFSNG A-C`, `DEFSTR A-C` | From here on, names beginning with A, B or C without a suffix denote integers, floating-point numbers or strings respectively. |

Start a name with a letter. Only the first two characters and the type distinguish variables. `COUNTER` and `COUPLE` refer to the same number. `CO%` and `CO$` are separate variables. Avoid keywords inside names. For example, BASIC reads `TO` at the start of `TOTAL` and `OR` in `SCORE`.

## PRINT, INPUT and the keyboard

```basic
10 INPUT "NAME";N$
20 PRINT "HELLO ";N$
```

At `NAME?` enter `PAT` and press `Enter`. The greeting is `HELLO PAT`. The space after `HELLO` is inside the quotes.

| Form | Effect |
| --- | --- |
| `PRINT A;B` | Print the values next to one another. Numbers include spacing. A final semicolon leaves the cursor on the same line. |
| `PRINT A,B` | Advance to the next 16-column print zone before printing `B`. `PRINT` alone ends the line. |
| `PRINT TAB(5);"X"`, `PRINT SPC(5);"X"` | Move to column 5 counting from zero or insert five spaces. `POS(0)` gives the current print position. |
| `CLS` | Clear the display and move to the top left. |
| `INPUT A$,B` | Read a line such as `PAT,3`. At `?REDO FROM START` re-enter the whole line. Check numeric fields and the 80-character limit. |
| `GET K$`, `K$=INKEY$` | Take a waiting character. With none waiting the result is `""`. |
| `KEY("A")` | Test the matrix key without consuming a character. The result is −1 while held and 0 otherwise. On a serial console it is 0. Write `KEY(` without a space. |
| `KEY(n)` | Test matrix position 0 to 63. Positions 0, 1 and 2 are Shift, Ctrl and Fn. |

## Strings

```basic
10 PRINT LEFT$("TEC",2);CHR$(65)
```

`LEFT$` takes the first two characters, `TE`. Character 65 is `A`, so the line prints `TEA`. To store the result, join the parts with `+` as in `A$=LEFT$("TEC",2)+CHR$(65)`.

| Form | Result |
| --- | --- |
| `LEFT$(s$,n)`, `RIGHT$(s$,n)` | The first or last `n` characters. `RIGHT$("TEC",2)` gives `EC`. |
| `MID$(s$,p,n)` | Up to `n` characters starting at position `p`, counting from 1. `MID$("HELLO",2,3)` gives `ELL`. Omit the last comma and count for the rest of the string. |
| `LEN(s$)` | The character count. `LEN("TEC")` gives 3. |
| `CHR$(n)`, `ASC(s$)` | Convert a code from 0 to 255 to a character or read the first code of a non-empty string. `ASC("ABC")` gives 65. |
| `STRING$(n,c)` | Repeat a code or the first character of a string. `STRING$(3,"*")` gives `***`. |
| `VAL(s$)`, `STR$(x)` | Read a number from text or turn a number into text. `VAL("12.5")` gives 12.5. `STR$(7)` includes a leading space for the sign. |
| `HEX$(x)` | Hexadecimal digits without leading zeros. `HEX$(255)` gives `FF`. |

## Arithmetic and functions

BASIC evaluates powers before a minus sign in front of a number. So `-2^2` gives −4 and `(-2)^2` gives 4. From highest to lowest, the order is `^`, unary minus, `*` and `/`, `\`, `MOD`, `+` and subtraction, comparisons, `NOT`, `AND`, `OR`, then `XOR`. Operators of equal priority work from left to right.

Use parentheses to group calculations. `2+3*4` gives 14 and `(2+3)*4` gives 20. Write a hexadecimal word with `&H`, as in `&HFF` for 255 or `&HFFFF` for −1.

| Form | Meaning |
| --- | --- |
| `+`, `-`, `*`, `/`, `^` | Addition, subtraction, multiplication, division and powers. `2^3` gives 8. |
| `7 \ 2`, `7 MOD 2` | Integer quotient 3 and remainder 1. BASIC rounds each operand down before division. The quotient drops its fraction towards zero. |
| `ABS(x)`, `SGN(x)`, `INT(x)` | Magnitude, sign and whole number rounded down. For −2.5 the results are 2.5, −1 and −3. |
| `SQR(x)`, `LOG(x)`, `EXP(x)` | Square root, natural logarithm and e raised to a power. Use a non-negative number for `SQR` and a positive one for `LOG`. |
| `SIN(x)`, `COS(x)`, `TAN(x)`, `ATN(x)` | Sine, cosine, tangent and inverse tangent. Angles are in radians. |
| `RND(1)`, `RND(6)` | A random fraction or, for a whole argument greater than 1, a whole number from 1 to that argument inclusive. |
| `RANDOMIZE 7` | Start a repeatable sequence with seed 7. `RND(-7)` also sets the seed. `RANDOM`, `RANDOMIZE` alone and `RND(0)` use the processor’s refresh register. |

```basic
10 DEF FNS(X)=X^2
20 PRINT FNS(5)
```

The result is `25`. In `DEF FNname(X)=expression`, the argument and result are numeric. Run the definition before calling the function. A later definition with the same name replaces it.

## Loops and subroutines

```basic
10 FOR I=3 TO 1 STEP -1
20 GOSUB 50
30 NEXT I
40 END
50 PRINT I*I
60 RETURN
```

The squares appear on separate lines in the order `9`, `4`, `1`. On the four-line LCD the first square scrolls off the screen before `[Edit]` appears. Each `GOSUB 50` saves the place to continue. `RETURN` takes you back to `NEXT I`. After the last square, `END` stops the program before it enters the subroutine again.

Use `FOR variable=start TO limit STEP increment` with a matching `NEXT variable`. Leave out `STEP increment` to count up by one. Finish an inner loop before the outer one. With an integer variable the limit and step round down, so `STEP .5` would give a step of zero.

`GOSUB line` calls a subroutine. `RETURN` resumes after the call. Both `END` and `STOP` finish the program.

## Branches

`IF condition THEN statement ELSE statement` runs the first statement for a nonzero result and the second for zero. The second part, beginning with `ELSE`, is optional. A line number after `THEN` or `ELSE` means a jump.

```basic
10 INPUT A
20 IF A=0 THEN 40
30 PRINT 1/A:END
40 PRINT "ZERO"
```

Enter `2` to get `.5` or `0` to get `ZERO`. A jump with `GOTO 40` would go straight to line 40 every time.

Compare values with `=`, `<>`, `<`, `>`, `<=` and `>=`. A true comparison gives −1 and a false one gives 0. `NOT`, `AND`, `OR` and `XOR` operate on bits. Both sides of `AND` are evaluated. Test a divisor on its own before dividing.

`ON N GOTO 100,200,300` selects line 100 for 1, 200 for 2 and 300 for 3. If there’s no matching destination, as with `N=0` or `N=4`, execution continues with the next statement. Use `ON N GOSUB 100,200,300` to return after the selected routine.

## Arrays and data

```basic
10 DIM A(2)
20 READ A(1),A(2)
30 PRINT A(1)+A(2)
40 DATA 5,7
```

`DIM A(2)` sets aside three elements, numbered 0 to 2. `READ` takes successive values from `DATA`, so the sum is `12`. Put `RESTORE` before another `READ` to start again at the first item. For two subscripts use a declaration such as `DIM B(3,4)`. Dimension an array once before using it.

## Changes

```basic
10 ON CHANGE X GOSUB 50
20 YIELD:X=3:YIELD
30 END
50 PRINT X
60 RETURN
```

The first `YIELD` calls line 50 and prints the initial value, `0`. The next one prints `3`. Add another `:YIELD` to line 20. With no further change you still get just two numbers.

`ON CHANGE X,A$,P(3) GOSUB 100` watches several values together. Dimension the array first. At each `YIELD` the routine runs once if any watched value has changed. BASIC checks again after the call, so a routine that keeps changing its own value can keep running. Hold `Ctrl+C` to interrupt it.

### Holding a key

Use the matrix keyboard and a 40-column display. On the 20-column LCD change `30` in line 40 to `18`. On serial, `KEY` always returns zero, so even Q won’t quit. Hold `Ctrl+C` to stop the program.

Start a new listing and press `F5` after entering these lines.

```basic
10 ON CHANGE X GOSUB 100
20 YIELD
30 IF KEY("A") AND X > 0 THEN X = X - 1
40 IF KEY("D") AND X < 30 THEN X = X + 1
50 IF KEY("Q") THEN END
60 GOTO 20
100 CLS: PRINT TAB(X); "*"
110 RETURN
```

Hold D to move the star right and A to move it back. Press Q to finish. Each time through the loop, `YIELD` gives the routine at line 100 a turn if X has changed. Release both keys and the star stays put.

Try replacing `KEY("A")` and `KEY("D")` with `KEY(5)` and `KEY(6)`. These are Left and Right. Up and Down are positions 3 and 4.

### One action per press

Run this as a separate program. Hold A, let go and hold it again. You should see `PRESS` twice. Press Q to finish.

```basic
10 ON CHANGE F GOSUB 100
20 F=KEY("A"):YIELD:IF KEY("Q")=0 THEN 20
30 END
100 IF F THEN PRINT "PRESS"
110 RETURN
```

F changes both when you press A and when you release it. Line 100 prints only when the key is down. A quick tap can fall between checks. Use `INKEY$` to read typed characters one at a time, including on serial.

## Files and serial input

Check `dir b:` first. To keep an existing `B:TRY.DAT`, use a free name in both `OPEN` statements. Running this listing replaces the file.

```basic
10 OPEN 1,"B:TRY.DAT","W"
20 PRINT#1,"TEA"
30 CLOSE 1
40 OPEN 1,"B:TRY.DAT","R"
50 INPUT#1,A$
60 CLOSE 1
70 PRINT A$
```

The program writes `TEA`, closes the file and reads the word back. Only line 70 prints it on the screen.

Use a channel number from 1 to 255. You can open one disk file and one serial connection together. `"W"` opens a replacement and `"R"` opens a file for reading. `CLOSE 1` commits a pending write on channel 1. An unhandled error discards pending output.

`PRINT#1,A` writes a value. Use one value per line or write a literal comma between fields. `INPUT#1,A` reads a field from a line of at most 80 bytes. `GET#1,A$` reads one character. Reading past the end gives a file error.

`OPEN 2,"TTY:"` opens the serial connection. Use `PRINT#2,"READY"` to send text and `INPUT#2,A$` to wait for a reply. Use a separate display for the console. A blocking serial read must finish before BASIC can check for a break.

## Error handling

```basic
10 ON ERROR GOTO 40
20 PRINT 1/0
30 END
40 PRINT ERR;ERL
50 RESUME 30
```

Line 40 prints `11` for division by zero and `20` for the line that caused it. `RESUME 30` continues at the numbered line. Always give a line number. For bare `RESUME` or `RESUME NEXT`, `F5` reports `Unfinished line`. With `F9` or `BASC` you get a syntax error.

`ON ERROR GOTO line` sets a handler. A trapped error disables it, so set it again to catch another error. `ON ERROR GOTO 0` turns it off. A keyboard break bypasses the handler.

### Run errors

Use `ERR` to choose what to do and `ERL` to find the line. For example, replace line 40 above with `40 IF ERR=52 THEN PRINT "FILE ERROR"`. The division by zero now gives no message. To try the other case, change line 20 to `20 OPEN 1,"B:ABSENT.DAT","R"` after checking that the file is absent.

| `ERR` | Message |
| --- | --- |
| 0 | `?NOT IMPLEMENTED` |
| 1 | `?NEXT WITHOUT FOR` |
| 2 | `?SYNTAX` |
| 3 | `?RETURN WITHOUT GOSUB` |
| 4 | `?OUT OF DATA` |
| 5 | `?ILLEGAL QUANTITY` |
| 6 | `?OVERFLOW` |
| 7 | `?OUT OF MEMORY` |
| 9 | `?BAD SUBSCRIPT` |
| 10 | `?REDIM'D ARRAY` |
| 11 | `?DIVISION BY ZERO` |
| 13 | `?TYPE MISMATCH` |
| 15 | `?STRING TOO LONG` |
| 18 | `?UNDEF'D FUNCTION` |
| 52 | `?FILE I/O` |

## Memory, ports and machine code

Save your listing before trying machine code. A write to the wrong address can damage the editor or Tecos. Use storage you’ve allocated, such as an integer array.

| Form | Effect |
| --- | --- |
| `FRE(0)`, `VARPTR(A%(0))` | Read the free byte count or the address of an array element. Allocate the array first with `DIM A%(9)`. |
| `PEEK(a)`, `POKE a,v` | Read or write a byte at address `a`. |
| `INP(p)`, `OUT p,v` | Read or write a byte on a Z80 port. Check the hardware assignment first. |
| `WAIT p,m,f` | Wait until `(INP(p) XOR f) AND m` is nonzero. Omit `,f` for zero. |
| `DEF CALL vi=ROM 3` | Name ROM service 3. Other forms are `DEF CALL vw="VDP",3,10` for a service, minimum version and entry or `DEF CALL ad=a` for a routine at address `a`. |
| `CALL vi,B=1`, `REG("B")` | Call the named routine with register B set to 1. Read B afterwards with `REG("B")`. Use the register assignments for the service you call. |

The words `RUN`, `LOAD`, `SAVE`, `VERIFY`, `LIST`, `NEW`, `CONT`, `CLR`, `CMD`, `SYS` and `USR` are reserved. Using them as operations gives `?NOT IMPLEMENTED`. Use the [editor keys](03-reference.md#editor-keys) to open, save and run listings.

<!-- Starter 164, Tecos 9657e636, apps/basec/docs/{guide,differences,call}.md, src/base/keywords.inc, src/card and test/programs.mjs. Disposable STORE, LCD and matrix keyboard. Open each listing with BASIC B:name and press F5. -->
