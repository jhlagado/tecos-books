---
title: Read and write a file
parent: Tecos
nav_order: 10
nav_group: "Writing programs"
---

# 10. Read and write a file

The command `show hello.txt` prints the contents of `HELLO.TXT`.
To read the file, SHOW needs a file name, a position within the file and memory for the
incoming bytes. The BDOS keeps the name and position in a file control block.
It transfers the data separately in fixed-size records. Writing uses the same
two pieces of storage.

## The name from your command line

In `SHOW HELLO.TXT`, SHOW is the program and HELLO.TXT is its argument. The
CCP prepares that argument before starting SHOW at `0100h`. Its argument
storage is in *page zero*, the first 256 bytes at `0000h–00FFh`. This is below
the program and includes the BDOS jump at `0005h` used in Chapter 9.

The text after the program name is the *command tail*. Its length is at
`0080h` and its characters begin at `0081h`, including the leading space. The
CCP capitalises letters before program entry. Thus `SHOW b:hello.txt x`
supplies length 14 and text ` B:HELLO.TXT X`, followed by a zero.

The BDOS needs a drive, name and type in separate fields. For the first
argument the CCP has already separated them into a *file control block*, or
FCB, at `005Ch`. The full FCB occupies 36 bytes. File calls use it to identify
the file and retain operation state between calls. A program with a file-name
argument can start with this default FCB.

The drive byte is 0 for the current drive or 1 to 16 for A to P. Eight
space-padded name bytes follow it and then three type bytes. The example's
drive byte is 2 for B. Its eleven name and type bytes have this layout in
memory:

```text
HELLO   TXT
```

No full stop separates those fields. The file belongs to the current user
area on that drive. These drive codes cover CP/M's range but selecting an
unmounted drive produces a selection error.

The CCP also parses the second name at `006Ch`. For the example its first
sixteen bytes begin with 0 and a space-padded `X`. The second name starts 16 bytes into the first FCB, in the space
that will hold the first file’s allocation map. File operations on
the first FCB change some of those bytes. A program using both names must copy
the second default's first sixteen bytes into its own cleared 36-byte FCB
before opening the first. That copy also survives reuse of the command tail.

## A file's position in the FCB

Reading needs more than the twelve name bytes. A complete FCB includes another
twenty-four bytes for file state. The BDOS transfers 128-byte units called
*records*. Position fields identify the next record while other fields
describe allocated storage:

| FCB byte offset | Contents |
| --- | --- |
| 0 | Drive code, 0 for current or 1 to 16 for A to P |
| 1–8 | Eight name bytes, padded with spaces |
| 9–11 | Three type bytes, padded with spaces |
| 12 | `EX`, the low part of the extent number |
| 13 | `S1`, reserved bookkeeping space, initially zero |
| 14 | `S2`, the higher extent bits and BDOS state flags |
| 15 | `RC`, the record count for the current extent |
| 16–31 | The sixteen-byte allocation map maintained by the BDOS |
| 32 | `CR`, the current sequential record |
| 33–35 | `R0`, `R1` and `R2`, the random-record field |

For sequential access, think of the file as groups of 128 records.
Each group is an *extent*. `EX` and `S2` identify the extent and `CR`
selects the next record in it, normally 0 to 127. The BDOS advances to another extent at the boundary.
Retaining the full FCB between calls preserves this position and the
allocation map. Appendix A explains the fields and random-record operations.

In the default FCB, `CR` is byte 32 at `007Ch`. The CCP clears it before entry
and SHOW clears it again before reading. A newly constructed FCB needs zeroed
state after its drive/name/type fields and `CR = 0`. Open leaves `CR`
unchanged. Clearing that byte rewinds the current extent only. To reread from
the start after crossing extents, clear `EX`, `S2` and `CR` before reopening.
Here `CR` means current record. In a text file, CR means carriage return.

## A record buffer

File state stays in the FCB while transferred bytes go through a separate
buffer. The BDOS calls the buffer's address the *DMA address*. Despite the
historical name this is a memory transfer address, not a hardware DMA request.
Its initial value is `0080h`, with space for a 128-byte record. Function 26
selects another buffer using the address in `DE`.

A first read into the default buffer overwrites the command tail. Copy any
argument text still needed before reading. SHOW only needs the parsed FCB,
which ends below `0080h`, so its name and file position survive the transfer.

Function 15 opens the file through the FCB address in `DE`. It copies
directory fields and the allocation map into the FCB. A successful result in
`A` is 0 to 3, the entry's slot in a directory record. `FFh` reports no
matching file extent. A test for zero alone would wrongly reject three
successful results.

Function 20 reads the next record into the selected DMA buffer and advances
the FCB position. It returns 0 for a read or 1 when no next record exists.
SHOW uses these calls:

| Function | Name | Takes | Returns |
| --- | --- | --- | --- |
| 15 | Open file | `DE`: the file's FCB | `A`: 0 to 3 for success, FFh if there is no matching extent |
| 20 | Read sequential | `DE`: the file's FCB | `A`: 0 for a record read, 1 at the end of the file |

