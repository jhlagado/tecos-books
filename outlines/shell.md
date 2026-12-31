# At the Tecos prompt

Working outline for Tecos 0.1. Baseline for planning is starter 114 (`programs/shell.asm`, `programs/shellcmd.asm`, `programs/shelldir.asm`, `src/cpm/ccpts.asm`, `src/cpm/ccpdir.asm` and `src/cpm/ccpcmd.asm`). Use a disposable copy of `SAMPLE.ASM` on `A:WORK` throughout and keep `C:SYSTEM` intact.

**Reader** · A reader who can launch a program and wants to predict which drive, volume and file any prompt command will affect, combine commands safely and recover from the bare ROM prompt.

**Outcome** · Map volumes onto `A:` and `B:`, list, inspect, copy, move and delete files safely, chain commands with `!` and `&`, run `.CMD` scripts, switch consoles with `CON` and recover when `SHELL.COM` or `STARTUP.CMD` fails.

**Existing material** · Revises [work-with-files.md](../content/tec-os/work-with-files.md), [drives-and-user-areas.md](../content/tec-os/drives-and-user-areas.md), [choose-a-console.md](../content/tec-os/choose-a-console.md) and [commands-at-startup.md](../content/tec-os/commands-at-startup.md) for the three-drive layout (`A:WORK`, `B:STORE`, `C:SYSTEM`), transient `SHELL.COM`, `MOVE`, wildcard `COPY`, confirmed `DEL` and retired `REN`/`ERA`. Reduces user areas to a brief CP/M compatibility note because volumes carry project organisation. Exact command syntax, device and error tables stay in [reference.md](reference.md) (Appendices D, G and J).

## Chapter sequence

1. A name at the prompt
2. Two copies, then one new name
3. Removing the right files
4. Consoles, chains, scripts and recovery

## 1. A name at the prompt

### 1.1 Drives, volumes and listings

- **Starting file** · Fresh starter 114 card at `A:WORK>` (`B:STORE` empty, `C:SYSTEM` fixed).
- **Reader knows** · How to type commands and press Enter on the matrix keyboard or serial terminal.
- **Question** · What does `dir` count, how does `cd` show every volume on the card and why does `C:` refuse to move?
- **Action** · Run `dir`, `dir c:`, `cd` (0.1 target KD-546, where starter 114 uses `cd ?`) and `cd c:asm`.
- **Evidence** · `dir` prints one 20-column row per file with decimal record-rounded size and a free-space summary, `cd` lists all 11 volumes with drive letters `A:`, `B:` and `C:` and `cd c:asm` prints `C: SYSTEM is fixed`.
- **Paragraph beats** ·
  1. Read `A:WORK>` as drive letter plus volume label. Run `dir` on empty `A:WORK` (`0 files, 0 bytes`) and `dir c:` on `SYSTEM`, noting the 20-column row layout and the scrolling list.
  2. In `dir c:`, Enter on a file previews the command, Ctrl+Enter runs it directly and Shift+Enter offers the drive and filename. DIR and Commander share `C:TECOS.EXT`. Esc cancels a preview or closes the list. Serial output, scripts and command chains print plain text.
  3. List every volume on the card with bare `cd` (0.1 target KD-546 with four-row paging, whereas starter 114 uses `cd ?` unpaged while bare `cd` prints `A:WORK`).
  4. Test `cd c:asm` to observe `C: SYSTEM is fixed`, establishing that `A:` and `B:` are the two working drive slots.
- **Figure S1** · Paired 20 × 4 LCD frames of `dir c:` (20-column rows with decimal sizes) and `cd` volume list (0.1 target paged, noting starter 114 `cd ?`). Record build id, image, inputs and cursor.

### 1.2 Changing a volume versus changing a drive

