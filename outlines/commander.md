# Commander

Working outline for Tecos 0.1. Baseline for planning is starter 114 (`CMDR.COM` on `C:SYSTEM`, 12,219 bytes, `apps/cmdr/src/`). Replay every operation on the 20 × 4 LCD with the matrix keyboard, on GLCD, on 40-column VDP and on the Workbench phone keypad before drafting.

**Reader** · Someone organising a project across two volumes on the TEC-1G. Knows what drives and volumes are and can launch a command from the prompt.

**Outcome** · Navigate two file panels across every display width, mount volumes with `F7`, view and quick-edit files within memory limits, copy, move, rename and delete files safely with marks, launch programs and commands from the active pane and verify surviving files back at the shell.

**Existing material** · New application book for Commander. Pairs with [shell.md](shell.md) (which revises [04-work-with-files.md](../content/tec-os/04-work-with-files.md) and [05-drives-and-user-areas.md](../content/tec-os/05-drives-and-user-areas.md)). Authoritative key, association and recovery tables stay in [reference.md](reference.md) (Appendices D and J). Note that `apps/cmdr/README.md` still states `CMDR.COM` sits on every `A:` volume, whereas on starter 114 it lives on `C:SYSTEM`.

## Chapter sequence

1. Which pane owns the next action?
2. One file in two places
3. A safe way back

## 1. Which pane owns the next action?

### 1.1 Two panes across four display widths

- **Starting file** · Fresh starter 114 card at `A:WORK>` with `B:STORE` mounted.
- **Reader knows** · Drives `A:`, `B:` and `C:` and how `Fn+1` through `Fn+0` send `F1` through `F10`.
- **Question** · How do I tell which panel is active, which file is selected and where a copy will land on a four-row LCD versus a wider screen?
- **Action** · Run `cmdr` from `A:WORK>`, press `Tab`, `Left` and `Right` on the 20 × 4 LCD, then repeat on GLCD (21 × 8) and VDP 40 columns. Also test `cmdr` on `CON TTY`.
- **Evidence** · On 20 × 4 LCD only the active panel shows (hollow triangle at cursor, filled when marked, right arrow beside active label briefly on `Tab`). GLCD and VDP 32 show one tall panel with both labels at the top and the active label reversed. VDP 40 and 80 show both panels side by side (`>` active, `-` inactive). Serial refuses `CMDR` and returns to the prompt.
- **Paragraph beats** ·
  1. Launch `cmdr` from `A:WORK>` (or with explicit arguments such as `cmdr a: b:`). Note Commander requires Tecos ABI 6.12 (`CMDR: need ABI 6.12` on older ROMs) and refuses the serial terminal.
  2. Teach the three-item check in fixed order before any file action: active panel (focus), selected file and destination panel.
  3. Press `Tab` on the 20 × 4 LCD to switch panels and read the brief volume line (`Left`/`Right` select a panel and show its volume again). Notice each row shows full filename plus size in 128-byte records (or `K` for large files).
  4. Compare the same state on GLCD (8 rows, 21 columns) and VDP 40 columns (both panels side by side, 22 file rows, bottom function bar `1`–`9`, `0` on VDP).
- **Figure C1** · Side-by-side schematic of the same `WORK`/`STORE` session on 20 × 4 LCD (before and right after `Tab`) and 40-column VDP. Record build id, image, input `cmdr<CR>`, `Tab`, cell data, reversed label and cursor markers outside the grids.

### 1.2 Selecting a volume with F7