Only a successful read supplies valid buffer data. Any other result can leave
bytes from an earlier transfer. Disk I/O errors have the separate path
described below. Under the default error mode used by SHOW, an error prints a
message, waits for a key and ends the program through warm boot.

SHOW leaves file data unchanged so its FCB needs no close. A writer must close
its FCB before exiting. Warm boot flushes cached writes but cannot close FCBs
left in the program's memory. The write sequence below separates those
completion steps.

![The FCB holds file state. A separate 128-byte DMA buffer holds transferred data and initially overlaps the command tail.](/images/tec-os/fcb-and-buffer.svg)

## SHOW reads a text file

The complete SHOW program reads through the default FCB and DMA buffer, then
prints the characters it receives:

```asm
; SHOW NAME: print the text file NAME on the console.
BDOS equ $0005
FCB equ $005C    ; the CCP's FCB for the first name
DMA equ $0080    ; where the BDOS reads a record

  org $0100
  xor a
  ld (FCB+32),a  ; read from the first record
  ld de,FCB
  ld c,15        ; open the file
  call BDOS
  inc a          ; FFh: no such file
  jr z,NOFILE
NEXT:
  ld de,FCB
  ld c,20        ; read the next record into DMA
  call BDOS
  or a
  ret nz         ; no more records
  ld hl,DMA
  ld b,128
PUT:
  ld a,(hl)
  cp $1A         ; ^Z ends a text file
  ret z
  push hl
  push bc
  ld e,a
  ld c,2         ; print the character in E
  call BDOS
  pop bc
  pop hl
  inc hl
  djnz PUT
  jr NEXT
NOFILE:
  ld de,NOMSG
  ld c,9
  jp BDOS        ; print, and return from there
NOMSG: db "No such file",13,10,"$"
```

After open, `INC A` turns failure's `FFh` into zero and sets the zero flag for
`JR Z,NOFILE`. Success continues at `NEXT`. The loop reloads `DE` and `C` for
every function-20 call. It uses no register value left over from the earlier
call. A zero result starts `PUT` with `HL` pointing to DMA and `B` counting
128 bytes.

For each byte `PUT` calls function 2 with the character in `E`. Its `PUSH` and
`POP` pairs preserve `HL` and `BC` as explained in Chapter 9. `INC HL` moves to the next byte and `DJNZ PUT` reduces the count in
`B` by one. When it reaches zero, `JR NEXT` starts another read.

CP/M files contain whole records but text can finish partway through the last.
The conventional marker is `^Z`, byte `1Ah`, which SHOW tests before printing.
Without that marker SHOW continues until function 20 returns 1. The PC command
`tecvol put --text` appends `^Z` and pads the final record with it.

`NOFILE` prints `No such file` through function 9. Its `JP BDOS` adds no stack
word so the routine returns through the inherited CCP address and ends SHOW.
With no argument the default name is blank and produces the same message. This
message alone does not report failure to a later command. Chapter 13 explains
that return-code convention.

### The card and output

On a fresh starter card, type `b:` and then `ted show.asm`. Enter the
listing. Enter keeps the indent. Once you’ve typed two spaces, start
the next instruction straight away. Press Backspace twice before a
label. Type the two spaces again on the first indented line after each
label. Save with `Ctrl+S` and leave with `F10`. Type `ted hello.txt`.
Enter `First line.` and press Enter, then enter `Second line.` and press
Enter again. Save and leave as before. At `B:STORE>` type `tas show`.
When you see `SHOW.COM written`, type `show hello.txt`. You should see
both lines. Try `show nosuch.txt` to see the missing-file message.

To prepare the same files on a PC for the recorded run, save the listing
as `show.asm` in the Tecos repository and work on a copy of the starter card:

```sh
cp dist/starter.img show.img
printf 'First line.\nSecond line.\n' > hello.txt
node tools/tecvol.mjs put show.img B show.asm --text
node tools/tecvol.mjs put show.img B hello.txt --text
```

TAS on the card produces a 72-byte program. Build SHOW with `tas show`, then try `show hello.txt` and
`show nosuch.txt` to compare a successful read with a missing file.

<!-- Tecos babd76e4, ROM 9e21d026, starter 198: node tools/capture.mjs --card show.img B: 'TAS SHOW' 'SHOW HELLO.TXT' 'SHOW NOSUCH.TXT'. Complete captured console transcript. -->
```text
Tecos 0.1
For help, type HELP.
47062 bytes RAM free
A:WORK>B:
B:STORE>TAS SHOW
SHOW.COM written

B:STORE>SHOW HELLO.TXT
First line.
Second line.

B:STORE>SHOW NOSUCH.TXT
No such file

B:STORE>
```

The first run prints the file and the second prints SHOW's error text.
After either program exit the command processor emits the blank line before
its next prompt.

