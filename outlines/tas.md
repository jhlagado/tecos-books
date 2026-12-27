# Assembling with TAS

Working outline for Tecos 0.1. Baseline for planning is starter 114 (`TAS.COM` on `C:SYSTEM`, 11,835 bytes, `apps/tas/src/`, `apps/tas/README.md`, `apps/tas/docs/language.md` and `TAS-SRC` volume). Replay every assembly, byte comparison and on-card rebuild on a fresh card before drafting.

**Reader** · A Z80 programmer turning assembly source into runnable `.COM`, `.BIN`, `.MN3`, `.SVC` or `.HEX` outputs directly on the TEC-1G. Can edit and save text files with TED or Commander.

**Outcome** · Assemble source into runnable programs and `.TBG` symbol files, predict exact machine-code bytes and relative branch displacements, diagnose and repair assembly errors without running stale binaries and rebuild `TAS.COM` itself from `TAS-SRC` on the machine.

**Existing material** · Revises the assembly, directive, diagnostic and `\` multi-statement material from [02-make-a-small-program.md](../content/tec-os/02-make-a-small-program.md). Authoritative directive, operator, limit and error tables stay in [reference.md](reference.md) (Appendices D and J). Note that `apps/tas/docs/language.md` currently omits the `/C` switch (implemented in `apps/tas/src/tbg.asm` to store comments in `.TBG` for LIVE and LIVEX). Verify `/C` in both this book and [reference.md](reference.md).

## Chapter sequence

1. What did TAS make?
2. Where does a label point?
3. Rebuild TAS on the machine

## 1. What did TAS make?

### 1.1 From SAMPLE.ASM to SAMPLE.COM and SAMPLE.TBG

- **Starting file** · Disposable copy of `SAMPLE.ASM` (4,456 bytes) and its include `DIGTONE.INC` (898 bytes) copied from `ASM` onto `A:WORK`.
- **Reader knows** · How to list files with `DIR` and edit source in TED.
- **Question** · Which files does `tas sample` create, where do they land and why did `SAMPLE.ASM` need `DIGTONE.INC` beside it?
- **Action** · Run `dir` on `A:WORK`, run `tas sample`, run `dir` again and execute `sample`.
- **Evidence** · `dir` gains `SAMPLE.COM` and `SAMPLE.TBG` beside `SAMPLE.ASM` (defaulting input type `.ASM` and output type `.COM` at `0100h`, with work files `SAMPLE.$$O`, `SAMPLE.$$D` and `SAMPLE.$$S` cleaned up on success). Running `sample` prints `Hello from Tecos.`, `Screen: <cols> by <rows>`, writes `Hello from SAMPLE` to LCD row 2, scans `123456`, beeps and prints `Back to the prompt.`
- **Paragraph beats** ·
  1. Check `dir` on `A:WORK` before assembling: only `SAMPLE.ASM` and `DIGTONE.INC` are present (note `%INCLUDE "DIGTONE.INC"` at the bottom of `SAMPLE.ASM` reads from the active volume, ignoring any directory path).
  2. Run `tas sample` and inspect `dir` again to identify both outputs: `SAMPLE.COM` (executable starting at `0100h`) and `SAMPLE.TBG` (version-4 symbol and statement file for LIVE).
  3. Run `sample` from `A:WORK>` and match every observable effect to the source routines (`SAY`, `TN_INFO`, `TN_LCD`, `DigScan`, `PlayTone`).
  4. State the origin rule before anyone tries a different address: `.COM` output requires `ORG $0100` (any other origin fails with `COM output selected. COM must start at 0100H.`).
- **Figure A1** · Paired `dir` listings on `A:WORK` before and after `tas sample` beside the captured `sample` output on 20 × 4 LCD and 40-column VDP. Record build id, image, input sequence and cursor.

### 1.2 Predicting one changed byte in the output

- **Starting file** · A minimal complete six-line program `ONE.ASM` on `A:WORK` (`ORG $0100`, `ld e,'A'`, `ld c,2`, `call 5`, `ret`, or `HELLO.ASM` using `ld a,$41` / `ld e,a` / `ld c,2` / `call 5` / `ret`).
- **Reader knows** · Basic Z80 loads, BDOS function 2 and running `tas`.
- **Question** · How does one character in source map to one exact byte offset in the `.COM` file?
- **Action** · Assemble `ONE.ASM` (`tas one`), run `one` (prints `A`), copy `ONE.COM` to `B:ONEA.COM`, change `'A'` (`$41`) to `'B'` (`$42`) in `ONE.ASM`, assemble again, run `one` (prints `B`) and inspect the changed byte offset in LIVE Memory (or a small byte-compare check).
- **Evidence** · `ONE.COM` is 8 bytes (one 128-byte disk record), and byte offset `0001h` (address `0101h`, operand of `ld a,$41` or `ld e,'A'`) changes from `41h` to `42h` while every other instruction byte matches.
- **Paragraph beats** ·
  1. Enter and assemble the complete five-instruction `ONE.ASM` on `A:WORK`, run it and observe the single `A`. Save a reference copy `B:ONEA.COM`.
  2. Predict the exact offset of the character immediate from `0100h` before editing (counting opcode bytes from `ORG $0100`).
  3. Change `'A'` to `'B'`, run `tas one` and `one`, observe `B` and inspect address `0101h` in LIVE Memory (`live one`) to verify `41h` became `42h` and no other byte moved.
  4. Introduce TAS literal forms needed here: `$41` and `041h` (leading digit required so `FFh` stays a symbol), `%01000001` and `01000001b`, character `'A'` and escapes (`\r`, `\n`, `\xHH`).
- **Figure A2** · Side-by-side source lines, hex bytes at `0100h–0107h` and captured LIVE Memory crop highlighting the single byte `41h -> 42h`.

### 1.3 Flat outputs, /C comments and Intel HEX

- **Starting file** · `ONE.ASM` on `A:WORK` and `M3DEMO.ASM` (331 bytes, MON-3 origin) on `ASM`.
- **Reader knows** · `TAS NAME` default `.COM` build and `ORG $0100`.
- **Question** · How do I build a file for another origin, keep comments for LIVE or emit Intel HEX?
- **Action** · Assemble `ONE.ASM` with `tas one /c` (retaining comments in `ONE.TBG`), assemble `tas one one.hex` and inspect `type one.hex` and assemble a copy of `M3DEMO.ASM` as `tas m3demo m3demo.mn3`.
- **Evidence** · `tas one /c` records comments in `ONE.TBG` (verified by `livex` export). `one.hex` contains an uppercase `:08010000...` data record plus `:00000001FF` EOF. `m3demo.mn3` accepts its non-`0100h` origin because the explicit output type is not `.COM`.
- **Paragraph beats** ·
  1. Show the two-argument CLI `TAS NAME OUT.TYP`: `.COM` enforces `0100h`, `.SVC` builds a relocatable Tecos service (`INIT`/`REMOVE`/`DEPS`), `.HEX` writes uppercase Intel HEX records (up to 16 bytes per record, gaps omitted for bare `DS`/`ALIGN`/forward `ORG`, ending `:00000001FF`) and any other extension writes a flat binary at its `ORG`.
  2. Assemble `tas one one.hex` and read `type one.hex` to verify the address `0100`, data bytes, checksum and `:00000001FF` terminator.
  3. Assemble `tas one /c` to keep comments and blank lines in `ONE.TBG` (used by LIVE and `LIVEX`), noting reserved types (`TBG` and `$*` work extensions are refused on input and output).
  4. Assemble `M3DEMO.ASM` as `M3DEMO.MN3` to demonstrate a non-`0100h` flat output without touching `ASM`.
- **Figure A3** · Captured `type one.hex` output aligned byte-for-byte with the `ONE.COM` hex bytes from Figure A2.

## 2. Where does a label point?

### 2.1 Tracing a relative branch and recalculating displacement

- **Starting file** · Complete small runnable program `SKIP.ASM` on `A:WORK` containing `jr DONE`, one skipped output call (or `nop` bytes) and `DONE: ld e,'!' \ ld c,2 \ call 5 \ ret`.
- **Reader knows** · Instruction byte lengths and inspecting addresses in LIVE or HEX output.
- **Question** · How does TAS encode `jr DONE` in one pass, and what happens to the displacement byte when I insert an instruction between the branch and its target?
- **Action** · Assemble `SKIP.ASM` (`tas skip skip.hex`), read the `18 xx` bytes for `jr DONE`, predict the new displacement after inserting one `nop` (`00h`) before `DONE:`, reassemble and check the updated second byte.
- **Evidence** · The displacement byte increases by 1 (`target - (pc_of_jr + 2)`), proving TAS patched the forward reference when `DONE:` was defined, and running `skip` prints `!` cleanly in both versions.
- **Paragraph beats** ·
  1. Assemble `SKIP.ASM` as both `.COM` and `.HEX`. Locate the two bytes of `jr DONE` (`18 <disp>`) and derive `<disp>` by hand from `DONE - (address_after_jr)`.
  2. Insert one `nop` between `jr DONE` and `DONE:`, predict `<disp> + 1`, reassemble and confirm the updated byte in `SKIP.HEX` (and verify `skip` still prints `!`).
  3. Explain why TAS favours `jr` (two bytes, signed `-128..+127` range) and refuses out-of-range targets with `relative jump out of range` (where `jp` is required).
  4. Explain one-pass forward-reference rules: labels may be used before definition with constant offset `-128..+127` (`JP Q+5`), whereas `EQU` values must be known where they stand (`must be known here`).
- **Figure A4** · Paired `SKIP.HEX` lines before and after inserting `nop`, with arrows connecting `18 xx` to `DONE:` and the displacement calculation shown outside the cells.

### 2.2 Private labels, conditional blocks and multi-statement lines

- **Starting file** · `SKIP.ASM` extended into `LOOP2.ASM` on `A:WORK` with two global routines (`PRINTA:`, `PRINTB:`) each using a private `.loop:` label, a `%IF` constant switch and a `\` multi-statement line.
- **Reader knows** · Global labels, `EQU` and relative branches.
- **Question** · How do I reuse short loop names safely across routines, switch build options with `%IF` and combine short statements with `\`?
- **Action** · Assemble and run `LOOP2.ASM` with `MODE EQU 1` and then `MODE EQU 0` (confirming different printed output), verify both `.loop` definitions resolve inside their own global scope and test a `\` chain such as `ld a,3 \ ld b,a`.
- **Evidence** · Both `.loop` labels assemble without collision (`symbol already defined` never triggers across global boundaries), changing `MODE` toggles the compiled output, and `\` executes statements left to right on one line.
- **Paragraph beats** ·
  1. Introduce TAS name limits (8 characters, case-insensitive, letters/digits/`_`) and private `.name` labels scoped between global labels (an `EQU` leaves the current scope open, while using `.name` before the first global label fails with `private label before any global label`).
  2. Add `%IF MODE` / `%ELSE` / `%ENDIF` around one print choice, build and run with `MODE EQU 1` and `MODE EQU 0` to prove only the taken branch emits code (noting `%IF` checks nonzero or `==` and nests up to 16 deep).
  3. Demonstrate multi-statement `\` lines (`ld e,'X' \ ld c,2 \ call 5`) and the rules: no label, `EQU` or `%` directive after `\`, and `\` inside quotes remains an escape.
  4. Briefly note TAS data directives (`DB`, `DW`, `DS`, `ALIGN`, `CSTR`, `PSTR`, `ISTR`, `LOW()`, `HIGH()`) and refer to [reference.md](reference.md) for the full operator precedence and directive table.
- **Figure A5** · Annotated listing of `LOOP2.ASM` marking the two `.loop` scope boundaries beside the two observed outputs for `MODE = 1` and `MODE = 0`.

### 2.3 Breaking a reference, reading the diagnostic and watching for stale COMs

- **Starting file** · Working `LOOP2.ASM` and its built `LOOP2.COM` on `A:WORK`.
- **Reader knows** · Labels, private scopes and `tas` exit codes (`&` chains).
- **Question** · When a build fails, how do I read `FILE:line:col: message` and avoid accidentally running an older `.COM`?
- **Action** · Change one `jr .loop` to `jr .missing` in `LOOP2.ASM`, run `tas loop2 &loop2`, check `dir` for leftover work files and stale `LOOP2.COM`, repair `.missing` to `.loop` and rerun `tas loop2 &loop2`.
- **Evidence** · TAS prints `LOOP2.ASM:<line>:<col>: private label not defined before this global label` (or `undefined symbol` for a global typo), removes work files `$$O`/`$$D`/`$$S`, leaves the earlier `LOOP2.COM` untouched and returns `FF00h` so `&loop2` does not run the stale binary.
- **Paragraph beats** ·
  1. Break `.loop` to `.missing` and run `tas loop2 &loop2`. Read the exact `FILE:line:col: message` format (`apps/tas/src/msg.asm`).
  2. Check `dir` after the failure: no `$$O` or `$$D` work file remains, and the old `LOOP2.COM` from the previous build is still on disk. Warn against running `loop2` directly after a failed build. Use `&` (or TED `F5`) so failure blocks execution.
  3. Repair the typo, rerun `tas loop2 &loop2` and verify the fresh build executes.
  4. Note TAS's built-in limits (128-character code line before `;`, 9 include files deep, ~2,750 symbols on full TPA, `out of memory` when symbols and forward references meet the 4 KiB image window) with full error wording in [reference.md](reference.md) (Appendix D).
- **Figure A6** · Captured 40-column VDP transcript of the failing `tas loop2 &loop2` showing the exact `FILE:line:col:` diagnostic and skipped `&loop2`, followed by the passing rerun.

## 3. Rebuild TAS on the machine

### 3.1 Building TAS locally on a scratch copy of TAS-SRC

- **Starting file** · Fresh starter 114 card with `TAS-SRC` volume (29 files including `TAS.ASM`, all module `.ASM` files and `BUILD.CMD` containing `C:TAS TAS TAS.COM`).
- **Reader knows** · Running `TAS`, `.CMD` scripts and keeping originals intact.
- **Question** · Can TAS assemble its own source on the TEC-1G, and how do I build a private copy without replacing `C:TAS.COM`?
- **Action** · On a disposable card, mount `TAS-SRC` on `A:` (`cd tas-src`), inspect `type build.cmd` and `dir`, run `build` (which runs `C:TAS TAS TAS.COM` locally on `A:`) and verify `A:TAS.COM` and `A:TAS.TBG` appear on `A:` while `C:TAS.COM` stays untouched.
- **Evidence** · `build` completes without error and writes `A:TAS.COM` (11,835 bytes, matching `C:TAS.COM` byte for byte on starter 114 excluding final-record padding) and `A:TAS.TBG`.
- **Paragraph beats** ·
  1. Mount `TAS-SRC` on `A:` (`cd tas-src`), inspect `dir` and `type build.cmd` (noting every source file is flat 8.3 and within the 16 KiB limit so it opens in Commander `F3`/`F4` per KD-557).
  2. Run `build` from `A:TAS-SRC>` and watch `C:TAS.COM` assemble `TAS.ASM` and its includes into a local `A:TAS.COM`.
  3. Confirm isolation: `dir` shows `A:TAS.COM`, while `C:TAS.COM` on `C:SYSTEM` was never modified.
  4. Measure build time and output size (recording emulator vs hardware timings separately).
- **Figure A7** · Captured `type build.cmd` and post-build `dir` on `A:TAS-SRC` showing `TAS.COM` (11,835 logical bytes, 11,904 bytes in 128-byte records) and `TAS.TBG`.

### 3.2 Comparing bytes and reassembling SAMPLE with your build

- **Starting file** · Newly built `A:TAS.COM` on `A:TAS-SRC` and `SAMPLE.ASM` + `DIGTONE.INC` on `B:WORK` (mounted on `B:` via `cd b:work`).
- **Reader knows** · Explicit drive execution (`a:tas`) and comparing assembled binaries.
- **Question** · Does my locally built `A:TAS.COM` produce the exact same `SAMPLE.COM` and `TAS.COM` as the shipped assembler?
- **Action** · Copy `A:TAS.COM` to `B:NEWTAS.COM` (or invoke `a:tas` explicitly), assemble `B:SAMPLE.ASM` with the newly built assembler (`a:tas b:sample b:sampnew.com`), run `b:sampnew` and verify byte equality against `SAMPLE.COM` (and verify `A:TAS.COM` matches `C:TAS.COM` via a small comparison or self-rebuild).
- **Evidence** · `SAMPNEW.COM` runs identically to `SAMPLE.COM` and matches byte for byte. Assembling `TAS.ASM` with `A:TAS.COM` produces the same 11,835-byte image (fixed-point self-assembly).
- **Paragraph beats** ·
  1. Mount `WORK` on `B:` (`cd b:work`) and run `a:tas b:sample b:sampnew.com` so the explicit `A:` prefix runs your local build rather than `C:TAS.COM`.
  2. Run `b:sampnew` and confirm identical output (`Hello from Tecos.`, screen size, LCD row, digits, beep).
  3. Explain the fixed-point check: using `A:TAS.COM` to rebuild `TAS.ASM` again reproduces the exact same bytes (matching starter 114's recorded SHA-256 `ff70bcf3...` in `BUILD.CMD`).
  4. Make one tiny controlled wording change in a copy of `MSG.ASM` (for example the usage line), rebuild locally and run `a:tas` with no arguments to prove your custom assembler ran while `c:tas` still prints the original usage line.
- **Figure A8** · Paired outputs of `c:tas` (shipped usage line) and `a:tas` (customised local build usage line) proving side-by-side isolation.

### 3.3 Local testing, explicit install and clean (0.1 target)

- **Starting file** · `TAS-SRC` on a disposable card once work item E1 (KD-558) lands.
- **Reader knows** · Local building and testing with `BUILD.CMD`.
- **Question** · How do I install a tested local build onto `C:SYSTEM`, revert it if needed and clean generated files without touching sources?
- **Action** · Inspect `README.TXT`, `INSTALL.CMD` and `CLEAN.CMD` on `TAS-SRC` (0.1 target KD-558), cancel `install` once to confirm `C:TAS.COM` stays unchanged, confirm a fresh install, reboot and test from `A:WORK`, revert to the previous version and run `clean` before reopening an edited `.ASM` file.
- **Evidence** · Cancelled `install` leaves `C:TAS.COM` unchanged. A failed build blocks installation (KD-551 / B4). Confirmed `install` updates `C:TAS.COM` and survives cold boot. Revert restores the prior binary. `clean` removes `.COM`/`.TBG` outputs only and preserves edited source.
- **Paragraph beats** ·
  1. Inspect all four standard project files required by KD-558: `README.TXT`, `BUILD.CMD`, `INSTALL.CMD` and `CLEAN.CMD`.
  2. Test cancelling `install` first, then confirming an install with a fresh Enter, rebooting and running `tas` from `A:WORK>` to verify the new version took effect.
  3. Practise reverting to the backed-up `C:TAS.COM` and testing that a failed build stops `INSTALL.CMD` before replacing any file on `C:SYSTEM`.
  4. Run `clean` and verify with `dir` that generated outputs are gone while your edited source files remain intact.
- **Figure A9** · Three-step state strip for `BUILD.CMD`, confirmed `INSTALL.CMD` (with revert arrow) and `CLEAN.CMD` on `TAS-SRC` and `C:SYSTEM`.

## Cross-references

- Authoritative TAS directives, operators, limits and error messages: [reference.md](reference.md) (Appendices D and J).
- Editing and `F9`/`F5` integration: [ted.md](ted.md). Interactive assembly and debugging: [live.md](live.md).
- Writing programs that call Tecos: [system-programming.md](system-programming.md).

## 0.1 targets to replay

- **KD-558 / E1** · `TAS-SRC` shipping `README.TXT`, `INSTALL.CMD` and `CLEAN.CMD` alongside `BUILD.CMD`, with confirmed install, revert and clean-generated-only behaviour (starter 114 ships `BUILD.CMD` only).
- **KD-551 / B4** · Failed build line halting an install script so a stale binary can never be installed onto `C:SYSTEM`.
- **Documentation parity (`apps/tas/docs/language.md`)** · Document the existing `/C` comment-preservation switch (already implemented in `apps/tas/src/tbg.asm` on starter 114) alongside `TAS NAME [OUT.TYP] [/C]` in both `tas.md` and `reference.md`.
