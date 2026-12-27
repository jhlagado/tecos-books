# Editing with TED

Working outline for Tecos 0.1. Baseline for planning is starter 114 (`TED.COM` on `C:SYSTEM`, 13,833 bytes, `apps/ted/src/`, `apps/ted/README.md`, `apps/ted/docs/document.md`). Every exercise ends with a file reopened from disk and assembled cleanly by `TAS`. Replay on the 20 × 4 LCD with the matrix keyboard and on 40-column VDP before drafting.

**Reader** · A programmer maintaining Z80 assembly source or plain text on the TEC-1G. Can run commands from the prompt and distinguish drives and volumes.

**Outcome** · Open and navigate files wider and longer than the LCD, keep two versions safely under 8.3 names, build and run directly with `F9` and `F5`, jump straight to a TAS diagnostic via `TED.ERR`, use selection, search, replace and the shared clipboard and recover cleanly from a failed save.

**Existing material** · Revises the editing, saving, diagnostic and repair workflow from [02-make-a-small-program.md](../content/tec-os/02-make-a-small-program.md), splitting assembler syntax and machine-code checks into [tas.md](tas.md). Authoritative TED key, error and limit tables stay in [reference.md](reference.md) (Appendices D and J).

## Chapter sequence

1. Find the change
2. Keep a second version
3. A diagnostic with an address

## 1. Find the change

### 1.1 Opening a working copy and predicting its output

- **Starting file** · Disposable copy of `SAMPLE.ASM` (4,456 bytes) on `A:WORK` (copied from `ASM`), `B:STORE` empty.
- **Reader knows** · How to copy a file to `A:WORK` and run commands from the prompt.
- **Question** · How do I open a source file in TED, find the text it prints and verify what TED shows on the status row?
- **Action** · Run `ted sample.asm` from `A:WORK>`, read the status row (`TED  SAMPLE.ASM`, line/column, `F1` hint), press `Ctrl+F` to search for `Hello from Tecos.` (`apps/ted/src/data.asm`: `Find: `) and predict what `SAMPLE` will print.
- **Evidence** · `TED` opens `SAMPLE.ASM` via its on-disk piece table (`apps/ted/src/pdoc.asm`), lands on `HELLO: DB "Hello from Tecos."`, and running `F1` confirms active shortcuts and returns to the exact cursor line.
- **Paragraph beats** ·
  1. Launch `ted sample.asm` on `A:WORK>` and read the status row: filename, cursor row and column (`C`), and right-aligned `F1` hint adapted to display width.
  2. Press `F1` (`Fn+1`) briefly to show how TED's 20-column help scrolls (`Up`/`Down`, `Left`/`Right`) and press `Esc` to return unchanged.
  3. Press `Ctrl+F`, enter `Hello`, press `Enter` and confirm `Found` on the status row with the cursor on `HELLO:`. Step to the second match (`Hello from SAMPLE`) using repeat search (`Ctrl+Down` on starter 114, verifying the 0.1 target repeat key once KD-545 aligns `Ctrl+Up`/`Ctrl+Down` to page scrolling).
  4. Predict the exact output strings before making any edit.
- **Figure T1** · Paired 20 × 4 LCD and 40-column VDP captures of `ted sample.asm` stopped at `HELLO:` after `Ctrl+F`. Record build id, image, input sequence, cell data, status row and cursor position outside the grid.

### 1.2 Crossing the edge of the four-line LCD

- **Starting file** · `A:SAMPLE.ASM` open in TED on the 20 × 4 LCD.
- **Reader knows** · Cursor movement with arrows and reading the status row.
- **Question** · When a source line is wider than 20 columns, how do I tell where the cursor sits and be sure no text was clipped?
- **Action** · Move to a line longer than 20 characters (for example the comment on line 1 or `LCDTXT: DB "Hello from SAMPLE   "`), pick a distinctive landmark character near column 19, step right past the edge and return to line start (`Fn+Left` on starter 114, or `Ctrl+Left` on 0.1 target KD-545).
- **Evidence** · Horizontal scrolling shifts the viewport column independently of the file bytes, and returning to column 1 restores the entire line intact.
- **Paragraph beats** ·
  1. Place the cursor on a line longer than 20 columns and identify one distinctive landmark character near the right edge of the 20-column LCD. Record the column number on the status row.
  2. Step right past the landmark so the viewport shifts horizontally, keeping track of the cursor column and the first visible column separately.
  3. Jump back to line start (`Fn+Left` / `Home` on starter 114, or `Ctrl+Left` on 0.1 target KD-545) and line end (`Fn+Right` / `End` or `Ctrl+Right`) and confirm every character stayed intact.
  4. Page vertically through the 225-line file (`Fn+Down`/`Fn+Up` on starter 114, or `Ctrl+Down`/`Ctrl+Up` on 0.1 target KD-545) and jump directly to a line number (`Ctrl+L` on starter 114, or `Ctrl+G` on 0.1 target KD-545).