## Making and writing a file

After writing the last record, close the file so the directory records
its size and which blocks it occupies.
For a new file prepare all 36 FCB bytes with the drive, space-padded name/type
and zeroed state. Choose an unused name. Function 22 creates an entry for a
new file and does not replace an existing file.

For `NOTE.TXT` on the current drive the FCB's drive byte is 0. Its eleven name
and type bytes have this layout in memory:

```text
NOTE    TXT
```

Reserve a complete FCB and a separate 128-byte buffer. Fill the buffer
before the write. Reload the inputs for each call and check the result
before going on.

| Step | Call and required result |
| --- | --- |
| Make the new file | `C = 22`, `DE` = FCB address. Accept `A` from 0 to 3. `FFh` means no directory entry was available |
| Select the data buffer | `C = 26`, `DE` = the 128-byte buffer's address |
| Write a record | `C = 21`, `DE` = FCB address. Continue only for `A = 0` |
| Finish the file state | `C = 16`, `DE` = FCB address. Close succeeds for `A` from 0 to 3. `FFh` means the extent's entry was not found |
| Flush pending card writes | `C = 48`. `A = 0` reports success. `FFh` reports a failed flush |

A write transfers every byte of the 128-byte buffer. A two-letter text line
followed by CR and LF uses four bytes. Its remaining 124 bytes can be `1Ah`. A
binary file uses those bytes as data with no special interpretation of `1Ah`.
Save this program as `write.asm` on B: with TED. It first tries to open
NOTE.TXT. If that succeeds, the name is taken and the program leaves
the file alone. For a new file, `ds` supplies the 24 zero bytes at the
end of the FCB and the 124 padding bytes at the end of the record.

```asm
  org $0100
  ld de,file
  ld c,15        ; Already there?
  call 5
  inc a
  jr nz,exists

  ld de,file
  ld c,22        ; Make NOTE.TXT.
  call 5
  inc a
  jr z,failed
  ld de,line
  ld c,26        ; Select the buffer.
  call 5
  ld de,file
  ld c,21        ; Write one record.
  call 5
  push af        ; Keep write result.
  ld de,file
  ld c,16        ; Close even on error.
  call 5
  inc a
  jr z,badclose
  pop af
  or a
  jr nz,failed
  ld c,48        ; Flush the cache.
  call 5
  or a
  ret z
  jr failed
badclose:
  pop af
failed:
  ld de,error
  jr say
exists:
  ld de,taken
say:
  ld c,9
  jp 5

error: db "Write failed$"
taken: db "NOTE.TXT exists$"
file: db 0,"NOTE    TXT"
  ds 24,0
line: db "OK",13,10
  ds 124,$1A
```

At `B:STORE>` type `tas write &write`, then `type note.txt`. You should
see `OK`. Run `write` again and you’ll see `NOTE.TXT exists`. If you
already have NOTE.TXT, use an empty practice volume for the first run.

The close call changes A, so the program saves AF after the write. With the result
on the stack, the program can close a partial file and still report a
failed write. Both paths after close take the saved word off the stack.
If a failed write leaves a partial file, check that it’s your practice
file and use `del note.txt` on B: before trying again.

A successful function 21 updates `CR`, the record count and allocation state.
Refill the buffer before each following write. The DMA address stays selected
until another call changes it. Ordinary write results are 0 for success, 1 for
no directory space for the next extent and 2 for no free disk block. Count a
record as stored only after success.

## Close, flush and errors

Close copies a modified FCB's record count and allocation state into the
directory. Flush transfers pending cache contents to the card. A flush cannot
reconstruct file state left only in an unclosed FCB. Warm boot performs the
flush but does not close FCBs after a program ends.

On every volume Tecos writes all changed data blocks to the card before
the directory block, even if a block is only partly full. A close that writes the
directory performs this ordering. An unmodified FCB may close without a
directory write. Function 48 supplies an explicit flush after closing. Chapter
19 explains the cache ordering and failures.

A write result of 1 or 2 can follow earlier successful records. Close that
partial file and check the close result before reporting progress. A failed
close leaves the intended file incomplete. Handle returned disk errors too
before reporting how much was stored.

Default disk-error handling prints `Bdos Err On` with the drive and cause,
waits for a key and warm-boots out of the program. Function 45 selects
returned errors. With `E = FFh` the call returns `A = FFh` and a code in `H`
without printing. With `E = FEh` it prints first and returns the same values.
Appendix A gives the causes and contracts.

SHOW uses the default mode and exits on a nonzero read result. An adaptation
using returned errors must distinguish failure from ordinary end of file. It
must also avoid processing stale buffer data or reporting success after an
error. Warm boot resets the error mode.

Function 30 sets file attributes through bits in the FCB's name/type fields. A
program can use it to set the system attribute described with DIR. Check its
result as with other file calls. Appendix A defines the attribute bits.

A failed directory update is lost even if the data reaches the card.
For `Write pending`, see [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).