- **Starting file** · Commander open on `A:WORK` (active) and `B:STORE`.
- **Reader knows** · Focus, active panel and `Tab` switching.
- **Question** · How do I bring `ASM` into the active panel without leaving Commander or disturbing `B:STORE`?
- **Action** · Press `F7` (`Fn+7`), scroll down past the fourth entry on the 20 × 4 LCD, cancel once with `Esc`, reopen `F7`, select `ASM` with `Enter` and locate `SAMPLE.ASM` with arrows and `Ctrl+Up`/`Ctrl+Down`.
- **Evidence** · `F7` lists all 11 volumes marking `Left`, `Right` or `Both`. Cancelling with `Esc` leaves `A:WORK` unchanged. Accepting `ASM` changes only the active panel to `A:ASM` (clearing that panel's marks) and lists `SAMPLE.ASM`.
- **Paragraph beats** ·
  1. Press `F7` (`Fn+7`) to open the full-height volume list (backed by `TN_DESC` and `TN_MOUNT`). Scroll down with `Down` past row 4 on the 20 × 4 LCD so the reader tracks off-screen choices (`Ctrl+Up`/`Ctrl+Down` pages by 4, 8 or 24 volumes).
  2. Press `Esc` (or `F7`) to cancel, proving the panel stayed on `WORK`. Reopen `F7`, highlight `ASM` and press `Enter`.
  3. Confirm only the active panel changed to `A:ASM`, while `Tab` confirms `B:STORE` stayed unchanged and `C:SYSTEM` stayed fixed.
  4. Move through `ASM` with `Up`/`Down`, `Ctrl+Up`/`Ctrl+Down` (page) and `Ctrl+Left`/`Ctrl+Right` (first/last file) to highlight `SAMPLE.ASM`.
- **Figure C2** · Paired 20 × 4 LCD and 21 × 8 GLCD views of the `F7` volume selector at the same highlight, marking off-screen items and the settled return panel on `A:ASM`.

### 1.3 Viewing text and meeting a binary or size limit

- **Starting file** · Commander with `A:ASM` active (`SAMPLE.ASM` and `HELLO.COM` visible) and `BASIC` available for `CAVERNS.BAS` (28,256 bytes).
- **Reader knows** · Moving the highlight and switching volumes with `F7`.
- **Question** · How do I read a source file inside Commander, and what happens if I press `F3` on a `.COM` binary or a file too large for RAM?
- **Action** · Press `F3` on `SAMPLE.ASM`, scroll and search with `Ctrl+F` (`Screen`) and exit with `Esc`. Then press `F3` on `HELLO.COM`, switch to `BASIC` and press `F3` on `CAVERNS.BAS` before returning to `ASM`.
- **Evidence** · `SAMPLE.ASM` opens in the viewer (`Ctrl+F` highlights `Screen` and `Up`/`Down` step matches). `HELLO.COM` refuses binary bytes cleanly and returns to the panel. `CAVERNS.BAS` reports `File too large` without modifying the file.
- **Paragraph beats** ·
  1. Highlight `SAMPLE.ASM` and press `F3`. Scroll with arrows and `Ctrl+Up`/`Ctrl+Down`, search with `Ctrl+F` (literal text up to 19 characters, `Up`/`Down` between matches, `Esc` or `Enter` stops at match) and leave with `Esc`.
  2. Highlight `HELLO.COM` and press `F3` to observe the non-text refusal and clean recovery back to the file list.
  3. Open `BASIC` briefly with `F7` and press `F3` on `CAVERNS.BAS` (28,256 bytes) to trigger `File too large`. Explain that Commander loads the whole text into RAM (measure starter 114 / 0.1 limits per display before drafting, as starter 109 measured 17,115 bytes GLCD, 17,371 VDP and 18,193 LCD) and direct larger files to [ted.md](ted.md).
  4. Return the active panel to `A:ASM` via `F7`.
- **Figure C3** · Paired 20 × 4 LCD frames of `F3` search match on `SAMPLE.ASM` and the `File too large` status row on `CAVERNS.BAS`.

## 2. One file in two places

### 2.1 Copying with F5 and checking free space with F9

- **Starting file** · Commander with `A:ASM` active (`SAMPLE.ASM` highlighted) and `B:STORE` in the other panel.
- **Reader knows** · Focus, destination checking with `Tab` and viewing with `F3`.
- **Question** · How do I check that a file fits on the other volume and copy it without changing the original?
- **Action** · Check `B:STORE` with `Tab`, return to `A:ASM`, press `F9` on `SAMPLE.ASM`, close `F9` with any key and press `F5`.
- **Evidence** · `F9` reports free space on both volumes, file size and `Fits`. `F5` flashes the busy indicator in the last cell, copies `SAMPLE.ASM` to `B:STORE` via scratch file and verify, and `Tab` shows `SAMPLE.ASM` on `B:STORE` while `A:ASM` keeps the original.
- **Paragraph beats** ·
  1. Press `Tab` to confirm `B:STORE` is the destination and check its contents, then `Tab` back to `A:ASM` and highlight `SAMPLE.ASM`.
  2. Press `F9` to inspect free space on both panels and `Fits` or `Too big` (noting whole-block allocation and replacement space for both old and new files). Press any key to close.
  3. Press `F5` to start the copy immediately. Explain the busy cell indicator (underline on LCD, flashing block on GLCD/VDP) and read-back check.
  4. Press `Tab` to verify `SAMPLE.ASM` sits on `B:STORE` with matching record size, leaving `A:ASM` untouched.
- **Figure C4** · Paired 20 × 4 LCD frames: `F9` space check showing `Fits`, and `B:STORE` after `Tab` displaying the copied `SAMPLE.ASM`.

### 2.2 Copying under a new name with Ctrl+F5 and Shift+F5

- **Starting file** · `A:ASM` active (`SAMPLE.ASM` highlighted) and `B:STORE` holding `SAMPLE.ASM`.
- **Reader knows** · Plain `F5` copy and `Tab` switching.
- **Question** · How do I copy a file under a new name, mark several files as a batch and handle a name that already exists on the destination?
- **Action** · Press `Ctrl+F5` on `SAMPLE.ASM`, edit the prefilled name to `SAMP2.ASM` and press `Enter`. Repeat with `Shift+F5` (empty field) for `SAMP3.ASM`. Test plain `F5` on `SAMPLE.ASM` again to trigger the replace dialogue (`Enter`, `N`, `A`, `Esc`), then mark two files on `B:STORE` with `Space` / `Shift+Up`/`Down` and clear marks with `Esc`.
- **Evidence** · `Ctrl+F5` prefills `SAMPLE.ASM` and `Shift+F5` opens empty (verifying modified `F5` on matrix keyboard and Workbench **Commander keys** / phone keypad). Repeating plain `F5` asks before replacing and `N` or `Esc` keeps the existing file intact.
- **Paragraph beats** ·
  1. Explain the modifier rule on `F3`–`F6`: `Ctrl` asks for the filename starting with the current name, and `Shift` asks starting empty. Both act on the cursor file alone and leave marks untouched.
  2. Press `Ctrl+F5` on `SAMPLE.ASM`, edit the name to `SAMP2.ASM` and press `Enter` (note on a phone in Workbench, tap `Ctrl` then `F5` on the keypad or use **Commander keys**). Repeat with `Shift+F5` to verify the empty prompt and create `SAMP3.ASM` on `B:STORE`.
  3. Press plain `F5` on `SAMPLE.ASM` again to meet the overwrite dialogue (`Enter` replace, `N` skip leaving mark, `A` replace all remaining, `Esc` stop). Press `Esc` to keep the existing copy.
  4. Switch to `B:STORE` with `Tab`, mark `SAMP2.ASM` and `SAMP3.ASM` with `Space` (or `Shift+Up`/`Down`), watch the filled triangle on LCD (or `*` and count `(2)` on wider displays) and clear marks with `Esc`.
- **Figure C5** · Paired 20 × 4 LCD frames: `Ctrl+F5` prefilled destination prompt and the overwrite dialogue with choices on row 4. Verify matrix and phone input sequences separately.

### 2.3 Quick edits, clipboard and a full destination

- **Starting file** · `B:STORE` active holding `SAMPLE.ASM`, `SAMP2.ASM` and `SAMP3.ASM`.
- **Reader knows** · Viewing with `F3` and copying with `F5`.
- **Question** · How do I make a small text edit inside Commander, move lines through the clipboard and recognise a failed copy or save?
- **Action** · Open `SAMP2.ASM` with `F4`, select a line with `Shift+Down`, copy with `Ctrl+C`, paste with `Ctrl+V`, change one greeting character, save with `Ctrl+S`, leave with `Esc` (testing `Enter Save`, `N Discard`, `Esc` stay) and compare `SAMP2.ASM` with `SAMPLE.ASM` via `F3`. On a scratch full volume, attempt `F5` to observe the failed-copy refusal.
- **Evidence** · Quick editor opens in a 4 × 20 viewport, marks selected lines with `*` in column 20, writes the clipboard (`TC.CLP` on starter 114, or shared `C:CLIP.TXT` on 0.1 target KD-553), saves via scratch file and `BAK` backup and leaves the original intact when destination space runs out.
- **Paragraph beats** ·
  1. Press `F4` on `SAMP2.ASM` (`Ctrl+F4` / `Shift+F4` can start a new named file). Point out the 4 × 20 editing viewport and that Commander opens its own work files (`TC.CLP`, `$$$`, `$$0`, `BAK`, `BA0`) view-only.
  2. Select a line with `Shift+Up`/`Down` (noting `*` in the last column), copy with `Ctrl+C` and paste above the cursor with `Ctrl+V` (starter 114 writes `TC.CLP` on the edited drive, while 0.1 target KD-553 uses shared `C:CLIP.TXT` on `SYSTEM`). Use `Ctrl+R` to replace one character in `HELLO:`.
  3. Press `Ctrl+S` to save in place, make one temporary change and press `Esc` to inspect the leave prompt (`Enter Save N Discard`, `Esc` returns to editing). Press `N` to discard the temporary change and compare `SAMP2.ASM` against `SAMPLE.ASM` with `F3`.
  4. On a scratch nearly full volume, try `F5` to observe the failed-copy screen, explaining that Commander writes a scratch file first so the source stays whole.
- **Figure C6** · Captured 20 × 4 LCD frames of Commander's quick editor with a selected line (`*` at column 20) and the `Esc` leave prompt (`Enter Save N Discard`).

## 3. A safe way back

### 3.1 Renaming with F2 and deleting safely with F8

- **Starting file** · `B:STORE` active holding `SAMPLE.ASM`, `SAMP2.ASM` and `SAMP3.ASM`.
- **Reader knows** · Marks, copying and quick editing.
- **Question** · How do I rename a file in place and delete disposable copies without accidentally confirming a destructive prompt?
- **Action** · Rename `SAMP3.ASM` to `SAMP4.ASM` with `F2`, highlight `SAMP4.ASM`, press `F8`, cancel once with `Esc`, press `F8` again and confirm with a fresh `Enter` (0.1 target KD-545), then repeat for `SAMP2.ASM`.
- **Evidence** · `F2` edits the old name in place (refusing an existing name). `F8` shows filename, count and volume, preserves the file on `Esc` and removes it on fresh `Enter`, leaving `SAMPLE.ASM` alone on `B:STORE`.
- **Paragraph beats** ·
  1. Highlight `SAMP3.ASM` and press `F2`. Edit the name with Backspace to `SAMP4.ASM` and press `Enter` (note `F6` on the same volume is refused because `F2` renames in place).
  2. Highlight `SAMP4.ASM` and press `F8`. Check the first filename, count and volume in the 4-row dialogue (on LCD it fills the screen, and on VDP it draws a centred box).
  3. Press `Esc` first and verify `SAMP4.ASM` is still listed. Press `F8` again, confirm with a fresh `Enter` (0.1 target KD-545: held Enter cannot confirm) and check `SAMP4.ASM` is gone.
  4. Remove `SAMP2.ASM` the same way, leaving only the verified `SAMPLE.ASM` copy on `B:STORE`.
- **Figure C7** · Paired 20 × 4 LCD and 40-column VDP frames of the `F8` delete dialogue showing filename, count and volume, with key choices labelled outside the grids.

### 3.2 Running programs and commands from the active pane

- **Starting file** · Commander with `A:ASM` active (`HELLO.COM` present) and `B:STORE` holding `SAMPLE.ASM`.
- **Reader knows** · Navigating panels and running commands at the shell.
- **Question** · How do I launch a program or type a shell command from Commander and land back on the same two panels?
- **Action** · Press `Enter` on `HELLO.COM` on `A:ASM`, then switch to `B:STORE` and run `tas sample` via `Ctrl+Enter` (starter 114) or direct typing at the bottom command prompt (0.1 target KD-556), observing the refreshed panel on return.
- **Evidence** · `HELLO.COM` prints `A` and chains back to Commander (`!CMDR` via BDOS 47) with both panels intact and cursor on `HELLO.COM`. Running `tas sample` creates `SAMPLE.COM` and `SAMPLE.TBG` on `B:STORE` and Commander refreshes the directory on return.
- **Paragraph beats** ·
  1. Highlight `HELLO.COM` on `A:ASM` and press `Enter`. Observe the output and automatic return to Commander with the cursor back on `HELLO.COM` and marks cleared. Explain `Enter` runs `.COM`, `.SVC`, `.MN3` (with `MON3.SVC`) and `.CMD` (which exits to the shell) and checks `TC.EXT` for other types.
  2. Switch to `B:STORE` (`Tab`) and run `tas sample` from Commander's command entry. On starter 114 press `Ctrl+Enter` (up to 39 characters, prefilling selected program and other panel's file). On 0.1 target (KD-556, work item C3) type directly in the panel to start a command on the visible bottom prompt (borrowing row 4 on the 20 × 4 LCD).
  3. Confirm that returning from `tas sample` re-reads `B:STORE` (`Reading`) and shows `SAMPLE.COM` and `SAMPLE.TBG` beside `SAMPLE.ASM`.
  4. Note when Commander does not come back (disk error, `Ctrl+C`, `.CMD` script or a program chaining its own line) and how typing `cmdr` restores it.
