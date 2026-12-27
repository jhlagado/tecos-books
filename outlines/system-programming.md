# Writing programs for Tecos

Working outline for Tecos 0.1. Baseline for planning is starter 114 (Tecos ABI 6.12, `src/abi.inc`, `docs/rom-services.md`, `docs/memory-map.md`, `docs/services.md` and `programs/SAMPLE.ASM`). Every chapter builds and runs a complete Z80 program assembled with TAS on `A:WORK`, ending in a verified text-file reader (`SHOW`), hardware caller, chained tool and resident service (`COUNT.SVC`).

**Reader** · A Z80 assembly programmer who can edit and assemble files with TED and TAS. Assumes no prior knowledge of CP/M BDOS, file control blocks or Tecos resident services.

**Outcome** · Write standalone `.COM` programs that call BDOS console and file functions safely, manage stacks and page zero, query ABI 6.12 hardware services and card include libraries, report failure codes and chain commands, and build a removable `.SVC` resident service.

**Existing material** · Revises [09-call-tec-os.md](../content/tec-os/09-call-tec-os.md), [10-read-and-write-a-file.md](../content/tec-os/10-read-and-write-a-file.md), [11-memory-for-programs.md](../content/tec-os/11-memory-for-programs.md), [12-use-the-boards-devices.md](../content/tec-os/12-use-the-boards-devices.md), [13-results-and-command-chains.md](../content/tec-os/13-results-and-command-chains.md) and [14-write-a-resident-service.md](../content/tec-os/14-write-a-resident-service.md) for ABI 6.12 and the three-drive layout (`A:WORK`, `B:STORE`, `C:SYSTEM`). Updates Chapter 12 for retired selectors 1, 4, 5, 7 and 8 (replaced by `DIGTONE.INC` and `RTC.INC`), `VDP` v4 (replacing old `PICO`), `TN_ROW` (31) and `TN_FRESH` (30), and updates Chapter 14 for format 4, `TN_RES` (29), execution records (`EXRMV`) and `PZLDRV` (`0050h`). Authoritative interface tables live in [reference.md](reference.md) (Appendices A, B, C, G and H).

## Chapter sequence

1. A command that returns (revises Chapter 9)
2. Where does the record go? (revises Chapter 10)
3. Memory, stacks and raw console (revises Chapter 11)
4. Talking to the TEC-1G hardware (revises Chapter 12)
5. A useful failure and command chains (revises Chapter 13)
6. When state must stay in memory (revises Chapter 14)

## Part I. Calling Tecos and files

## 1. A command that returns

### 1.1 One character and a clean return

- **Starting file** · New complete program `PUTA.ASM` on `A:WORK` (`ORG $0100`, `ld e,'A'`, `ld c,2`, `call 5`, `ret`).
- **Reader knows** · Z80 registers, `ORG $0100` and assembling with `TAS`.
- **Question** · What state does Tecos hand a `.COM` program at `0100h`, and which registers survive a BDOS call?
- **Action** · Assemble `PUTA.ASM` with `tas puta`, run `puta`, then open `live puta` to inspect `SP`, the `0000h` word on the stack, `0005h` and the registers before and after `call 5`.
- **Evidence** · `puta` prints `A` and returns cleanly to `A:WORK>`. LIVE shows `0000h` on top of the 54-byte inherited CCP stack and confirms `AF`, `BC`, `DE` and `HL` may change across BDOS while `IX` and `IY` are preserved.
- **Paragraph beats** ·
  1. Enter, assemble and run `PUTA.ASM`. Point out the three contract points: entry at `0100h`, BDOS entry at `0005h` and return via `ret` (which pops `0000h` to warm boot, just as `jp 0` and BDOS 0 do).
  2. Trace `PUTA` in LIVE (or by adding a register-check loop) to verify what BDOS function 2 (`C = 2`, `E = byte`) takes and clobbers: never assume `BC`, `DE` or `HL` survive a BDOS call.
  3. Contrast `ret` with changing `SP`: a program that switches to a private stack must restore `SP` before `ret`, or exit with `jp 0` / BDOS 0.
  4. Link directly to [reference.md](reference.md) (Appendix A) for the complete BDOS register contract.
