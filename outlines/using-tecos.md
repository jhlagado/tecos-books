# Using Tecos

Working outline for Tecos 0.1. Baseline for planning is starter 114 (three drives: `A:WORK`, `B:STORE` and fixed 8 MiB `C:SYSTEM`). Replay every step against the release card on the 20 × 4 LCD with the matrix keyboard before drafting.

**Reader** · A programmer who has entered a program under MON 3 and wants work to survive power-off on the TEC-1G. Assumes no prior CP/M or BASIC experience. Introduces each Tecos term only when an action requires it.

**Outcome** · Start from a blank working volume, locate and copy a supplied BASIC program (`TIMES.BAS`), run and modify it, save the change, prove it survives a cold start and recover it from a backup volume on `B:STORE`.

**Existing material** · Revises [01-first-session.md](../content/tec-os/01-first-session.md) to replace the old two-drive `A:SYSTEM` / `B:WORK` layout and 40-column VDP starting assumption with the three-drive layout and 20 × 4 LCD baseline. Retires [03-build-a-basic-program.md](../content/tec-os/03-build-a-basic-program.md) in favour of [basic.md](basic.md) and [basc.md](basc.md), and retires [tools/index.md](../content/tools/index.md) as a stale route page. Authoritative command and key tables live in [reference.md](reference.md).

## Chapter sequence

1. Where will the next edit go?
2. A program of your own
3. Tomorrow's session

## 1. Where will the next edit go?

### 1.1 The prompt and the three drives

- **Starting file** · Fresh starter 114 card at cold boot (`A:WORK` and `B:STORE` empty, `C:SYSTEM` fixed).
- **Reader knows** · How to power on the TEC-1G and type on the matrix keyboard.
- **Question** · What do `A:` and `WORK` mean in `A:WORK>`, and why can a command run on an empty volume?
- **Action** · Read the startup banner and prompt, then run `dir` on `A:WORK`.
- **Evidence** · `dir` reports `0 files, 0 bytes`, free space and `WORK`, then returns to `A:WORK>`.
- **Paragraph beats** ·
  1. Match the physical card and Matrix switch to the startup lines on the 20 × 4 LCD (starter 114 prints `Type HELP` from `C:STARTUP.CMD`, while 0.1 target KD-547 shows Tecos version, `HELP`, `CMDR` and drive summary).
  2. Separate the two parts of `A:WORK>`: `A:` is the active drive letter and `WORK` is the volume currently placed in that slot. Predict which part changes when you type `b:`.
  3. Type `dir` and press Enter. Observe `0 files, 0 bytes`, the free space on `WORK` and the returning `A:WORK>` prompt.
  4. Pose the puzzle that earns the next section: if `A:WORK` is empty, where did `dir` come from?
- **Figure U1** · Paired 20 × 4 LCD frames from the same cold-boot replay: last settled frame at `A:WORK>` before `dir`, beside the settled frame after `dir`. Record build id, starter 114 image, input `dir<CR>`, 20 × 4 cells and cursor position outside the grid. Label emulator and hardware captures separately.

### 1.2 Finding where the tools live

- **Starting file** · Fresh starter 114 card at `A:WORK>`.
- **Reader knows** · Drive letter versus volume label and `dir` on an empty volume.
- **Question** · Where are the built-in tools stored and how do `A:`, `B:` and `C:` divide the work?
- **Action** · Switch to `b:` and back to `a:`, list `dir c:` through the pager, then launch `cmdr` from `A:WORK>` and exit with `F10` (`Fn+0`).
- **Evidence** · `b:` shows `B:STORE>`, `dir c:` lists `SHELL.COM`, `CMDR.COM`, `BASIC.COM` (`BASE.COM` on starter 114) and other tools on `SYSTEM`, and `cmdr` opens showing `WORK` and `STORE` even though `WORK` has no files.
- **Paragraph beats** ·
  1. Switch to `b:` to confirm `B:STORE>` is a second empty working drive, then return with `a:`.
  2. Run `dir c:` and meet the 20 × 4 LCD pager: a blinking block in the bottom-right cell pauses the listing without wasting a row. Press Space once, then `Esc` to stop.
  3. State the search rule now that the listing proves it: Tecos searches the current drive first, then `C:SYSTEM`. `C:` stays fixed on `SYSTEM` so tools remain reachable from any working volume.
  4. Launch `cmdr` from `A:WORK>`, press `Tab` to glimpse `B:STORE` on the four-line LCD and exit with `Fn+0` (`F10`), introducing `Fn` plus a digit for function keys before the next chapter needs `F5`.
- **Figure U2** · Two-panel conceptual map of `A:WORK`, `B:STORE` and `C:SYSTEM` beside the captured 20 × 4 LCD frame of `dir c:` paused at the blinking block in cell (3, 19). Record input `dir c:<CR>`, 20 × 4 cells and pager cursor state.

## 2. A program of your own

### 2.1 Copying TIMES from BASIC to WORK