- **Figure C8** · Paired 20 × 4 LCD frames of direct command entry / `Ctrl+Enter` on `B:STORE` and the refreshed panel listing `SAMPLE.COM` after return.

### 3.3 Leaving Commander and recovery checks

- **Starting file** · `B:STORE` holding `SAMPLE.ASM`, `SAMPLE.COM` and `SAMPLE.TBG`.
- **Reader knows** · Every core panel and quick-editor action.
- **Question** · How do I confirm the card state from the shell after leaving Commander, and what do leftover `$$$` or `BAK` files mean after an interruption?
- **Action** · Exit Commander with `F10` (`Fn+0`, plus `Ctrl+Q` on 0.1 target KD-545), run `dir b:` at the prompt and review the recovery rules for interrupted copies, saves and split renames.
- **Evidence** · `dir b:` matches Commander's last panel listing (`SAMPLE.ASM`, `SAMPLE.COM`, `SAMPLE.TBG`), and `A:ASM` still holds the untouched original.
- **Paragraph beats** ·
  1. Press `F10` (`Fn+0`) to return to the shell prompt and run `dir b:` to verify the surviving files independently of Commander.
  2. Summarise what to inspect if power loss or a card fault interrupts a copy, replace, quick save or multi-extent `F2` rename (`$$$`/`$$0`, `BAK`/`BA0`, `Left`/`Kept`/`Split name`), stressing never to delete a leftover before verifying a complete copy's contents.
  3. Close with a concise task pointer to the single authoritative Commander key and recovery tables in [reference.md](reference.md) (Appendices D and J).