- **Starting file** · Fresh starter 114 card at `A:WORK>`, `B:STORE`.
- **Reader knows** · How to list files and volumes.
- **Question** · What is the difference between typing `b:` and typing `cd asm`?
- **Action** · Record the starting mappings (`A:WORK`, `B:STORE`), run `cd asm`, switch with `b:` and back with `a:`, test `cd b:asm` while `ASM` is on `A:`, then return `A:` to `WORK` (`cd work`), mount `ASM` on `B:` (`cd b:asm`), copy `b:sample.asm` to `a:` and restore `cd b:store`.
- **Evidence** · Switching to `b:` and back to `a:` leaves `A:ASM` mounted, `cd b:asm` refuses with `ASM is on A:` and `dir` on `A:WORK` ends with one disposable copy of `SAMPLE.ASM` (4,456 bytes on host, 4,480 bytes in 128-byte records).
- **Paragraph beats** ·
  1. Write down the two working mappings before the first change: `A:` holds `WORK` and `B:` holds `STORE`. Run `cd asm` and watch the prompt change to `A:ASM>`.
  2. Type `b:` (`B:STORE>`), predict what `a:` will show and verify `A:ASM>` returns with `SAMPLE.ASM` still listed by `dir`. Drive selection changes where you look, while `CD` changes what is in the slot.
  3. Try `cd b:asm` while `ASM` is already on `A:` to verify Tecos refuses mounting one volume on two drives (`ASM is on A:`).
  4. Mount `WORK` back on `A:` (`cd work`), place `ASM` on `B:` (`cd b:asm`), copy `b:sample.asm` onto `a:` and restore `B:STORE` (`cd b:store`) so every later exercise edits a disposable copy.
- **Figure S2** · Two successive drive-to-volume maps (`A:WORK / B:STORE / C:SYSTEM` beside `A:ASM / B:STORE / C:SYSTEM`) with only the changed link highlighted and `C:SYSTEM` fixed.

### 1.3 How a command is found

- **Starting file** · `A:SAMPLE.ASM` on `A:WORK`, `B:STORE` empty, `C:SYSTEM` holding `TED.COM` and `TAS.COM`.
- **Reader knows** · Drive letters, volume labels and how to inspect files on each drive.
- **Question** · When I type `ted sample.asm`, why does `TED` load from `C:` while `SAMPLE.ASM` opens from `A:`?
- **Action** · Run `ted sample.asm` from `A:WORK>` (quit with `Ctrl+Q`), run an explicit drive command (`c:help`), then try a missing command (`nosuch`) and a file on the wrong drive (`type b:sample.asm`).
- **Evidence** · `TED.COM` loads via fallback to `C:SYSTEM` and opens `A:SAMPLE.ASM`. `c:help` bypasses `A:`. `nosuch` prints `NOSUCH?` (or 0.1 target KD-551 wording) and `type b:sample.asm` reports no file on `B:`.
- **Paragraph beats** ·
  1. Trace the two names in `ted sample.asm` separately: the command word searches built-ins (when `SHELL.COM` is selected), then the current drive, then `C:SYSTEM` in order `.COM`, `.SVC`, `.MN3` and `.CMD` (scripts search the named or current drive only).
  2. Trace the argument `sample.asm`: it belongs to `TED` and resolves on the current drive `A:WORK` unless qualified with a drive letter.
  3. Test an explicit drive (`c:help`) and a trailing dot or extension (`c:tas.com`) to show how explicit qualification bypasses built-in reservation and fallback search.
  4. Test a missing command (`nosuch`) and inspect the refusal so the reader separates a missing executable from a missing operand file.
- **Figure S3** · Lookup-order diagram showing command search (`A:WORK` -> `C:SYSTEM`) beside operand lookup (`A:WORK` only), annotated with the verified starter 114 extension order.

## 2. Two copies, then one new name

### 2.1 Copying and verifying a file