- **Figure P1** · Entry-state diagram of `PUTA.COM` at `0100h` showing `0000h` on stack, `0005h` BDOS jump and captured LIVE Register/Stack frames before and after `call 5`.

### 1.2 Strings, keys and edited lines

- **Starting file** · Complete runnable program `ASK.ASM` on `A:WORK` printing a prompt with BDOS 9 (`$`-terminated), reading an edited line with BDOS 10 and echoing it back, plus a small raw-key check with BDOS 6 (`E = FFh`).
- **Reader knows** · BDOS function 2 and register clobber rules.
- **Question** · When should a program use BDOS 9, BDOS 10 or direct console I/O (BDOS 6)?
- **Action** · Assemble and run `ASK.ASM`, type a name using `Backspace` and `Left`/`Right` in BDOS 10, then test BDOS 6 (`E = FFh` non-blocking poll returning `0` or key byte without echo).
- **Evidence** · BDOS 9 stops at `$` (`24h`). BDOS 10 fills `[max, count, bytes...]` with line editing and strips terminal escape sequences. BDOS 6 passes raw key bytes (including arrow escape sequences) and prints without BDOS tab expansion.
- **Paragraph beats** ·
  1. Introduce BDOS 9 (`DE` -> `$`-terminated string) and BDOS 10 (`DE` -> buffer starting with maximum length byte, returning actual length at `DE+1`).
  2. Assemble and run `ASK.ASM`, editing the typed line with `Backspace` before pressing `Enter` and verifying the echoed count and text.
  3. Contrast BDOS 1 / 10 (cooked, echoes, checks `^C`) with BDOS 6 (`E = FFh` raw non-blocking input, `E < FEh` raw output) and BDOS 11 (console status, noting ABI 6.11 preserves keys typed during output without `^S` pause or `^P` echo).
  4. State when to use each: BDOS 9/10 for line-oriented tools, BDOS 6 for interactive full-screen applications.
- **Figure P2** · Memory layout of the BDOS 10 input buffer before (`[20, ?, ...]`) and after typing `Tecos<CR>` (`[20, 5, 'T','e','c','o','s']`), alongside captured terminal output.

## 2. Where does the record go?

### 2.1 Parsing the command line and placing the DMA buffer

- **Starting file** · Complete diagnostic program `ARGS.ASM` on `A:WORK` that prints the parsed drive and 11-byte name from `005Ch` and the raw command tail from `0080h`.
- **Reader knows** · BDOS console calls and `0100h` entry state.
- **Question** · Where does Tecos put the filename typed after my command, and why must a file reader move its DMA buffer away from `0080h`?
- **Action** · Assemble `ARGS.ASM`, run `args sample.asm extra`, inspect `005Ch` (FCB 1), `006Ch` (FCB 2) and `0080h` (counted tail), then show how calling BDOS 26 (`DE = RECBUF`) moves the 128-byte transfer area clear of `0080h`.
- **Evidence** · `005Ch` holds `[drive, 8-byte name, 3-byte type]` uppercased and space-padded, `0080h` holds the tail length and text (which any disk read at default DMA `0080h` would overwrite), and BDOS 26 redirects reads cleanly to `RECBUF`.
- **Paragraph beats** ·
  1. Run `args sample.asm extra` and display the exact bytes at `005Ch` (drive byte `0` for current, `1` for `A:`, `2` for `B:`, `3` for `C:`), `006Ch` and `0080h`.
  2. Show the trap: default DMA starts at `0080h`, so the first BDOS 20 read destroys any unparsed flags in the command tail, and `006Ch` overlaps `005Ch`'s extent fields once opened.
  3. Copy `005Ch` (first 12 bytes plus zeroed extent/record bytes `EX`, `S1`, `S2`, `CR`) or move DMA with BDOS 26 to a dedicated 128-byte `RECBUF` before calling BDOS 15 (Open).
  4. Note `TN_PARSE` (service 18) is available when a program parses extra filenames from the tail itself.