- **Figure T2** · Three-frame 20 × 4 LCD horizontal strip over one long line of `SAMPLE.ASM`, aligning the shared landmark character across the three frames with cursor column noted outside the cells.

## 2. Keep a second version

### 2.1 Editing, cancelling a quit and checking the saved file

- **Starting file** · `A:SAMPLE.ASM` open in TED at `HELLO:`.
- **Reader knows** · Navigating lines and finding text in TED.
- **Question** · How do I separate an unsaved edit in RAM from the file still on disk?
- **Action** · Change `Hello from Tecos.` to `Hello from WORK.` (using `Backspace` or `Right` then `Backspace` on the matrix keyboard since it has no Delete key), press `Ctrl+Q` (`F10` on 0.1 target KD-545), inspect the save prompt (`Save? Y/N/Esc` on starter 114, or `Enter Save, N Discard, Esc stay` on 0.1 target KD-545) and press `Esc` to stay in the editor.
- **Evidence** · `Esc` keeps the edited buffer open with `Hello from WORK.` intact, while nothing on `A:WORK` has changed yet.
- **Paragraph beats** ·
  1. Edit `Tecos` to `WORK` in `HELLO:`. Explain that TED keeps original bytes on disk and holds typed changes in its RAM added-text arena (`apps/ted/docs/document.md`).
  2. Press `Ctrl+Q` to trigger the unsaved-buffer prompt (`Save? Y/N/Esc` on starter 114, or 0.1 target KD-545 `Enter` save / `N` discard / `Esc` stay with fresh Enter).
  3. Press `Esc` to cancel the quit and confirm the edited line stays on screen, establishing that cancelling leaves both buffer and disk safe.
  4. Save with `Ctrl+S` (watch `Saved` on the status row) or leave unsaved into Section 2.2 when saving under a second name.
- **Figure T3** · Paired 20 × 4 LCD frames: the modified `HELLO:` line with the quit confirmation prompt on row 4, beside the resumed editing screen after `Esc`.

### 2.2 Saving a second 8.3 version and switching with F3 or Ctrl+O

- **Starting file** · Modified `SAMPLE.ASM` open in TED on `A:WORK`.
- **Reader knows** · Editing, saving with `Ctrl+S` and cancelling a quit.
- **Question** · How do I keep both the original and edited versions under separate 8.3 names and tell them apart after reopening?
- **Action** · On 0.1 target (KD-545), press `Ctrl+Shift+S` (Save As) and save as `SAMP2.ASM`. On starter 114 (where `Save as:` prompts only for unnamed buffers and `Ctrl+Shift+S` is not yet wired in TED), copy `SAMPLE.ASM` to `SAMP2.ASM` first or open `SAMP2.ASM` with `F3` (`Open: `), edit and `Ctrl+S`. Flip between `SAMP2.ASM` and `SAMPLE.ASM` with `F3` (`Ctrl+O` on 0.1 target KD-545), then quit and reopen both from the prompt.
- **Evidence** · The status row names `SAMP2.ASM` as active, `dir` on `A:WORK` shows both `SAMPLE.ASM` and `SAMP2.ASM`, and searching `HELLO:` in each shows the differing string.
- **Paragraph beats** ·
  1. Check the active filename on the status row before saving so edits never overwrite the wrong copy.
  2. Save the second copy as `SAMP2.ASM` (0.1 target KD-545 `Ctrl+Shift+S`, keeping the starter 114 workaround noted in the 0.1-target list, and noting that starter 114 `TED` refuses `_` in filenames in `apps/ted/src/command.asm`, a 0.1 contradiction with KD-552).
  3. Use `F3` (`Ctrl+O` on 0.1 target KD-545) to flip back to `SAMPLE.ASM` (the prompt prefills the previous filename so `Enter` flips directly to its saved cursor line) and back to `SAMP2.ASM`.
  4. Quit with `Ctrl+Q` (`F10` on 0.1 target), verify both files with `dir` and reopen `ted samp2.asm` from the prompt to confirm the change is stored on disk.