- **Starting file** · Fresh starter 114 card at `A:WORK>` with `TIMES.BAS` (626 bytes) on the unmounted `BASIC` volume.
- **Reader knows** · How to list files, switch drives and use `C:SYSTEM`.
- **Question** · How do I bring a supplied program onto `WORK` without editing the original?
- **Action** · List volumes with `cd` (0.1 target KD-546, where starter 114 uses `cd ?`), mount `BASIC` on `B:` with `cd b:basic`, verify `TIMES.BAS` with `dir b:`, copy it with `copy b:times.bas a:` and restore `B:` with `cd b:store`.
- **Evidence** · `dir` on `A:WORK` shows `TIMES.BAS` at 626 bytes (rounded to 128-byte records on disk: 640 bytes in `dir`), while `BASIC` keeps its original untouched.
- **Paragraph beats** ·
  1. List the card's volumes with `cd` (`cd ?` on starter 114) and locate `BASIC` among the unmounted volumes.
  2. Place `BASIC` on drive `B:` with `cd b:basic` so `A:WORK` stays ready to receive the copy. Check `dir b:` to find `TIMES.BAS` and note its listed byte size.
  3. Run `copy b:times.bas a:` to place a working copy on `A:WORK` (starter 114 reports `COPIED 0005` in hex records, while 0.1 target KD-548 reports decimal bytes and destination).
  4. Restore `B:STORE` with `cd b:store` and check `dir` on `A:WORK` to confirm only your copy sits on `WORK`.
- **Figure U3** · Paired drive-map diagram (`B:` switched to `BASIC` and back to `STORE`) with the captured `dir` listing of `A:WORK` showing `TIMES.BAS` alone.

### 2.2 Running and changing the copy

- **Starting file** · `A:TIMES.BAS` copied from `BASIC` onto `A:WORK`.
- **Reader knows** · `Fn` plus digit for function keys and that `A:TIMES.BAS` is a working copy.
- **Question** · What does `TIMES.BAS` print for a chosen number, and how can one deliberate edit prove my change ran?
- **Action** · Open `basic times` (0.1 target KD-546, where starter 114 uses `base times`), inspect lines 140 to 200, predict row 12 and the total for `3`, run with `F5` (`Fn+5`), return to the editor and change both `12` values in lines 140 and 200 to `6`, then run again with `3`.
- **Evidence** · The unchanged run prints `12 X 3 = 36`, `THEY ADD UP TO 234` and `THAT IS 19.5 ON AVERAGE.` The edited run stops at `6 X 3 = 18`, prints `THEY ADD UP TO 63` and `THAT IS 10.5 ON AVERAGE.`
- **Paragraph beats** ·
  1. Launch `basic times` (`base times` on starter 114) from `A:WORK>`. Read lines 40 to 220 with the arrow keys, locating the loop bound `12` in line 140 and divisor `12` in line 200.
  2. Predict the final row (`12 X 3 = 36`), sum (`234`) and average (`19.5`) for input `3` before pressing `Fn+5` (`F5`).
  3. Run the program, supply a name and `3`, verify all three predictions and press a key at `[Edit]` to return to the listing.
  4. Change `12` to `6` on lines 140 and 200 (leaving the input range `1 TO 12` on lines 70 to 100 alone). Predict `6 X 3 = 18`, sum `63` and average `10.5`, then run with `Fn+5` to confirm.
- **Figure U4** · Captured output before and after the edit on 20 × 4 LCD and 40-column VDP, showing the unsaved `*` header indicator alongside the edited line 140. Record input sequence, display dimensions and cursor position.

### 2.3 Saving, quitting and reopening

- **Starting file** · Modified `TIMES.BAS` open in the BASIC editor with unsaved `*` marker.
- **Reader knows** · How to edit and run with `F5`.
- **Question** · Is the six-row version in memory only or on the card?
- **Action** · Inspect the `*` marker, save with `Ctrl+S`, quit with `Ctrl+Q` (or `F10`, 0.1 target KD-545), check `dir` on `A:WORK` and reopen `basic times` (`base times` on starter 114).
- **Evidence** · The `*` clears after `Ctrl+S`, `dir` shows `TIMES.BAS` on `A:WORK`, and the freshly reopened listing still shows `FOR i = 1 TO 6` and `t / 6`.
- **Paragraph beats** ·
  1. Point to the `*` in the header: `F5` ran the program from memory without updating the file on the card.
  2. Press `Ctrl+S` and wait for the `*` to clear. Quit to the prompt with `Ctrl+Q` (`F10` on 0.1 target).
  3. Check `dir` on `A:WORK`, then reopen `basic times` (`base times`) and inspect lines 140 and 200 to separate a changed screen from a changed file on disk.
  4. Raise the next chapter's test: reopening proved the file reached the block cache or card during one session, so only a cold start proves it survives power-off.