- **Figure P3** · Page-zero map of `005Ch–00FFh` showing FCB 1, overlapping FCB 2 and the `0080h` tail/default DMA, with an arrow showing BDOS 26 moving DMA to `RECBUF`.

### 2.2 Building SHOW across empty and multi-record files

- **Starting file** · Complete runnable text-file reader `SHOW.ASM` on `A:WORK` plus three test fixtures: `EMPTY.TXT` (0 bytes), `SHORT.TXT` (under 128 bytes) and `BOUND.TXT` (135 bytes with a visible marker `<<<CROSS>>>` straddling bytes 124–134 across the 128-byte record boundary).
- **Reader knows** · FCB layout and setting DMA with BDOS 26.
- **Question** · How do I read a file record by record until its end, and how do I distinguish `1Ah` text end from record exhaustion?
- **Action** · Assemble `SHOW.ASM` (using BDOS 26, BDOS 15 Open, loop of BDOS 20 Sequential Read stopping on nonzero `A` or byte `1Ah`, and BDOS 16 Close), then run `show empty.txt`, `show short.txt` and `show bound.txt`.
- **Evidence** · `show empty.txt` prints nothing and returns cleanly (first BDOS 20 returns `1`). `show short.txt` stops cleanly at `1Ah` without printing trailing padding. `show bound.txt` prints `<<<CROSS>>>` unbroken across record 0 and record 1.
- **Paragraph beats** ·
  1. Present the complete `SHOW.ASM` listing: check `005Ch+1 != ' '`, set DMA to `RECBUF`, zero `005Ch+12..15` and `005Ch+32` (`CR`), call BDOS 15 (`A = FFh` means not found).
  2. Trace the read loop: BDOS 20 returns `A = 0` for a 128-byte record or nonzero (`1` at EOF) when exhausted. Walk all 128 bytes of `RECBUF`, stopping immediately on `1Ah` (`^Z`) for text files.
  3. Test all three fixtures (`EMPTY.TXT`, `SHORT.TXT`, `BOUND.TXT`), verifying that byte 127 of record 0 flows straight into byte 0 of record 1 with no missing or extra byte.
  4. Close with BDOS 16 and link to the sequential-read model entry in [reference.md](reference.md) (Appendix A).
- **Figure P4** · Record-boundary diagram of `BOUND.TXT` showing bytes 124–127 at the end of record 0 (`RECBUF+7Ch..7Fh`) and bytes 128–134 at the start of record 1 (`RECBUF+00h..06h`) aligned with `show bound.txt` output.

### 2.3 Writing, closing and flushing a file

- **Starting file** · Complete runnable program `MAKETXT.ASM` on `A:WORK` that creates `OUT.TXT` (deleting any prior copy with BDOS 19, creating with BDOS 22, writing a 128-byte record padded with `1Ah` via BDOS 21 and closing with BDOS 16).
- **Reader knows** · Open, sequential read and close.
- **Question** · Why must a writer close its file before exiting, and what checks catch a full directory or full disk?
- **Action** · Assemble and run `MAKETXT.ASM`, verify `OUT.TXT` with `show out.txt`, test skipping `Close` in a disposable copy (observing an empty/lost extent) and inspect return codes of BDOS 22 (`FFh` directory full), BDOS 21 (nonzero disk full) and BDOS 16 (`FFh` close error).
- **Evidence** · Closed `OUT.TXT` reads back cleanly via `show out.txt` and survives a cold start. BDOS 22, 21 and 16 error paths catch failures before exiting.
- **Paragraph beats** ·
  1. Walk through the safe create sequence: BDOS 19 (delete old), BDOS 22 (make new, test `A = FFh` for directory full), fill 128 bytes in `RECBUF` (ending text with `1Ah`), BDOS 21 (write, test `A != 0` for disk full) and BDOS 16 (close, test `A = FFh`).
  2. Assemble and run `MAKETXT.ASM`, then read the result with `show out.txt` to confirm the round trip between two programs you wrote.
  3. Explain why BDOS 16 (Close) is mandatory: directory extent metadata is committed on close and flushed through Tecos's cooperative block cache before warm boot finishes.
  4. Point to `programs/FILEREC.INC` (in Tecos source) for programs needing checked single-record I/O without reinventing BDOS error handling.