- **Figure T4** · Paired 20 × 4 LCD frames showing the `F3` flip prompt prefilled with `SAMPLE.ASM` and the status rows of both reopened files at `HELLO:`.

## 3. A diagnostic with an address

### 3.1 Breaking a mnemonic, building with F9 and landing on the error

- **Starting file** · `A:SAMP2.ASM` open in TED on `A:WORK`.
- **Reader knows** · Saving a named `.ASM` file and returning from the prompt.
- **Question** · What happens when I press `F9` on a file with a syntax error, and how does TED know which line failed?
- **Action** · Introduce one deliberate wrong mnemonic in `SAMP2.ASM` (for example change `ld de,HELLO` to `ldx de,HELLO`), press `F9` (`Fn+9`), confirm `Build: SAMP2.ASM` if prompted and observe TAS run and return to TED.
- **Evidence** · TED saves `SAMP2.ASM`, writes `TED.SES`, chains `C:TAS A:SAMP2.ASM!C:TED` via BDOS 47, TAS prints `SAMP2.ASM:<line>:<col>: unknown instruction or directive` into `TED.ERR` and exits with `FF00h`, and TED reopens `SAMP2.ASM` with the cursor on `ldx` and the error text on the status row.
- **Paragraph beats** ·
  1. Change `ld de,HELLO` to `ldx de,HELLO` in `SAMP2.ASM` and press `Fn+9` (`F9`). Explain TED's root file in `TED.SES` (`Build:` asks only when the buffer is not already the valid root).
  2. Trace the automatic chain: TED saves first, runs `TAS` on the root, and TAS writes its diagnostic line to `TED.ERR` before chaining back to TED.
  3. Read the reopened screen: the cursor sits directly at the offending column of `ldx`, and the status row carries TAS's message even if the error lived in an included `.INC` file.
  4. Check that `F9` on a failed build did not produce a new `SAMP2.COM` (any prior `SAMP2.COM` would be stale).
- **Figure T5** · Paired frames: the TAS error output before return and TED's 20 × 4 LCD reopened directly on `ldx de,HELLO` with the status-row diagnostic.

### 3.2 Repairing, building and running with F5

- **Starting file** · `A:SAMP2.ASM` open in TED at the `ldx` diagnostic.
- **Reader knows** · How `F9` builds and returns to an error.
- **Question** · How do I repair the error, build and run in one cycle and prove the reopened file matches the running program?
- **Action** · Change `ldx` back to `ld`, press `F5` (`Fn+5`), read the output (`Hello from WORK.`, screen size, LCD row 2 `Hello from SAMPLE`, digits and beep), press a key to return to TED, quit and run `samp2` directly from the prompt.
- **Evidence** · `F5` saves, builds `SAMP2.COM` and `SAMP2.TBG` cleanly, clears `TED.ERR`, runs `SAMP2` printing `Hello from WORK.`, pauses for a key and returns to TED at the exact edit position. Running `samp2` from the prompt prints the same line.
- **Paragraph beats** ·
  1. Repair `ldx` to `ld` and press `Fn+5` (`F5`). Note that `F5` always builds first and runs `SAMP2` only if TAS succeeds (a failed build never runs a stale executable).
  2. Observe `Hello from WORK.` and the remaining `SAMPLE` outputs, then press a key at the end-of-run pause so TED returns to the same line.
  3. Quit TED (`Ctrl+Q` / `F10`), run `dir` to confirm `SAMP2.COM` and `SAMP2.TBG` beside `SAMP2.ASM` (and `TED.SES` present, `TED.ERR` removed), and run `samp2` from the prompt.
  4. Match the printed greeting back to the reopened `SAMP2.ASM` line.
- **Figure T6** · Captured 40-column VDP output of `SAMP2` showing `Hello from WORK.` paired with `dir` on `A:WORK` listing `SAMP2.ASM`, `SAMP2.COM` and `SAMP2.TBG`.