- **Starting file** · `A:SAMPLE.ASM` on `A:WORK`, `B:STORE` empty.
- **Reader knows** · `dir`, `cd` and drive-qualified filenames.
- **Question** · How do I copy a file to another volume and verify which copy holds a change?
- **Action** · Run `copy sample.asm b:`, check `dir` on `A:` and `B:`, edit one banner string in `B:SAMPLE.ASM` using `ted b:sample.asm` (wait: verify whether starter 114 `TED` accepts a drive prefix! `apps/ted/src/command.asm` parses an 8.3 name with no drive and sets `SesDrv`, so switch to `b:` first and run `ted sample.asm`, then return to `a:`), compare `type a:sample.asm` and `type b:sample.asm`.
- **Evidence** · Both drives list `SAMPLE.ASM`, and `type` shows the original greeting on `A:` and the edited greeting on `B:` (on starter 114 `COPY` prints `COPIED 0023`, while 0.1 target KD-548 prints decimal bytes with units and destination).
- **Paragraph beats** ·
  1. Run `copy sample.asm b:` from `A:WORK>` and check `dir b:` to verify the copy exists under the same name.
  2. Switch to `b:`, open `ted sample.asm`, change one word in the `HELLO:` string (keeping length visible or growing it past a 128-byte boundary), save with `Ctrl+S` and quit with `Ctrl+Q`. Return to `a:`.
  3. Use `type a:sample.asm` and `type b:sample.asm` through the pager (`Space` continues, `Esc`/`Q` stops, `Ctrl+C` drops the rest of the line) to prove the two copies differ.
  4. Note starter 114 `COPY` deletes an existing destination before copying, whereas 0.1 target KD-548 confirms replacement with a fresh Enter before replacing.
- **Figure S4** · Paired `dir` listings on `A:WORK` and `B:STORE` alongside the captured `type` lines showing the single changed greeting.

### 2.2 Renaming and moving with MOVE (0.1 target)