- **Figure P5** · Sequence diagram of `BDOS 19 -> BDOS 22 -> BDOS 21 -> BDOS 16 -> warm boot flush` with failure return values annotated outside the boxes.

## Part II. Memory and hardware

## 3. Memory, stacks and raw console

### 3.1 Reading (0006h) and moving to a private stack

- **Starting file** · Complete runnable program `MEMCHK.ASM` on `A:WORK` that reads `(0006h)`, prints its address and available bytes from `0100h`, switches to a private 256-byte stack and exits through `jp 0`.
- **Reader knows** · Basic `.COM` structure and printing decimal or hex numbers.
- **Question** · How much RAM can my program safely use today, and why does a non-trivial program need its own stack?
- **Action** · Assemble and run `MEMCHK.ASM` on bare LCD (`0006h` = `B8D6h`, 47,062 bytes on starter 114), then after `con vdp 40` (`B500h`, 46,080 bytes) and `con glcd` (`B400h`, 45,824 bytes).
- **Evidence** · `(0006h)` drops as display drivers load below resident RAM, proving programs must read `(0006h)` at run time rather than hardcoding a ceiling. A private `SP` protects against overflowing the 54-byte inherited CCP stack.
- **Paragraph beats** ·
  1. Assemble and run `MEMCHK.ASM` on LCD, VDP and GLCD (or after loading `MON3.SVC`) and record the exact `(0006h)` values observed.
  2. Explain why the inherited CCP stack holds only 54 usable bytes below `0000h`: BDOS uses its own stack, while direct BIOS calls, `TEC_SVC` services and console drivers use the caller's stack.
  3. Show how to place a private stack in BSS or at `(0006h)` (never touching bytes at or above `(0006h)`) and exit with `jp 0` or BDOS 0 rather than a bare `ret`.
  4. Note that KD-561 (8 MiB volumes on `A:` and `B:`, work item A2) will shift the bare starter ceiling down by 384 bytes. Always read `(0006h)` dynamically.
- **Figure P6** · Aligned memory strips of starter 114 TPA on LCD (`B8D6h`), VDP (`B500h`) and GLCD (`B400h`), showing code, data, private stack and resident services.

### 3.2 Page zero, restart vectors and the system latch

- **Starting file** · Complete runnable program `RAWKEY.ASM` on `A:WORK` that reads the BIOS jump table base from `(0001h)`, calls BIOS `CONST`/`CONIN` directly on a private stack and reads `LATCHV` (`0040h`).
- **Reader knows** · Private stacks and `(0006h)`.
- **Question** · Which bytes in page zero belong to my program, which restart vectors may I use and why must I never touch EXPAND 1 or write port `FFh` blindly?
- **Action** · Assemble and run `RAWKEY.ASM` to display `(0001h)`, `LATCHV` (`0040h`) and raw hex key codes from BIOS `CONIN` until `Esc` (`1Bh`).
- **Evidence** · `(0001h)` points to `BF03h` (BIOS `WBOOT`, table at `BF00h`). `RST 1`–`RST 5` (`0008h`–`0028h`) are free for the transient program and swept on warm boot, `RST 6` (`0030h`) stays reserved for the debugger and `RST 7` (`0038h`) for interrupts. `0040h` shadows the write-only latch at port `FFh`.
- **Paragraph beats** ·
  1. Map page zero (`0000h–00FFh`) for a caller: warm-boot vector (`0000h`), IOBYTE (`0003h`), current drive (`0004h`), BDOS vector (`0005h`), `RST 1`–`RST 5` (yours, swept at warm boot), `RST 6` (debugger), `RST 7` (interrupts), `LATCHV` (`0040h`), `PZLDRV` (`0050h`), FCBs and tail.
  2. Explain `LATCHV` (`0040h`) and bank ownership: EXPAND 1 (`8000h–BFFFh` when `LATEXP` bit 2 is set) holds Tecos's block cache and no public interface leaves it mapped.
  3. Run `RAWKEY.ASM` using BIOS `CONIN` via `(0001h)` to inspect raw arrow escape sequences (`1B 5B 41` for Up) without BDOS stripping them.
  4. Link to [reference.md](reference.md) (Appendix C) for the single authoritative memory map and warm-boot reset table.