### 3.3 Selection, clipboard, limits and failed-save recovery

- **Starting file** · `A:SAMP2.ASM` open in TED on `A:WORK`, plus a scratch nearly full volume for failed-save verification.
- **Reader knows** · The full edit-build-run cycle in TED.
- **Question** · How do I move blocks of lines, what limits apply to large files and what happens if a save fails?
- **Action** · Select lines with `Shift+arrows`, indent/outdent with `Tab`/`Shift+Tab`, copy/cut/paste with `Ctrl+C`/`X`/`V`, test `Ctrl+R` replace and `Ctrl+Y` delete line, then attempt `Ctrl+S` on a full or read-only scratch file to observe failure handling.
- **Evidence** · Selected text renders reversed (cleared by `Esc` or plain move, replaced by typing), `Ctrl+X` keeps selection intact if clipboard write fails (`TED.CLP` on starter 114, or shared `C:CLIP.TXT` on 0.1 target KD-553), TED edits files up to 65,535 bytes (`EDIT error 04` above that, and `Full` when the 400-piece table or added-text arena fills) and a failed save (`Save failed ...`) leaves both the original file and the edited buffer intact.
- **Paragraph beats** ·
  1. Practise selecting with `Shift+arrows`, indenting with `Tab` (two spaces) and outdenting with `Shift+Tab`, deleting a line with `Ctrl+Y` and replacing text with `Ctrl+R`.
  2. Copy and paste lines with `Ctrl+C`, `Ctrl+X` and `Ctrl+V` (starter 114 uses `TED.CLP` on TED's load drive, while 0.1 target KD-553 uses shared `C:CLIP.TXT` on `SYSTEM` so text moves between TED, Commander, BASIC and LIVE across volumes). Note cut removes text only after closing the clipboard cleanly.
  3. State TED's measured document limits from `apps/ted/docs/document.md`: 65,535-byte file maximum (`EDIT error 04`), 400 pieces and RAM added-text arena (`Full` -> save to collapse pieces and reclaim room), plus rejected control bytes (`EDIT error 03 L<line> C<col>`) and `.BAK`/`.$$$` save staging.
  4. Test saving to a read-only file or full scratch volume to verify `Save failed` keeps the draft open and original intact. Link to [reference.md](reference.md) (Appendices D and J) for the single authoritative key and error tables.
- **Figure T7** · Captured 20 × 4 LCD frame of reversed `Shift+arrows` selection beside the `Save failed` status row preserving the draft.

## Cross-references

- Authoritative TED key table, error codes (`EDIT error 03/04/05/06`, `Save failed`) and limits: [reference.md](reference.md) (Appendices D and J).
- Next book on the assembly route: [tas.md](tas.md). Live debugging and source export: [live.md](live.md).

## 0.1 targets to replay

- **KD-545 / C1** · Align TED keys with the agreed convention: `F10` quit alongside `Ctrl+Q`, `Enter Save / N Discard / Esc stay` with fresh Enter confirmation, `Ctrl+Shift+S` Save As, `Ctrl+Left`/`Right` beginning/end of line, `Ctrl+Up`/`Down` page up/down, `Ctrl+O` Open (starter 114 uses `F3`), `Ctrl+G` Go to line (starter 114 uses `Ctrl+L`), `Ctrl+A` Select all and `Ctrl+N` New (record any deferred items before drafting).
- **KD-552 (filename underscore contradiction)** · Starter 114 `apps/ted/src/command.asm` (`comNchr`) refuses `_` in filenames. Align with KD-552 supporting filenames (such as `LIVE_DBG.SVC`) or document the exact rule once resolved.
- **KD-553 / C2** · Shared plain-text clipboard `C:CLIP.TXT` on `SYSTEM` replacing `TED.CLP` on TED's load drive.
- **KD-564 / C4** · Complete 20 × 4 LCD + matrix keyboard pass (confirming `Right` then `Backspace` for forward delete on the matrix keyboard and phone keypad access to `F1`/`F5`/`F9`/`F10`).
- **KD-558 / E1** · `TED-SRC` shipping `README.TXT`, `INSTALL.CMD` and `CLEAN.CMD` alongside `BUILD.CMD` (starter 114 ships `BUILD.CMD` only).