- **Figure U5** · Paired editor header before and after `Ctrl+S` (marking the disappearing `*`) beside the reopened line 140 on 20 × 4 LCD.

## 3. Tomorrow's session

### 3.1 What survives a cold start

- **Starting file** · Saved six-row `A:TIMES.BAS` on `A:WORK`, unmodified twelve-row `TIMES.BAS` on `BASIC`.
- **Reader knows** · How to save, quit and reopen a program during one session.
- **Question** · After switching the machine off and on again, does my change still run and is the original still intact?
- **Action** · Cold start the TEC-1G (or power-cycle in Workbench), verify `A:WORK>` returns, open `basic times` (`base times`), press `F5` with `3`, then mount `BASIC` on `B:` and inspect the original `TIMES.BAS` with `type b:times.bas`.
- **Evidence** · `A:TIMES.BAS` prints the six-row table (`63` and `10.5`) after cold start, while `B:TIMES.BAS` on `BASIC` still shows `FOR i = 1 TO 12` and `t / 12`.
- **Paragraph beats** ·
  1. Power off and back on with the same card. Observe that `A:WORK`, `B:STORE` and `C:SYSTEM` return from the card's volume table.
  2. Launch `basic times` (`base times`) from `A:WORK>`, run with `3` and verify the six-row result survived the cold start.
  3. Quit, mount `BASIC` on `B:` with `cd b:basic` and read `type b:times.bas` to verify the supplied copy was never altered, then restore `cd b:store`.
  4. Draw the path of the session: one shared interpreter on `C:SYSTEM`, two separate `TIMES.BAS` files on `WORK` and `BASIC`, and edits written only to the working volume.
- **Figure U6** · Relationship diagram of `C:SYSTEM` (`BASIC.COM`), `A:WORK` (`TIMES.BAS`, 6 rows) and `BASIC` (`TIMES.BAS`, 12 rows), paired with the captured post-reboot output frame.

### 3.2 Keeping a backup and practising recovery

- **Starting file** · Verified six-row `A:TIMES.BAS` on `A:WORK`, empty `B:STORE`.
- **Reader knows** · How to copy between `A:` and `B:` and verify saved work across a cold start.
- **Question** · How do I keep a known-good copy on `STORE` and prove I can restore it?
- **Action** · Copy `TIMES.BAS` to `B:` (`copy times.bas b:`), verify `dir b:`, delete `A:TIMES.BAS` with `del times.bas`, confirm `A:WORK` is empty, copy back `copy b:times.bas a:` and run it once more.
- **Evidence** · `dir` drops to `0 files, 0 bytes` after `del`, then returns `TIMES.BAS` after restoring from `B:STORE`, and `F5` with `3` prints `63` and `10.5` again.
- **Paragraph beats** ·
  1. Copy `TIMES.BAS` onto `B:STORE` (`copy times.bas b:`) and check `dir b:` before touching the working copy.
  2. Remove the working copy with `del times.bas` (0.1 target KD-550 confirms filename and drive with a fresh Enter, whereas starter 114 deletes a single file immediately). Verify with `dir` that `A:WORK` is empty.
  3. Restore from `B:STORE` with `copy b:times.bas a:`, reopen in `BASIC` (`BASE`) and run with `3` to confirm the backup is complete and runnable.
  4. Hand off along the library routes: [help.md](help.md) when a name or key slips away, [shell.md](shell.md) and [commander.md](commander.md) for managing files, [basic.md](basic.md) for programming in BASIC and [ted.md](ted.md) / [live.md](live.md) for Z80 assembly.
- **Figure U7** · Three-frame 20 × 4 LCD strip showing `dir b:` with backup, `del times.bas` confirmation prompt (0.1 target) and restored `dir` on `A:WORK`.

## Cross-references

- Authoritative command syntax, startup behaviour and key conventions: [reference.md](reference.md) (Appendices D, G and J).
- Next books on the first route: [help.md](help.md), [shell.md](shell.md), [commander.md](commander.md) and [basic.md](basic.md).

## 0.1 targets to replay

- **KD-545 / C1** · `F10` exit in BASIC editor and fresh Enter confirmation on destructive prompts (starter 114 `BASE.COM` leaves `F10` unassigned and uses `Ctrl+Q` with `Y/N/Esc`).
- **KD-546 / B1** · Bare `CD` listing all volumes with four-row paging, and command name `BASIC` replacing starter 114 `BASE` (starter 114 uses `CD ?` without paging and `BASE TIMES`).
- **KD-547 / B3** · Startup screen showing Tecos version, `HELP`, `CMDR`, `CD`, drives and free memory where space permits (starter 114 `STARTUP.CMD` runs `HELP /S`, printing `Type HELP`).
- **KD-548 / B2** · `COPY` reporting decimal byte counts with units and destination name (starter 114 prints `COPIED xxxx` in hex records).
- **KD-550 / B2** · `DEL` confirming every single-file delete with filename, drive and fresh Enter (starter 114 prompts only on `*.*`).