- **Figure P7** · Annotated page-zero map (`0000h–00FFh`) alongside captured `RAWKEY` hex output for pressing `Up`, `Fn+1` and `Esc`.

## 4. Talking to the TEC-1G hardware

### 4.1 Checking ABI 6.12 and calling TEC_SVC

- **Starting file** · Complete runnable program `BOARD.ASM` on `A:WORK` (including `abi.inc` constants) that verifies `"TNA"` at `ABITAB` (`C003h`), checks `ABIMAJ` (`C006h`) = 6 and `ABIMIN` (`C007h`) >= 12, then calls `TN_INFO` (`C = 0`) through `TEC_SVC` (`BF40h`) and prints console dimensions and device flags.
- **Reader knows** · Calling routines with registers and reading memory addresses.
- **Question** · How does a CP/M program detect Tecos safely and call a numbered hardware service without breaking on another CP/M machine?
- **Action** · Assemble and run `BOARD.ASM` on LCD, GLCD, VDP 40 and serial (`CON TTY`), comparing the printed `L × H` geometry and `B` device bits (`HWBMTX`, `HWBVDP`, `HWBGLCD`, `HWBLCD`, `HWBVDC`).
- **Evidence** · Signature check passes `"TNA"` / major 6 / minor 12. `TN_INFO` returns `20 × 4` on LCD, `21 × 8` on GLCD, `40 × 24` on VDP 40 and `0 × 0` on serial, with `A = 0` and carry clear.
- **Paragraph beats** ·
  1. Walk through the mandatory guard before calling `TEC_SVC`: check `"TNA"` at `C003h`, `ABIMAJ` = 6 and minimum `ABIMIN` for any newer extension (`9` for `TN_FRESH`, `11` for `TN_ROW`, `12` for `TN_ROW` cursor positioning).
  2. State the calling contract from `src/abi.inc`: selector in `C`, arguments in `B`, `DE`, `HL` (never `A`), `A = 0` / Z / NC on ordinary success, nonzero `A` (`TN_EBAD = 1`, `TN_ENODV = 2`) with carry set on failure.
  3. Assemble and run `BOARD.ASM` across consoles to observe `INFO`'s exact `B` flags, `DE` ROM version and `L`/`H` dimensions.
  4. Emphasise that retired selectors (1, 4, 5, 7, 8, 10, 14, 15, 16, 26, 28) return `TN_EBAD` with carry set. Never hardcode ROM addresses past `C003h`.
- **Figure P8** · Captured `BOARD.COM` output on 20 × 4 LCD and 40-column VDP paired with the `INFO` bit-field breakdown.

### 4.2 Displays, rows, keys and card include libraries

