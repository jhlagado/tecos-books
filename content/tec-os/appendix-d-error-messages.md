---
title: D. Error messages
parent: Tecos
nav_order: 104
nav_group: "Reference"
---

# Appendix D. Error messages

A failed command can leave part of a file written. Find the message in the
section for the operation that failed. In the tables, `d` is a drive letter,
`n` a decimal number, `NAME` a command or file name, `LABEL` a volume label
and `nn` a hexadecimal code. [Appendix F](appendix-f-tecvol.md) describes
`tecvol` on a PC. [Chapter 28](diagnose-the-machine.md) covers the
separate board diagnostics loaded by MON-3.

## Program messages

| Message | Where to look |
| --- | --- |
| `Save failed 16` | The target is read-only. Keep TED open and save under a different name. See [TED save codes](../ted/keys-limits-and-error-codes.md#startup-and-save-error-codes). |
| `Too big` | Check whether Commander was comparing free space, handling a file or expanding a menu command. See [Commander messages](../commander/commander-reference.md#messages). |
| `relative jump out of range` | Count from the instruction after the jump. The displacement must fit in −128 to +127 bytes. See [TAS errors](../tas/directives-operators-limits-and-errors.md#error-messages). |

For a BASIC program, look up [editor and runtime messages](../basic/keys-prompts-and-errors.md#messages-during-editing-and-running)
or [BASC compiler errors](../basc/commands-and-error-messages.md#errors-with-a-basic-line-number).

## Cold boot

Cold boot checks RAM before printing the banner. If the check fails,
Tecos sends the message below only to the serial port and stops in a
loop. Check the serial terminal even if you normally use the LCD.

| Message | Cause | Remedy | See |
| --- | --- | --- | --- |
| `Tecos needs 64K RAM` | The bank window at `8000h–BFFFh` failed the RAM patterns or the bank probe did not find EXPAND 1 behind it. | Fit the required 32 KiB RAM chip in U9 and check the configuration, then reset. | [Appendix G](appendix-g-tec-1g.md) |

## The diagnostic prompt

When a card fails initialisation or mounting, cold boot stops after the
banner and prints `No volume mounted, error nn` followed by `R retry>`.

With the matrix keyboard enabled, look for the prompt on the character LCD. Otherwise use the serial terminal. Press `r` to
initialise the card and try mounting it again. The key is echoed as typed
and uppercase R also works. Any other key repeats the prompt.
[Chapter 28](diagnose-the-machine.md) explains the prompt.

Codes `01h` to `04h` and `0Bh` identify failures during card initialisation.

| Code | Cause | Remedy | See |
| --- | --- | --- | --- |
| `01` | `CMD0` did not return idle reply `01h` in 10 tries. An empty socket gives this code. | Insert a card and press `R`. | [Chapter 18](card-blocks-and-volumes.md) |
| `02` | `ACMD41` did not return ready in 256 tries or `CMD55` returned an error bit. | Retry with `R`. If the fault persists, use another card. | [Chapter 18](card-blocks-and-volumes.md) |
| `03` | `CMD58`, which reads the addressing type from the OCR, failed. | Retry, then use another card if it still fails. |  |
| `04` | `CMD16` failed to set a standard-capacity card's block length to 512 bytes. | Retry, then use another card if it still fails. |  |
| `0B` | The `CMD8` reply echoed a voltage range other than 2.7 to 3.6 V or a check pattern other than `AAh`. | Use another card. |  |

Codes `05h` to `0Ah` are the SD card driver's codes for a block read or write.
They do not reach this prompt directly.
The driver stores them in `SDERR`, with no later reader in the ROM. A failed
table read during mounting becomes code `20h`. A failed BDOS transfer gives
a disk error. If a data block fails to write at warm boot, Tecos keeps it for
another attempt. See `Write pending`, `Cache clear` and `Write error`
below. The
`CD` command's refusals are in their own table below.

| Code | Meaning |
| --- | --- |
| `05` | The card rejected the command |
| `06` | No read data token arrived within 65,536 polls |
| `07` | The write response was not accepted, including no response within 16 polls |
| `08` | The card stayed busy for 65,536 polls |
| `09` | The block is 4 GiB or more into a standard-capacity card, rejected before any command |
| `0A` | A non-`FFh` byte other than the `FEh` start token arrived while waiting for read data |

These are polling bounds, not measured deadlines. Code 05 precedes block-data transfer. Codes 07 and 08 can follow
transmission of all 512 bytes so neither establishes rollback of a write.

Codes `20h` to `2Ah` come from the ROM's `MOUNT` routine, its check of the
container. The first check to fail stops the mount and no drive stays mounted.
[Appendix E](appendix-e-container-format.md#the-checks-and-their-codes) gives
every check in order and
[Chapter 18](card-blocks-and-volumes.md) explains them.

| Code | Cause |
| --- | --- |
| `20` | Block 0 or an extension block of the volume table could not be read. |
| `21` | Block 0 does not begin with `TECOSVOL`. |
| `22` | The container's major version is unsupported. |
| `23` | The header or descriptor size is wrong or the applicable drives field exceeds 3. |
| `24` | The volume count is zero, above 8 for format 1.0 or above 127 for a later minor version. |
| `25` | The header checksum or applicable extension-table sum differs. |
| `26` | Bad descriptor fields: zero id, invalid flags or geometry, length differing from its geometry or a zero/misaligned start. |
| `27` | A volume's exclusive end overflows 32 bits, exceeds the declared container or exceeds `800000h` on a standard-capacity card. That card's last addressable block is `7FFFFFh`, within its first 4 GiB. |
| `28` | A volume starts before the preceding volume's end. |
| `29` | A drive is invalid, is outside the header's requested drive count when that count is nonzero or is assigned twice. |
| `2A` | No volume is assigned to drive A. |

`R` retries a read that failed with `20h`. A repeated read failure or a
structural fault requires inspection of the card. Preserve a copy before
changing it, following the procedure in
[Chapter 6](cards-on-the-pc.md#recovery-after-a-power-cut).

`tecvol verify` checks both container and directory faults. `get` validates
the container before extracting anything, so a failed container check
prevents a file read. It does not perform `verify`'s complete directory
check. `create` and `put`, or a starter recipe, can construct a fresh image.

The browser uses a high-capacity card model and rejects truncated images
before opening them. It therefore does not reproduce the standard-capacity
limit or Chapter 18’s short-image failure through **Import image…**. Other code
27 causes remain ROM checks, including end overflow and the declared
container bound.

<a id="the-lcd-s-words"></a>

## Shell recovery

The ROM normally starts `SHELL.COM` from SYSTEM. On the starter card, SYSTEM
is fixed on C, with WORK on A and STORE on B. On a card without the
8 MiB geometry on C, the ROM uses A for system files.

| Message | Cause and action |
| --- | --- |
| `Cannot run SHELL.COM` | The ROM could not load the selected shell or the shell repeatedly returned without taking a line or reaching its prompt. The ROM drops the interrupted line and script and tries `CMDR.COM` from SYSTEM. If Commander starts, use it to copy a working `SHELL.COM` to SYSTEM. |
| `Repair SYSTEM from B` | Neither system program could be started by the loader. The ROM prompt can still run a program from an explicit drive. If B holds a working copy, type `b:shell.com copy b:shell.com c:` on the starter card. Use `a:` as the destination when A is the system drive. Check the destination before confirming a replacement. The first shell name runs the copy on B for one command. The second names the file to copy. Restart after the copy succeeds. |

Holding a keypad key through cold start skips the automatic shell and
startup script. Once the shell starts normally it reads SYSTEM's
`STARTUP.CMD` if present.

## The CCP's failures

### `NAME?`

At the ROM prompt a refused program or service produces the command word
followed by `?`. This includes shell commands such as `dir` when the ROM
is running without the shell. Check the spelling, drive and file type.
An explicit drive confines the search to that drive. An unqualified
program or service can be found on SYSTEM after a miss on the current
drive. Explicit executable types are `.COM`, `.SVC` and `.MN3`.
A bare name can resolve to a COM, service or MON-3 program.

With the shell active, a missing command can be tried as a script on the
named or current drive. A refused executable can give `Cannot run`
followed by the command word. This includes an unsupported type or a
program that would overrun the space available below the BDOS. A BDOS
disk error can instead take the disk error path described below.

| Message | Cause and action |
| --- | --- |
| `NAME not found` or `Not found` | A command, script or file lookup failed. Check the name and drive. A file in a different user area is outside the prompt's search of user area 0. |
| `No such drive d:` | The requested drive is outside A to C. Check the drive letter. |
| `Script already open` | A script tried to open another script. Run the second script from its own prompt. |
| `command &command` | A line starts with a conditional `&` piece. Give it a preceding command on the same line. |
| `Line n failed` | A startup or script line ended in failure, stopping the script. Check the preceding diagnostic and the numbered line in the script. |
| `MON3 unavailable` | The shell could not run the MON-3 program because the service was unavailable or could not activate its restart handler. At the ROM prompt this gives `MON3?`. |

A shell failure normally sets `FF00h`. A following `&` piece is skipped
when the return code signals failure. A `!` piece can still run if the
command line survives. [Chapter 13](results-and-command-chains.md)
explains command chains.

### Files and services

| Message | Cause and action |
| --- | --- |
| `DIR [/W] [pattern]`, `TYPE file`, `DEL pattern`, `COPY source dest` or `MOVE source dest` | Check the operands against the usage printed by the shell. |
| `No matches` | The file pattern matched nothing. Check the drive and pattern. |
| `Invalid name` or `Same file` | Correct the filename or give a distinct destination. |
| `Directory full` or `Disk full` | Free directory entries or data space as indicated, or use another destination. |
| `Read-only` or `Drive error` | Check file attributes, volume protection and the drives involved. |
| `Read failed`, `Write failed` or `Close failed` | A transfer could not be completed. Inspect the destination for a partial file before retrying. |
| `Delete failed`, `Rename failed` or `Both files remain` | Check the names still present on disk before retrying. A move can leave both copies if removal of the source fails. |
| `Cancelled` | The operator stopped the operation. For a batch, check what was already processed. |
| `Script is running` | The operation would disturb the open script. Wait until the script exits before changing its file. |
| `Cannot unload` | There is no service to remove or the newest service refused removal. Check `services` and remove services newest first. |

Service installation can fail before INIT because the file is missing,
has the wrong magic or format, or fails a size, entry, space, dependency,
relocation or stack check. A format accepted by this ROM begins with
`D` and format byte 4. INIT can also refuse installation, and the loader
checks the records published by INIT before accepting the service.
Failed cleanup can retain reserved pages. Check `services` before
retrying. [Chapter 25](loading-and-removing-services.md) explains the
loader.

### Console selection

| Message | Cause and action |
| --- | --- |
| `CON display [width]` | Use `tty`, `crt`, `bat`, `uc1`, `glcd`, `vdp` or `lcd`. A colon after the name is optional. A width is a separate two-digit operand for CRT or VDP, as in `con vdp 40`. Choose 32, 40 or 80 columns. The same usage appears if the VDP driver refuses the width. |
| `VDP unavailable` or `GLCD unavailable` | The corresponding driver was unavailable or refused to load. The shell restores the previous console selection. Check the board, installed services and the matching `VDP.SVC` or `GLCD.SVC` on SYSTEM. |

An unavailable display on a script or startup `con` line passes quietly.
A startup service line also passes quietly when INIT reports an absent
device and cleanup leaves nothing resident. Syntax and width refusals
still report an error. See [Chapter 7](choose-a-console.md) for console
selection.

<a id="a-card-from-an-older-tecos"></a>

### Restoring system files

Back up the card before changing SYSTEM. Use the [PC card tools](appendix-f-tecvol.md)
if you can’t reach a working copy on B. Restore `SHELL.COM`, `CMDR.COM`
and the display services that match your ROM. In `STARTUP.CMD` select
the display with `con vdp 40` or `con glcd`.

## The BDOS's errors

By default the BDOS prints the disk error on a new line and waits for
a key. Any key ends the program through warm boot and cancels the
remaining commands on that line. A key typed during output can satisfy
the wait. Tecos saves `^S` and `^P` for input too.
A program can take the errors itself with BDOS function 45. With `E` = `FFh`
the error returns with `A` = `FFh`, `H` the code in the table and no message.
With `FEh` the message is printed first and the error returns the same way.
Returning an error preserves the remaining chain. A sequential read or write
that returns an error leaves
the FCB on the record it didn't read or write. Every warm boot puts the default
back.
[Chapter 20](a-file-through-the-bdos.md#errors-returned-or-reported) explains them and
[Appendix A](appendix-a-bdos-functions.md#the-errors) lists them by function.

| Message | Code | Cause | Remedy | See |
| --- | ---: | --- | --- | --- |
| `Bdos Err On d: Select` | 4 | No volume on the drive, a drive past C or `?` in an FCB drive byte outside function 17. On warm entry the CCP falls back to A if the saved drive has no volume. | Mount a volume on a usable drive or select another. | [Chapter 5](drives-and-user-areas.md) |
| `Bdos Err On d: R/O` | 2 | A write, make, delete, rename or attribute change on a drive protected by function 28. Close instead succeeds without writing. | Warm boot clears temporary protection. Correct a program that protects a drive before changing it. |  |
| `Bdos Err On d: R/O` | 2 | A change to a volume marked read-only, including changes attempted by file commands. That volume is not written. | Use a writable volume. Its protection is an on-card property, reapplied at login. |  |
| `Bdos Err On d: File R/O` | 3 | Delete, rename or sequential/random write reached a read-only file. Earlier successfully deleted entries can remain erased. | Set attributes with BDOS 30 or extract the file with tecvol and put it back with --force and without --ro. The CCP has no attribute-setting command. |  |
| `Bdos Err On d: Bad Sector` | 1 | A data or directory transfer failed. Earlier successful directory writes remain applied, including entries of the same file or earlier wildcard matches. The failing entry and later entries are not confirmed erased. A physical partial write can damage the failing card block. | Copy first and run tecvol verify on the copy. Inspect recoverable files and replace a persistently failing card. | [Chapter 6](cards-on-the-pc.md#recovery-after-a-power-cut) |
| `Bdos Err On d: Bad Sector` | 1 | A volume extends beyond the card and the card rejects the command. The ROM reports that rejection before transferring block data. | Use a card large enough for the container or build a smaller container with create. | [Chapter 18](card-blocks-and-volumes.md) |
| `Bdos Err On d: Bad Sector` | 1 | A file's allocation map names a block beyond the volume. Login and delete skip that invalid reference rather than indexing outside the vector. Access to the block fails. | A delete can remove the damaged entry if the required directory writes succeed. Verify a copy before further changes. | [Chapter 20](a-file-through-the-bdos.md) |

<a id="write-lost"></a>

## `Write pending`, `Cache clear` and `Write error`

Tecos can acknowledge a data write while the block is still in memory.
If a later card write fails, Tecos keeps the block for another attempt,
even across a warm boot.

| Notice | Meaning |
| --- | --- |
| `Write pending` | A write failed and data is still waiting. Keep the machine powered and the same card in place. |
| `Cache clear` | The pending queue has drained after an earlier warning. Check the file before relying on it. |
| `Write error` | A write failed and there is no pending retry for that failure. Check the file and directory. |

If the card came out, put the same one back. Tecos can write the
waiting blocks to whatever card is in the socket. Leave the power on
and wait for `Cache clear`, even if the prompt has returned. A cold
reset discards the queue.

Reopen the file and check the last change. A failed directory update
is lost even when every data block reaches the card. If necessary,
save again from a copy you still have. BDOS function 45 in silent
mode (`FFh`) defers the notice.

## `Disk reset failed` and `Enter retries`

Tecos could not reset the disk system or select the saved drive. No
command or program starts until the default disk is usable. Pending
data stays in memory. A startup line awaiting drive selection can run
once selection succeeds.

Make sure the same card is in the socket before pressing `Enter` to retry. The ROM waits for a carriage return and ignores
a line feed or other keys. This retries the disk reset without initialising
the card again. Use `R` only at the cold boot diagnostic prompt.

## `CD`

`cd` lists the card's volumes and sizes, `cd b:` displays the volume and
size on B, and `cd b:LABEL` attempts to mount a volume there. CD is a shell
command. A syntax, lookup or pre-mount refusal leaves the drive's volume in place.
A following conditional `&` piece is skipped on failure. [Chapter 5](drives-and-user-areas.md#changing-a-drive-s-volume)
describes changing volumes.

| Message | Cause and action |
| --- | --- |
| `CD [d:][volume]` | The label exceeds 11 characters or the command has extra text. Use bare `cd` for the list. |
| `LABEL not found` | No volume has the given label. Check the list from `cd`. |
| `LABEL is on d:` | The volume is already mounted on another drive. Use that drive or mount another volume there first. |
| `Script drive in use` | The target drive holds the running script. Use another drive or wait for the script to finish. |
| `C: SYSTEM is fixed` | C is the system drive. Choose A or B for the exchange. |
| `Cannot mount volume` | The mount service refused the change, for example because the new volume does not fit the drive's slot or flushing failed. Check the slot or recover the failed write before retrying. If an error was returned when reselecting the drive after the mount, the new volume can already be in place. Check with `cd d:`. |

## TED's load error

TED reports a load error and returns to the prompt when it cannot open the text for editing.

| Message | Cause | Action |
| --- | --- | --- |
| `EDIT error 03 Ln Cn` | The byte at that line and column is one TED rejects: a control other than tab, LF and a CR before LF, a byte from `7Fh` up, or a `00h` that is not part of a run filling the rest of the last record. Each byte counts as one column, a tab included. | Correct that byte on the PC and put the file again. A file that ends at its first `^Z`, or in `00h` filling the rest of its last record, opens without this error. |
| `EDIT error 04` | The document exceeds TED's text capacity. | Split it on the PC and open the resulting files individually. |
| `EDIT error 05` | TED could not reopen the file for loading. | Check the filename and drive. |

## The MON-3 session

Run an `.MN3` program by name after installing `MON3.SVC`. The ROM
loads it at `4000h` and asks the service to activate `RST 10h`.
[Chapter 5](drives-and-user-areas.md#a-mon-3-session) describes the
service.

| Message | Cause and action |
| --- | --- |
| `MON3 unavailable` or `MON3?` | The service is missing or could not activate `RST 10h`. Install it with `mon3.svc`. If another service holds the restart slot, unload it when safe or reset. |
| MON-3's error display on the digits | The program called an `RST 10h` function the service does not provide. Press a key to return to the program. |

## Lines that report no fault

These lines report progress or request input.

| Line | Meaning | See |
| --- | --- | --- |
| `Tecos 0.1 for TEC-1G` | The cold-boot console banner. | [Chapter 1](first-session.md) |
| `d: LABEL` | A mounted drive and volume at cold boot, with ` (read-only)` for a protected volume. | |
| `n files, n bytes` and `n free on d:LABEL` | The count and bytes of the files listed by the shell's DIR, and the drive's free bytes with its volume. The singular is `1 file`. On the character LCD, look for `n files, n B` and `n free`. | [Appendix J](appendix-j-command-reference.md#dir-and-type) |
| `[Press a key]` | The shell is waiting after a Commander command, a page of serial output or a `pause` command. At a listing pause, Esc, Q and q stop the listing, and Ctrl-C also drops the rest of the command line. An ordinary key continues. | |
| `Enter delete` or `Enter replace` | The shell is waiting for confirmation on the matrix keyboard. Check the displayed names before pressing Enter. Esc cancels. At a replacement prompt, N skips the current file and A accepts further replacements in that batch. | [Appendix J](appendix-j-command-reference.md#copy) |
| `Y then Enter delete` or `Y then Enter replace` | The same question on a serial terminal. Wait for `>` and press Y. `Enter confirms` and a second `>` follow. Press Enter there to proceed. | [Appendix J](appendix-j-command-reference.md#del) |
| `CON: display` | The effective console reported by the shell, such as `CON: LCD` or `CON: VDP`. | [Chapter 7](choose-a-console.md) |
| `NAME n` | SERVICES lists names and resident pages, newest first. Type `services` at the shell prompt. | [Chapter 5](drives-and-user-areas.md) |
| `d:LABEL` from CD | The drive and the volume now on it, also when it was already there. `cd LABEL` for the current drive prints nothing, since the prompt shows the volume. |  |
| `LABEL d:` from `cd` | One of the card's volumes and its mounted drive, if any. The listing also prints the volume size. |  |
