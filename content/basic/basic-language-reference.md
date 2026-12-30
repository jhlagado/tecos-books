---
title: BASIC language reference
parent: BASIC
nav_order: 4
folio: false
nav_group: Reference
---

# BASIC language reference {#_4-basic-language-reference}

For the short programs, start each one in a fresh editor. At the Tecos prompt type `basic`, enter one listing and press `Fn+5`. Press `Space` at `[Edit]` to return to the listing. Before starting the next example, press `Fn+0`, answer `N` at the save prompt to discard the example and type `basic` again. Save first if you want to keep your changes.

See [Keys, prompts and errors](keys-prompts-and-errors.md) for the editor keys. To compile a saved program, use the [BASC command](../basc/commands-and-error-messages.md).

- [Lines, names and values](#lines-names-and-values)
- [PRINT, INPUT and the keyboard](#print-input-and-the-keyboard)
- [Strings, LEFT$ and CHR$](#strings)
- [Arithmetic and functions](#arithmetic-and-functions)
- [FOR, NEXT, GOSUB and RETURN](#loops-and-subroutines)
- [IF, GOTO and ON](#branches) and [named destinations](#named-destinations)
- [Multiline IF, DO and LOOP](#multiline-if-do-and-loop)
- [DIM, DATA and READ](#arrays-and-data)
- [ON CHANGE and YIELD](#changes)
- [Files and serial input](#files-and-serial-input)
- [Caverns](#caverns) and [classic listings](#classic-listings)
- [Error handling](#error-handling) and [ERR numbers](#run-errors)
- [Memory, ports and machine code](#memory-ports-and-machine-code)

## Lines, names and values

Line numbers are optional. You can number just the rows you want to refer to. Use numbers from 0 to 63999 in increasing order. Leave gaps for insertions. `Fn+5` checks for repeated numbers and runs the rows from top to bottom. `Fn+9` and `BASC` require each number to be greater than the previous one, skipping unnumbered rows. A line can hold up to 255 bytes. A colon separates statements on the same line. `REM` starts a comment that takes up the rest of the line. An apostrophe can do the same job.

```basic
10 let A=3:rem BASE
20 B=4
30 print A+B
```

The answer is `7`. You can leave out `LET`, as on line 20. The expression to the right of `=` gives the new value, so `A=A+1` adds one to `A`.

| Form | Meaning |
| --- | --- |
| `A=3.5` | A 32-bit floating-point number. BASIC displays up to seven significant digits. |
| `A%=12` | A signed integer from −32768 to 32767. Conversion rounds down. |
| `A$="TEA"` | A string of up to 255 characters. Two quotes together, `""`, give the empty string. |
| `SWAP A,B` | Exchange two values of the same type. Either can be an array element. |
| `DEFINT A-C`, `DEFSNG A-C`, `DEFSTR A-C` | From here on, names beginning with A, B or C without a suffix denote integers, floating-point numbers or strings respectively. |

Try this program in a fresh listing.

```basic
' Tickets sold at the door
Count=3
Cost=5
Total=COUNT*Cost
print Total ' takings
```

Press `Fn+5`. Three tickets at five dollars each give `15`. Change `Cost` to `6` and run it again for `18`. An apostrophe begins a comment. Inside quotes it’s part of the string. In a `data` statement it can be part of an item. The editor keeps the words of the comment as you typed them.

Look at the listing again. BASIC displays the keyword `print` in lower case and uses the first spelling `Count` for both occurrences. Case makes no difference when BASIC looks up a name. A name can have up to 16 characters. Every character counts, so `Count` and `Cost` hold different values even though both start with `Co`. Start with a letter and use letters, digits and underscores. A type suffix such as `%` or `$` comes after the name and is extra.

BASIC recognises whole keywords. You can use `Total` even though it starts with `to`. A keyword on its own is reserved. For example, use `MainLoop` for a label or variable. The name `Loop` is reserved even if you add a type suffix. Leave a space after `print` in `print Total`, since `PrintTotal` is a single name.

## PRINT, INPUT and the keyboard

```basic
10 input "NAME";N$
20 print "HELLO ";N$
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
10 print left$("TEC",2);chr$(65)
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
def fn Square(X)=X^2
print fn Square(5)
```

The result is `25`. Leave a space after `fn` each time. `FnSquare` would be a single name. In `def fn name(X)=expression`, the argument and result are numeric. Run the definition before calling the function. A later definition with the same name replaces it.

## Loops and subroutines

```basic
10 for I=3 to 1 step -1
20 gosub 50
30 next I
40 end
50 print I*I
60 return
```

The squares appear on separate lines in the order `9`, `4`, `1`. On the four-line LCD the first square scrolls off the screen before `[Edit]` appears. Each `gosub 50` saves the place to continue. `RETURN` takes you back to `next I`. After the last square, `END` stops the program before it enters the subroutine again.

Use `FOR variable=start TO limit STEP increment` with a matching `NEXT variable`. Leave out `STEP increment` to count up by one. Finish an inner loop before the outer one. With an integer variable the limit and step round down, so `STEP .5` would give a step of zero.

`gosub line` calls a subroutine. `RETURN` resumes after the call. Both `END` and `STOP` finish the program.

## Branches

`IF condition THEN statement ELSE statement` runs the first statement for a nonzero result and the second for zero. The second part, beginning with `ELSE`, is optional. After `THEN` or `ELSE`, you can jump to a line number or a label. A label is a name you give to a place in the program.

```basic
10 input A
20 if A=0 then 40
30 print 1/A:end
40 print "ZERO"
```

Enter `2` to get `.5` or `0` to get `ZERO`. A jump with `goto 40` would go straight to line 40 every time.

Compare values with `=`, `<>`, `<`, `>`, `<=` and `>=`. A true comparison gives −1 and a false one gives 0. `NOT`, `AND`, `OR` and `XOR` operate on bits. Both sides of `AND` are evaluated. Test a divisor on its own before dividing.

`on N goto 100,200,300` selects line 100 for 1, 200 for 2 and 300 for 3. If there’s no matching destination, as with `N=0` or `N=4`, execution continues with the next statement. Use `on N gosub 100,200,300` to return after the selected routine.

### Named destinations

Give the zero case a name and run the same calculation again.

```basic
input Value
if Value=0 then ZeroCase
print 1/Value
end
ZeroCase:
print "ZERO"
```

Enter `0`. BASIC jumps to `ZeroCase:` and prints `ZERO`. With `2` it prints `.5` and stops at `end`. Move the last statement up beside the label, as in `ZeroCase: print "ZERO"`. Both inputs give the same results as before.

For a label, use up to 16 letters, digits and underscores, starting with a letter. BASIC ignores case and keeps the first spelling. A label and a variable can share a name. Put the colon on the definition only. You can even write `40 ZeroCase:` and reach it with either `goto 40` or `goto ZeroCase`. Labels also work with `gosub`, `else`, `on error goto` and `resume`. An `on` list can mix names and numbers.

## Multiline IF, DO and LOOP

On starter 185 or later, end the opening line with `then` and put the statements below it. Use `elseif` for another test and `else` for all remaining cases. Only the first matching branch runs. Close the block with `end if`.

A `do` loop repeats the statements down to `loop`. Use `while` to repeat while a condition is true or `until` to stop when it becomes true. Put the test on `do` to check before the first pass or on `loop` to run the body at least once. Use only one test per loop.

`exit do` leaves the innermost loop. `continue do` skips the remaining statements in that loop and still checks its condition. See [Decisions and loops](loops.md) for a complete example.

## Arrays and data

```basic
10 dim A(2)
20 read A(1),A(2)
30 print A(1)+A(2)
40 data 5,7
```

`dim A(2)` sets aside three elements, numbered 0 to 2. `READ` takes successive values from `DATA`, so the sum is `12`. Put `RESTORE` before another `READ` to start again at the first item. For two subscripts use a declaration such as `DIM B(3,4)`. Dimension an array once before using it.

## Changes

```basic
10 on change X gosub 50
20 yield:X=3:yield
30 end
50 print X
60 return
```

The first `YIELD` calls line 50 and prints the initial value, `0`. The next one prints `3`. Add another `:yield` to line 20. With no further change you still get just two numbers.

`ON CHANGE X,A$,P(3) GOSUB 100` watches several values together. Dimension the array first. At each `YIELD` the routine runs once if any watched value has changed. BASIC checks again after the call, so a routine that keeps changing its own value can keep running. Hold `Ctrl+C` to interrupt it.

### Holding a key

Use the matrix keyboard and a 40-column display. On the 20-column LCD change `30` in line 40 to `18`. On serial, `KEY` always returns zero, so even Q won’t quit. Hold `Ctrl+C` to stop the program.

Start a new listing and press `Fn+5` after entering these lines.

```basic
10 on change X gosub 100
20 yield
30 if key("A") and X > 0 then X = X - 1
40 if key("D") and X < 30 then X = X + 1
50 if key("Q") then end
60 goto 20
100 cls: print tab(X); "*"
110 return
```

Hold D to move the star right and A to move it back. Press Q to finish. Each time through the loop, `YIELD` gives the routine at line 100 a turn if X has changed. Release both keys and the star stays put.

Try replacing `KEY("A")` and `KEY("D")` with `KEY(5)` and `KEY(6)`. These are Left and Right. Up and Down are positions 3 and 4.

### One action per press

Run this as a separate program. Hold A, let go and hold it again. You should see `PRESS` twice. Press Q to finish.

```basic
10 on change F gosub 100
20 F=key("A"):yield
25 if key("Q")=0 then 20
30 end
100 if F then print "PRESS"
110 return
```

F changes both when you press A and when you release it. Line 100 prints only when the key is down. A quick tap can fall between checks. Use `INKEY$` to read typed characters one at a time, including on serial.

## Files and serial input

Check `dir b:` first. To keep an existing `B:TRY.DAT`, use a free name in both `OPEN` statements. Running this listing replaces the file.

```basic
10 open 1,"B:TRY.DAT","W"
20 print#1,"TEA"
30 close 1
40 open 1,"B:TRY.DAT","R"
50 input#1,A$
60 close 1
70 print A$
```

The program writes `TEA`, closes the file and reads the word back. Only line 70 prints it on the screen.

Use a channel number from 1 to 255. You can open one disk file and one serial connection together. `"W"` opens a replacement and `"R"` opens a file for reading. `CLOSE 1` commits a pending write on channel 1. An unhandled error discards pending output.

`PRINT#1,A` writes a value. Use one value per line or write a literal comma between fields. `INPUT#1,A` reads a field from a line of at most 80 bytes. `GET#1,A$` reads one character. Reading past the end gives a file error.

`OPEN 2,"TTY:"` opens the serial connection. Use `PRINT#2,"READY"` to send text and `INPUT#2,A$` to wait for a reply. Use a separate display for the console. A blocking serial read must finish before BASIC can check for a break.

## Caverns

Use the VDP so you can read the description of each room. In [Workbench](../workbench/cards-displays-and-the-keyboard.md), open the VDP display. At the Tecos prompt, select the `BASIC` volume and set the display to 80 columns. Leave the three files `CAVERND1.TXT`, `CAVERND2.TXT` and `CAVERND3.TXT` beside `CAVERNS.BAS`. They contain the room descriptions.

```text
cd basic
con vdp 80
basic caverns
```

Press `Fn+5`. You start in a bark hut. Enter these commands one at a time.

```text
take compass
n
```

The door leads north. You should now read that you’re in a forest clearing with the hut behind you. The door to the south is locked. Type `quit`, then answer `n` at `Another adventure?`. Press `Space` at `[Edit]`.

### From the keyboard to the clearing

Use `Ctrl+F` to find `ReadCommand:` in the listing. Include the colon to find the definition. Here are the first two statements.

```basic
  gosub ReadInput
  if Order$=" n " then Order$=" north "
```

`ReadInput` puts a space at each end of your command and converts capitals to lower case. So typing either `N` or `n` gives `" n "`. The second statement expands that to `" north "`.

At `Prompt:` the program calls `ParseCommand`. The word `north` is a direction, so the search for a verb leaves `Verb%` at zero. In `Act:` the test `if Verb%=0 then FindDirection` takes you to the loop that searches the four directions. North comes first, so `Heading%` is zero when the program jumps to `Move`.

With the compass in your pack, you keep that heading. Find `FindExit:` and work out the two values for the hut, room 1.

```basic
  ExitIndex%=Room%*4+Heading%-3
  Dest%=Exits%(ExitIndex%)
```

For the hut, `1*4+0-3` gives 1. At the start of the game `ReadWorld` filled the exits from the `data` statements near the end of the listing. The first four numbers, `2,0,0,0`, belong to the hut. Its first exit leads to room 2. At `Arrive:` the assignment `Room%=Dest%` makes that your new room.

After `FinishTurn`, follow `ViewRoom` to `ShowRoom`. There’s light in the clearing, so the next stop is `ReadRoom:`. Each file covers 18 rooms. For room 2 the program opens `CAVERND1.TXT` on channel 1.

The first number in the file says how many lines describe the hut. The program reads both lines, then reads another count and the two lines for the clearing. This test selects the text you saw on the screen.

```basic
  if Idx%=Room% then print Text$
```

Quit the editor with `Fn+0`. Type `type cavernd1.txt` to see the two descriptions in order. Press `Esc` to stop the display and type `cd work` to return to your files. Type `con lcd` if you started on the four-line display.

## Classic listings

Some Microsoft BASIC listings run keywords and names together and distinguish variables by only the first two characters and their type. In such a listing `PRINTX=1` can mean `print X=1`. In Tecos BASIC it assigns 1 to a variable called `PRINTX`.

Try classic entry on a small example. Check that `SQUARE.BAS` is free on `WORK`, then type `basic /c` at the Tecos prompt. Enter the old spelling.

```basic
10 DEFFNS(X)=X*X
20 PRINTFNS(5)
```

Press `Fn+5` and check for `25`. Return to the listing and save as `square.bas`. Quit and open `basic square` without the switch. Look for `def fn S` and `print fn S(5)`. Press `Fn+5` to check for `25` again. Press `Space` at `[Edit]` and `Fn+0` to return to the Tecos prompt.

For an old file, work on a copy. For example, with `GAME.BAS` on `WORK`, check that `dir b:` shows no file of that name on `STORE`. Then enter these commands.

```text
copy game.bas b:
basic b:game /c
```

Check each warning before pressing `Enter` to continue. `Alias?` flags names such as `Count` and `Colour` that shared one value in classic BASIC. `Spelling?` flags a change of spelling and `Syntax?` calls for a check of the statement. Press `Esc` to cancel the import if you need to inspect the original.

The imported listing opens as `Untitled /C`. If two names were meant to share a value, choose one spelling and use it throughout the converted listing. Otherwise Tecos BASIC treats them as separate variables. Save it under a fresh name, quit and reopen it without `/C`. Compare the results with the original before compiling the saved copy.

## Error handling

```basic
10 on error goto 40
20 print 1/0
30 end
40 print err;erl
50 resume 30
```

Line 40 prints `11` for division by zero and `20` for the line that caused it. `resume 30` continues at the numbered line. Give `resume` a destination, either a number or a label. For bare `resume` or `resume next`, `Fn+5` reports `Unfinished line`. With `Fn+9` or `BASC` you get a syntax error.

Remove the number `20` and run the program again. You get `11` and `64000`. Before the first trapped error, `erl` is zero. After a trap it gives the line number, or `64000` for any unnumbered row. With the handler removed, the message would give the row’s position in the file. Put `20` back for the next example.

`ON ERROR GOTO line` sets a handler. A trapped error disables it, so set it again to catch another error. `ON ERROR GOTO 0` turns it off. A keyboard break bypasses the handler.

### Run errors

Use `ERR` to choose what to do and `ERL` to identify a numbered line. For example, replace line 40 above with `40 if err=52 then print "FILE ERROR"`. The division by zero now gives no message. To try the other case, change line 20 to `20 open 1,"B:ABSENT.DAT","R"` after checking that the file is absent.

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

The words `RUN`, `LOAD`, `SAVE`, `VERIFY`, `LIST`, `NEW`, `CONT`, `CLR`, `CMD`, `SYS` and `USR` are reserved. Using them as operations gives `?NOT IMPLEMENTED`. Use the [editor keys](keys-prompts-and-errors.md#editor-keys) to open, save and run listings.

<!-- Earlier examples checked on starter 164, Tecos 9657e636, apps/basec/docs/{guide,differences,call}.md, src/base/keywords.inc, src/card and test/programs.mjs. Disposable STORE, LCD and matrix keyboard. Open each listing with BASIC B:name and press F5. -->