- **Starting file** · Complete runnable program `PANEL.ASM` on `A:WORK` that writes a reversed banner row using `TN_ROW` (`C = 31`, ABI 6.11/6.12), polls the matrix with `TN_KEYS` (`C = 6`) and links `DIGTONE.INC` for 7-segment scan and speaker beep. Reference `ASM`'s `DEMO.ASM` and `RTC.INC` as complete shipped examples.
- **Reader knows** · Checking ABI 6.12 and calling `TEC_SVC`.
- **Question** · How do I draw fast rows on any display console, claim the VDP safely and drive digits or speaker without corrupting the serial line?
- **Action** · Assemble and run `PANEL.ASM`, test `TN_ROW` on LCD and VDP (and verify `TN_ENODV` fallback on serial), test `TN_LCD` (`C = 2`), verify `TN_KEYS` matrix row readout and inspect `DIGTONE.INC` holding port `01h` bit 6 high.
- **Evidence** · `TN_ROW` draws cells directly with bit 7 reversed and moves the cursor on `B = 0` (ABI 6.12). `TN_ROW` returns `TN_ENODV` on serial so the fallback path prints cleanly. `DIGTONE.INC` scans digits and beeps while keeping serial TX high.
- **Paragraph beats** ·
  1. Write a row directly with `TN_ROW` (`C = 31`, `HL` -> cells, `B` count, `D` row, `E` col, bit 7 reversed, `B = 0` cursor placement), testing its `TN_ENODV` fallback on serial or claimed VDP.
  2. Explain VDP claiming with `TN_VIDEO` (`B = 1` claim, `B = 0` release) and looking up the `VDP` v4 graphics record via `TN_FIND` (`C = 13`) for `VDPREG`/`VDPFIL`/`VDPWR`/`VDPRD`/`VDPWID`, noting warm boot clears VDP IE and restores the console.
  3. Explain why digits, speaker and clock live in include libraries (`DIGTONE.INC`, `RTC.INC`) rather than ROM selectors: link `DIGTONE.INC` and explain the port `01h` bit 6 rule (holding serial TX high).
  4. Point the reader to `ASM`'s `DEMO.ASM` (`tas demo`, `demo`) as the full hardware showcase and [reference.md](reference.md) (Appendices B and G) for all service and port tables.
- **Figure P9** · Captured `PANEL.COM` output on 20 × 4 LCD and 40-column VDP showing reversed `TN_ROW` cells and live `TN_KEYS` matrix byte readout.

## Part III. Results, chains and resident services

## 5. A useful failure and command chains

### 5.1 Returning failure codes with BDOS 108

- **Starting file** · `SHOW.ASM` from Chapter 2 extended into `SHOW2.ASM` on `A:WORK` that reports a missing file cleanly, preserves the working drive and sets BDOS 108 (`C = 108`, `DE = FF00h`) on failure (or `DE = 0000h` on success).
- **Reader knows** · File opening, error handling and `&` / `!` shell chains ([shell.md](shell.md)).
- **Question** · How does a program tell the shell or a script that it failed so a chained `&` command does not run?
- **Action** · Assemble `SHOW2.ASM`, run `show2 missing.txt &echo ran !echo done` and then `show2 short.txt &echo ran !echo done`, verifying both the return behaviour and that the working drive stayed `A:WORK`.
- **Evidence** · On `missing.txt`, `SHOW2` prints a plain 20-column error message (KD-551 style), sets `FF00h` via BDOS 108, skips `&echo ran` and runs `!echo done`. On `short.txt` both `&echo ran` and `!echo done` run.
- **Paragraph beats** ·
  1. Explain BDOS 108: `DE = FFFFh` reads the current return code and any other `DE` sets it. The shell treats `FF00h`–`FFFEh` as failure (skipping `&` pieces) and resets the code to `0000h` before each piece.
  2. Add missing-argument and open-failure paths to `SHOW2.ASM` that print a clear message naming the file, restore any temporarily changed drive and call BDOS 108 with `DE = FF00h` before exiting.
  3. Test both failing and succeeding chains (`show2 missing.txt &echo ran !echo done` versus `show2 short.txt &echo ran !echo done`) to verify observable shell control flow.
  4. State what drops the rest of a line regardless of `!`: `^C` at console input, BDOS error exit and failed flush at warm boot.