- **Starting file** · `A:SAMPLE.ASM` on `A:WORK` and edited `B:SAMPLE.ASM` on `B:STORE`.
- **Reader knows** · `copy`, `dir` and `type`.
- **Question** · How do I rename a file on one volume or move it across volumes without losing the original on failure?
- **Action** · Rename within `B:STORE` with `move b:sample.asm b:samp2.asm`, then move across volumes with `move b:samp2.asm a:samp2.asm`. On a scratch full volume, attempt a cross-volume `move` to observe failure handling.
- **Evidence** · Same-volume `move` updates the directory entry in place. Cross-volume `move` copies and closes the destination before deleting the source, leaving the source intact on write failure and reporting if both copies remain after a failed delete.
- **Paragraph beats** ·
  1. Introduce `MOVE source destination` (0.1 target KD-549, replacing retired `REN` and `ERA`). Keep source-first order consistent with `COPY`.
  2. Run `move b:sample.asm b:samp2.asm` and confirm with `dir b:` that only the directory name changed.
  3. Run `move b:samp2.asm a:samp2.asm` and check both `dir a:` and `dir b:` to confirm `SAMP2.ASM` arrived on `A:` and disappeared from `B:`.
  4. Test a cross-volume `move` to a full scratch volume and confirm the source stays intact (record starter 114's legacy `REN NEW=OLD` only in the 0.1-target note, not as taught syntax).
- **Figure S5** · State strip showing source and destination directory entries across same-volume rename, cross-volume move and failed-destination preservation.

### 2.3 Wildcard COPY and batch conflicts (0.1 target)

- **Starting file** · `A:WORK` holding `SAMPLE.ASM` and `SAMP2.ASM`, plus a created `SAMP1.TXT` (copied from `SAMPLE.ASM` as `copy sample.asm samp1.txt`), with `B:STORE` empty.
- **Reader knows** · Single-file `copy` and `move` and 8.3 filenames.
- **Question** · Which files does a wildcard pattern match, and what survives when a batch hits an existing file?
- **Action** · Predict which files `copy *.asm b:` matches, run it, verify `dir b:` excludes `SAMP1.TXT`, then edit `A:SAMPLE.ASM` and rerun `copy *.asm b:` to exercise Replace (fresh Enter), Skip (`N`) and Cancel (`Esc`).
- **Evidence** · The first run copies `SAMPLE.ASM` and `SAMP2.ASM` only (reporting decimal byte counts per KD-548). The second run stops at the collision and honours Skip and Cancel without corrupting untouched files.
- **Paragraph beats** ·
  1. Prepare two `.ASM` matches (`SAMPLE.ASM`, `SAMP2.ASM`) and one near miss (`SAMP1.TXT`) on `A:WORK`. Explain `*` and `?` in 8.3 fields before running the command.
  2. Predict the exact match set for `copy *.asm b:`, run it and check `dir b:` to confirm `SAMP1.TXT` stayed behind.
  3. Rerun `copy *.asm b:` to trigger collisions on `B:STORE`. Test Skip (`N`) on the first conflict and Cancel (`Esc`) on the second, checking `type` and `dir b:` to verify what survived.
  4. Repeat with a fresh Enter on Replace to confirm the updated file reaches `B:STORE` (note batch conflict policy is tracked in `work-01.md` open decisions: working assumption is one question per conflict with replace, skip and cancel).
- **Figure S6** · Captured 20 × 4 LCD collision prompt showing filename, target drive and response choices, paired with `dir b:` before and after Skip/Cancel.

## 3. Removing the right files

### 3.1 Confirmed DEL and fresh Enter (0.1 target)

- **Starting file** · `A:WORK` holding `SAMPLE.ASM`, `SAMP2.ASM` and `SAMP1.TXT`.
- **Reader knows** · How to list files and distinguish `A:` from `B:`.
- **Question** · How does `DEL` protect against a stray key or a held Enter?
- **Action** · Run `del samp1.txt`, read the named file and drive, hold Enter down while triggering a prompt (testing release requirement), release and press Enter freshly, then run `del *.zzz` on a non-matching pattern.
- **Evidence** · Every `DEL` prompts with the file and drive (KD-550), a held Enter does not confirm (KD-545), a fresh Enter deletes `SAMP1.TXT` and reports `1` deleted, and `del *.zzz` reports no matches and skips the prompt.
- **Paragraph beats** ·
  1. Run `del samp1.txt` on `A:WORK` and read both the filename and the drive in the prompt before answering.
  2. Test holding Enter across the prompt appearance to demonstrate fresh-press confirmation: the prompt waits for key release and a new Enter press (on matrix, desktop and touch input, noting serial input lacks release events).
  3. Confirm deletion with a fresh Enter, read the reported count and check `dir` to confirm `SAMP1.TXT` is gone while `SAMPLE.ASM` and `SAMP2.ASM` remain.
  4. Run `del *.zzz` to verify a zero-match pattern reports no matches and never asks a confirmation question.
- **Figure S7** · Key-event timeline showing held Enter ignored across prompt draw, key release, fresh Enter press and resulting `dir` on 20 × 4 LCD.

### 3.2 Batch deletion and safe cancellation (0.1 target)

- **Starting file** · `A:WORK` holding `SAMPLE.ASM` and `SAMP2.ASM`.
- **Reader knows** · Single-file `DEL` confirmation and wildcard matching.
- **Question** · How do I verify a wildcard delete before anything disappears?
- **Action** · Run `dir samp*.asm` first to preview matches, then `del samp*.asm`, cancel with `Esc` and verify both files remain, then repeat on `B:STORE` (`del b:samp*.asm`) and confirm with fresh Enter.
- **Evidence** · Prompt reports the match count (`2`) and target drive (`A:` or `B:`), `Esc` cancels the entire request with `0` deleted, and fresh Enter deletes both files on `B:` and reports `2` deleted.
- **Paragraph beats** ·
  1. Preview any wildcard pattern with `dir samp*.asm` before running `del`.
  2. Run `del samp*.asm`, check the match count and drive in the prompt, then press `Esc` to cancel the whole batch and confirm with `dir` that both files remain on `A:WORK`.
  3. Repeat on the copies in `B:STORE` (`del b:samp*.asm`), confirm with a fresh Enter and check `dir b:` returns `0 files, 0 bytes`.
  4. Contrast starter 114 (`DEL`/`ERA` prompt only on `*.*` with `ALL (Y/N)?` and delete single or partial-wildcard matches without asking) under the 0.1-target list.
- **Figure S8** · Paired 20 × 4 LCD frames: batch delete prompt showing count and drive, followed by cancelled `dir` intact versus confirmed `dir` empty.

## 4. Consoles, chains, scripts and recovery

### 4.1 Switching consoles, history and services

- **Starting file** · `A:WORK>` on starter 114 with `C:SYSTEM` holding `VDP.SVC`, `GLCD.SVC` and `MON3.SVC`.
- **Reader knows** · Commands, drives and the pager.
- **Question** · How do I move the console between LCD, GLCD, VDP and serial, recall earlier commands and inspect loaded services?
- **Action** · Run `con`, switch displays with `con lcd`, `con glcd`, `con vdp 40` and `con vdp 80`, recall an earlier line with `Up`/`Down`, run `services`, load `mon3.svc`, run `services` again and remove it with `unload`.
- **Evidence** · `con` reports the active console word (`CON: LCD`, `CON: GLCD`, `CON: VDP`, `CON: TTY`), `Up`/`Down` recalls from the 95-byte history ring (lines up to 93 chars), `services` lists loaded residents newest first with page counts, and `unload` removes `MON3.SVC` as lowest resident.
- **Paragraph beats** ·
  1. Run bare `con` to inspect the active console, then test `con lcd`, `con glcd` and `con vdp 40` / `80` / `32` (`VDP.SVC` and `GLCD.SVC` load automatically from `C:SYSTEM` when hardware is fitted and the Matrix switch is on).
  2. Press `Up` and `Down` at the prompt to recall recent commands from the ROM's 95-byte history ring and edit with `Left`, `Right` and `Backspace` (BDOS 10 editor).
  3. Run `services` to see which display driver sits in resident pages below `(0006h)`, load `mon3.svc`, confirm it appears at the top of `services` (newest first) and remove it with `unload`.
  4. Note `cls` clears the console and calls `TN_FRESH` so the next prompt starts on the top row.
- **Figure S9** · Paired `services` output before and after loading `MON3.SVC` on 20 × 4 LCD and 40-column VDP.

### 4.2 Command chains and .CMD scripts

- **Starting file** · `A:SAMPLE.ASM` on `A:WORK`.
- **Reader knows** · How to run single commands and edit text files.
- **Question** · How do I run a build and launch the result only if the build succeeded, and how do I save a sequence in a `.CMD` file?
- **Action** · Run `tas sample &sample` (conditional `&` after space), introduce a syntax error in a scratch copy and run `tas bad &bad !echo failed`, then write a short `CHECK.CMD` with `;` comments, `echo` and `pause` and run `check`.
- **Evidence** · `&` runs `SAMPLE` after a good build and skips `BAD` when `TAS` sets BDOS 108 `FF00h`, while `!` runs `echo failed` regardless. `CHECK.CMD` executes line by line without echoing `;` comments and pauses at `pause`.
- **Paragraph beats** ·
  1. Introduce `!` (always runs next piece) and ` &` (after space or tab, runs next piece only when BDOS 108 code is outside `FF00h`–`FFFEh`). Note an embedded `&` inside a word stays text and a leading `&` on a fresh line is refused.
  2. Test `tas sample &sample` on `A:WORK` and verify `SAMPLE.COM` builds and runs. Then test `tas bad &bad !echo failed` on a broken file to see `bad` skipped (not echoed) and `failed` printed.
  3. Create `CHECK.CMD` with `;` comment lines, `echo` (preserving typed case) and `pause` (any key continues, `Ctrl+C` aborts the script). Run `check` and verify scripts do not nest and cannot `cd` their own drive while running.
  4. Note 0.1 target KD-551 / work item B4: a failed line stops an install script so a failed build cannot install a stale binary (starter 114 continues to the next line in a `.CMD` script unless `&` is used on the same line).
- **Figure S10** · Captured 40-column VDP transcript comparing `tas sample &sample` with `tas bad &bad !echo failed`, marking the skipped piece.

### 4.3 Startup and the recovery prompt

- **Starting file** · `C:STARTUP.CMD` on `C:SYSTEM`, plus a disposable card image for missing-shell recovery.
- **Reader knows** · `.CMD` scripts, `CON` and `CD`.
- **Question** · What runs automatically on cold boot, how do I bypass a bad `STARTUP.CMD` and what happens if `SHELL.COM` is missing?
- **Action** · Read `type c:startup.cmd`, run `exit` to reach the bare ROM prompt and `c:shell.com` to return, then on a disposable image test booting with `C:SHELL.COM` removed (and with both `SHELL.COM` and `CMDR.COM` removed).
- **Evidence** · `C:STARTUP.CMD` selects `C:SHELL.COM`, loads display services quietly when absent (`TN_ENODV`) and runs `HELP /S` (starter 114). `exit` drops to the ROM prompt (`A:WORK>`) and `c:shell.com` restores the shell. On a missing-shell card the minimal ROM prompt still selects drives and runs named programs (0.1 target KD-554/KD-555).
- **Paragraph beats** ·
  1. Inspect `C:STARTUP.CMD` with `type c:startup.cmd` and explain that cold boot runs it once while warm boot never repeats it.
  2. Explain the hardware bypass: holding a keypad key through reset skips `STARTUP.CMD` and lands at the bare prompt (record the port `03h` bit 6 polarity caveat from `docs/diagnostics.md` as hardware-verified only on a checked board).
  3. Type `exit` to leave `SHELL.COM` deliberately, verify the bare ROM prompt keeps `CD`, `CON`, `UNLOAD`, `ECHO`, `PAUSE` and program launching, then restore the shell with `c:shell.com`.
  4. On a disposable image, test missing `SHELL.COM` recovery (using `CMDR` if present) and both-missing recovery (operator repair message per KD-555). Link to [reference.md](reference.md) (Appendices D, G and J) for the single authoritative command, startup and error tables.
- **Figure S11** · Paired 20 × 4 LCD frames of `exit` to the bare ROM prompt and `c:shell.com` restoring `dir`, plus the missing-shell recovery state (0.1 target KD-555).

## Cross-references

- Authoritative command syntax, wildcards, separators and search order: [reference.md](reference.md) (Appendix J).
- Authoritative error messages and recovery paths: [reference.md](reference.md) (Appendix D).
- Authoritative console devices and matrix key encoding: [reference.md](reference.md) (Appendix G).
- Visual two-panel file management: [commander.md](commander.md). Volume creation and deletion: [vol.md](vol.md).

## 0.1 targets to replay

- **KD-554 / KD-555 / A1** · Command policy moved from ROM into `SHELL.COM`, leaving a minimal ROM recovery prompt that selects drives and launches named programs, using Commander if available and directing card repair when both are absent (starter 114 still keeps `CD`, `CON`, `UNLOAD`, `ECHO`, `PAUSE` and `tsWords` dispatch in ROM).
- **KD-546 / B1** · Bare `CD` listing all volumes with four-row paging, replacing `CD ?`.
- **KD-548 / B2** · Wildcard `COPY` (`COPY *.ASM B:`, `COPY *.* B:`), decimal byte counts with units, destination name and conflict confirmation (starter 114 `COPY` accepts one unambiguous file, reports hex records `COPIED xxxx` and overwrites without asking).
- **KD-549 / B2** · `MOVE` for same-volume rename and cross-volume copy-close-delete, removing `REN` and `ERA` completely (starter 114 ships `REN` and `ERA` and has no `MOVE`).
- **KD-550 / B2** · Confirm every `DEL` (single file or batch) with filename/count, drive and fresh Enter (starter 114 asks `ALL (Y/N)?` only for `*.*`).
- **KD-551 / B4** · Sentence-case error messages readable at 20 columns and script-stop on failed lines.
- **KD-545 / C1** · Fresh Enter press required on every destructive confirmation prompt (matrix, desktop and touch verified, with serial noted separately).