- **Figure C9** · None (verified shell `dir b:` transcript compared with Figure C8).

## Cross-references

- Authoritative Commander key table, `TC.EXT` association syntax and command-line launch arguments: [reference.md](reference.md) (Appendix J).
- Authoritative Commander recovery messages (`Left`, `Kept`, `Split name`, `Old`, `New`): [reference.md](reference.md) (Appendix D).
- Command-line counterpart: [shell.md](shell.md). Larger text editing: [ted.md](ted.md).

## 0.1 targets to replay

- **KD-545 / C1** · Fresh Enter press required on `F8` delete, overwrite and leave-editor prompts, `Ctrl+Q` quit alias alongside `F10` and aligned editor navigation keys where supported (starter 114 Commander uses `F10` alone to quit the browser and does not block held Enter across prompts).
- **KD-553 / C2** · Shared plain-text clipboard `C:CLIP.TXT` on `SYSTEM` replacing `TC.CLP` on the edited file's drive so lines move directly between Commander, TED, BASIC and LIVE across volume changes.
- **KD-556 / C3** · Direct command entry by typing in a file panel with a visible bottom command prompt (borrowing row 4 on the 20 × 4 LCD), replacing `Ctrl+Enter`-only entry while sharing one command language with `SHELL.COM`.
- **KD-564 / C4** · Complete end-to-end 20 × 4 LCD pass with the matrix keyboard and phone keypad verification for modified `F3`–`F6` keys.
- **KD-558 / E1** · `CMDR-SRC` shipping `README.TXT`, `INSTALL.CMD` and `CLEAN.CMD` alongside `BUILD.CMD` (starter 114 ships `BUILD.CMD` only, covered in [internals.md](internals.md) Ch 7).