- **Figure P10** · Captured 40-column VDP transcript comparing the failing and succeeding `SHOW2` chains side by side.

### 5.2 Chaining the next command with BDOS 47

- **Starting file** · Complete runnable launcher `BUILDIT.ASM` on `A:WORK` that builds a null-terminated command string (`TAS SHORT!SHOW2 SHORT.TXT`, up to 127 characters, no CR/LF) in a 128-byte buffer, sets DMA with BDOS 26 and calls BDOS 47.
- **Reader knows** · BDOS 26, BDOS 108 and `!` / `&` chains.
- **Question** · How can a program hand off a new command line to Tecos, as TED (`F9`/`F5`) and Commander (`Enter`) do?
- **Action** · Assemble and run `BUILDIT.ASM` with a valid chain (and test an invalid chain exceeding 127 characters or containing CR to see BDOS 47 return `A = FFh` without warm booting).
- **Evidence** · A valid BDOS 47 call never returns: Tecos copies the 128-byte buffer, warm boots and echoes/executes each piece in turn. An invalid buffer returns `A = FFh` with nothing changed so the caller can report an error.
- **Paragraph beats** ·
  1. Show the exact BDOS 47 contract: place up to 127 characters plus a zero byte (no CR or LF) in a 128-byte buffer, call BDOS 26 (`DE = buffer`) and call BDOS 47 (`C = 47`).
  2. Assemble and run `BUILDIT.ASM` to chain `TAS` and a second command across warm boot, noting that `SHELL.COM` does not reload between chained programs.
  3. Test the error return (`A = FFh` when a CR or overlong string is passed) so the program handles refusal gracefully instead of hanging.
  4. Point to real callers on the card: `TED` chaining `C:TAS A:NAME.ASM!C:TED` and `CMDR` chaining `NAME!CMDR A: B:NAME`, leading directly to Chapter 6's question: what if state must survive across programs without writing disk files?
- **Figure P11** · Timeline of `BUILDIT.COM -> BDOS 47 -> warm boot -> TAS -> SHOW2 -> prompt`, marking what survives warm boot vs what resets.

## 6. When state must stay in memory

### 6.1 Building and loading COUNT.SVC

- **Starting file** · Complete runnable minimal resident service `COUNT.ASM` on `A:WORK` (format 4 header, `INIT`, `REMOVE`, counter byte, single exported routine that increments and returns the count, assembled with `tas count count.svc`).
- **Reader knows** · Memory ceiling `(0006h)`, `TEC_SVC` and assembling with `TAS`.
- **Question** · How do I keep code and state resident below `(0006h)` across warm boots so other programs can call it?
- **Action** · Assemble `tas count count.svc`, check `services` and `memchk` before loading, load `count.svc`, check `services` and `memchk` again, then unload with `unload` and check both again.
- **Evidence** · `count.svc` installs in whole pages below `(0006h)` (lowering `(0006h)` by its page count), appears at the top of `services` with its name and page count, survives warm boot and disappears cleanly on `unload`, restoring `(0006h)`.
- **Paragraph beats** ·
  1. Introduce the `.SVC` format 4 structure (`src/abi.inc`, `docs/services.md`): 25-byte header (`44h`, format `4`, deps, flags, `REMOVE`, sizes, stack declarations for BDOS/BIOS/CCP, `INIT`, 8-byte name), assembled for page 0 with TAS generating relocation gaps automatically on `.SVC` output.
  2. Explain the two rules every service obeys: call the ROM only through `abi.inc` / `TEC_SVC` (no hardcoded ROM addresses) and declare accurate additional stack use within the loader limits (BDOS 8, BIOS 12, CCP 12).
  3. Assemble `tas count count.svc`, load `count.svc`, verify `services` lists `COUNT` with its page count and verify `memchk` shows `(0006h)` dropped by those exact pages.
  4. Unload with `unload` (LIFO lowest resident only) and confirm `services` and `memchk` return to their prior values.
- **Figure P12** · Paired `services` and `memchk` outputs before loading `COUNT.SVC`, while loaded and after `unload`, beside the resident header layout at `(0006h)`.

### 6.2 Publishing a record, execution records and safe removal

- **Starting file** · `COUNT.ASM` publishing a 13-byte registry record `"COUNT   "` (version 1) plus a small client `USECNT.ASM` that finds `"COUNT   "` with `TN_FIND` (`C = 13`) and calls its increment entry.
- **Reader knows** · Loading and unloading a `.SVC` file.
- **Question** · How does a transient program discover a resident service safely, how does a resident application enter on install and how does a service remove itself on exit?
- **Action** · Reload `count.svc`, assemble and run `usecnt` three times in a row (printing `1`, `2`, `3`), unload `count.svc` and run `usecnt` again (observing the clean `TN_FIND` carry-set refusal).
- **Evidence** · `usecnt` prints `1`, `2`, `3` across three separate warm boots, proving resident state persisted. After `unload`, `TN_FIND` returns carry set and `usecnt` reports service unavailable without crashing.
- **Paragraph beats** ·
  1. Add the 13-byte registry record (`next`, 8-byte name, interface version, entry-table pointer) returned by `INIT` in `HL` with carry clear. Explain how `TN_FIND` (`C = 13`) returns `HL` (table) and `A` (8-bit generation).
  2. Assemble and run `USECNT.ASM` three times to watch the resident counter advance `1 -> 2 -> 3`, then `unload` and run `usecnt` to confirm clean detection of removal.
  3. Explain the three advanced service capabilities callers encounter in Tecos 0.1: execution records (`"EX"` v1 with enter-on-install bit 1, `EXRMV` bit 2 for self-removal at warm boot and `PZLDRV` at `0050h` used by LIVE), `TN_RES` (`C = 29` supervisor load/unload/query) and the `RST 7` claim rule (only `0038h` may be claimed, while `RST 1`–`6` claims are refused).
  4. Hand off to [internals.md](internals.md) for following these calls inside the ROM and [reference.md](reference.md) (Appendices B, C and H) for exact byte layouts.
- **Figure P13** · Diagram linking `USECNT.COM` -> `TN_FIND` -> `COUNT.SVC` 13-byte record -> entry table, paired with captured outputs `1`, `2`, `3` and `COUNT not loaded`.

## Cross-references

- Authoritative BDOS function table: [reference.md](reference.md) (Appendix A).
- Authoritative ROM table, `TEC_SVC` 0–31 and driver records: [reference.md](reference.md) (Appendix B).
- Authoritative memory map and stack bounds: [reference.md](reference.md) (Appendix C).
- Authoritative TEC-1G hardware ports and keyboard encoding: [reference.md](reference.md) (Appendix G).
- Authoritative `.SVC` format 4 and execution record layout: [reference.md](reference.md) (Appendix H).
- Following these calls into the ROM implementation: [internals.md](internals.md).

## 0.1 targets to replay

- **KD-561 / A2** · Re-measure bare starter `(0006h)` and TPA bytes in `MEMCHK.ASM` once 8 MiB allocation vectors (256 bytes each on `A:` and `B:`) land in the ROM (starter 114 measures `B8D6h` / 47,062 bytes bare, and A2 adds 384 bytes of ALV workspace).
- **KD-554 / A1** · Confirm `MEMCHK` and BDOS 47 chaining behaviour once command policy moves from ROM into `SHELL.COM`.
- **KD-551 / B4** · Align example program error messages (`SHOW2.ASM`, `USECNT.ASM`) with the 0.1 sentence-case, 20-column convention.
- **KD-552 / B5** · Update any service-bundle references in Chapter 6 if supporting file naming (`LIVE_DBG.SVC` underscore convention) changes service lookup examples.
- **KD-565 / G2 / G3** · Replay `BOARD.ASM` and `PANEL.ASM` on physical TEC-1G hardware (LCD and GLCD) and record hardware results separately from emulator VDP captures.
