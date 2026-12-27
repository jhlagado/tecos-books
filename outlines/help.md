# Finding help on the machine

Working outline for Tecos 0.1. Baseline for planning is starter 114 (`HELP.COM` at 417 bytes in `programs/help.asm`, `CMDR.COM` help in `apps/cmdr/src/help.asm`, `TED.COM` help in `apps/ted/src/data.asm` and `LIVE.HLP` in `apps/live/src/help.asm`). Replay on the 20 × 4 LCD with the matrix keyboard and verify phone touch controls in Workbench before drafting.

**Reader** · Anyone at the TEC-1G prompt or inside a supplied application who remembers the task and has forgotten the command name, syntax or shortcut. Assumes no printed manual is on the bench.

**Outcome** · Reach command help from the prompt, navigate paged help on four rows, open and leave context-sensitive `F1` help inside each supplied application without disturbing open work and trace a failed command back to a working retry.

**Existing material** · New pocket guide for Tecos 0.1 under KD-547. Replaces the stale tool summary in [tools/index.md](../content/tools/index.md) (retired). Authoritative error and command tables stay in [reference.md](reference.md) (Appendices D and J) rather than being duplicated here.

## Chapter sequence

1. Where do I begin?
2. Which keys work here?
3. A failed command

## 1. Where do I begin?

### 1.1 From the startup hint to HELP

- **Starting file** · Fresh starter 114 card at `A:WORK>` immediately after cold boot.
- **Reader knows** · How to type a command and press Enter at the prompt.
- **Question** · Where do I find the command to list files when the prompt gives me no menu?
- **Action** · Follow the startup hint (`Type HELP` on starter 114, or the 0.1 target KD-547 startup screen naming version, `HELP` and `CMDR`), type `help`, locate `DIR`, leave help with `Esc` and run `dir` on `A:WORK`.
- **Evidence** · Help opens on the current display without changing drive `A:WORK`, displays `DIR` and returns cleanly to `A:WORK>`, where `dir` prints `0 files, 0 bytes`.
- **Paragraph beats** ·
  1. Read the startup hint on the 20 × 4 LCD and type `help`. Explain that `HELP.COM` runs from `C:SYSTEM` so it works on any empty working volume.
  2. On 0.1 target (KD-547), navigate the scrolling topic menu backed by `C:HELP.TXT` with `Up`/`Down` and open the files topic with `Enter`. Note that starter 114 instead opens a 21-line static listing paged directly from `HELP.COM`.
  3. Locate `DIR` in the visible lines, leave help with `Esc` and verify the prompt is still `A:WORK>`.
  4. Run `dir` immediately so the lookup ends in an observed command result.
- **Figure H1** · Paired 20 × 4 LCD frames: startup hint at `A:WORK>` beside the opening screen of `help`. Record build id, starter 114 / 0.1 candidate image, input `help<CR>`, 20 × 4 cells and cursor outside the grid.

### 1.2 Paging on four lines and direct lookup

- **Starting file** · `A:WORK>` after leaving `help`.
- **Reader knows** · How to open `help` and exit with `Esc`.
- **Question** · How do I read past the fourth LCD line without losing rows, and how do I jump straight to one command?
- **Action** · Open `help`, note the last visible row on the 20 × 4 LCD, advance one page (Space on starter 114 `TN_PAGE`, or `Ctrl+Down` / `Down` in 0.1 target `HELP.COM`), exit with `Esc`, then run `help cd` (0.1 target KD-547).
- **Evidence** · The row after the last visible item appears cleanly at the top of the next view, and `help cd` opens the `CD` topic directly at 20 columns without changing `A:WORK`.
- **Paragraph beats** ·
  1. Reopen `help` on the 20 × 4 LCD and identify the bottom visible item together with the pager cue (blinking block in cell (3, 19) on starter 114, or scroll arrows and `Ctrl+Up`/`Ctrl+Down` paging in 0.1 target KD-547).
  2. Advance one page and check that the first row of the new page follows the last row of the previous page with nothing skipped.
  3. Exit with `Esc` and run direct lookup `help cd` (0.1 target KD-547) to jump straight to volume switching without browsing the menu.
  4. Verify on a wider display (40-column VDP or 21 × 8 GLCD) that the same `C:HELP.TXT` adapts to available height while keeping short lines readable on four rows.
- **Figure H2** · Two paired 20 × 4 LCD frames showing the last item before paging and the first item after it, alongside a 21 × 8 GLCD view of the same topic. Mark the pager indicator outside the cells.

## 2. Which keys work here?

### 2.1 Help inside Commander

- **Starting file** · `A:WORK` holding a copy of `SAMPLE.ASM` (from `ASM`) and `B:STORE` empty.
- **Reader knows** · How to launch a command from the prompt and reach function keys with `Fn+1` to `Fn+0`.
- **Question** · How do I check a shortcut inside Commander and get back to the exact file I selected?
- **Action** · Run `cmdr`, highlight `SAMPLE.ASM`, press `F1` (`Fn+1`), scroll down to `F3 View`, return with `Esc`, press `F3` to view `SAMPLE.ASM`, press `F1` inside the viewer (`HelpView`) and return with `Esc` twice to the panel, then exit with `F10`.
- **Evidence** · Browser help (`HelpTC`) shows `F3 View    F4 Edit`, returning lands back on `SAMPLE.ASM`, and viewer help (`HelpView`) shows only viewer keys (`^F Find`, `^C Copy line(s)`).
- **Paragraph beats** ·
  1. Launch `cmdr` and highlight `SAMPLE.ASM`. Press `Fn+1` (`F1`) to open Commander's context help (`apps/cmdr/src/help.asm`), which uses the full display height and scrolls with `Up`/`Down`.
  2. Scroll until `F3 View    F4 Edit` is visible. Note the caret convention (`^` means `Ctrl`) and close help with `Esc` or `F1`.
  3. Confirm the cursor is still on `SAMPLE.ASM` and press `F3` to open the file viewer. Press `F1` again to confirm help matches the current mode rather than repeating the browser list.
  4. Press `Esc` to leave help, `Esc` to leave the viewer and `F10` (`Fn+0`) to exit Commander.
- **Figure H3** · Three 20 × 4 LCD frames from one Commander session: `SAMPLE.ASM` selected, `F1` browser help scrolled to `F3 View` and `F1` viewer help inside `SAMPLE.ASM`.

### 2.2 Help across TED, LIVE and BASIC

- **Starting file** · `A:SAMPLE.ASM` on `A:WORK`, `HELLO.COM` with `HELLO.TBG` on `ASM` and `TIMES.BAS` on `BASIC`.
- **Reader knows** · `F1` opens context help and `Esc` returns in Commander.
- **Question** · Does `F1` work the same way in TED, LIVE and BASIC, and how do their help screens page and return?
- **Action** · Open `F1` in `ted sample.asm`, in `live hello` (both Code and Edit views) and in `basic times` (`base times` on starter 114), check paging keys and confirm the cursor and edits survive returning.
- **Evidence** · TED (`apps/ted/src/data.asm`, `main.asm`) scrolls `HelpText` with `Up`/`Down`, pages with `Left`/`Right` and returns via `Esc`/`F1`. LIVE (`apps/live/src/help.asm`) opens `LIVE.HLP` for the exact view (6 pages in Code, 4 in Edit), turns pages with `Left`/`Right` and returns via `Esc`. Starter 114 `BASE.COM` has no `F1` help yet (0.1 target KD-545 / work item C1).
- **Paragraph beats** ·
  1. Open `ted sample.asm`, move to line 5, press `F1`, step through the 20-column rows with `Up`/`Down` and `Left`/`Right` and return with `Esc` to verify the cursor stayed on line 5. Quit with `Ctrl+Q`.
  2. Mount `ASM` (`cd asm`), open `live hello`, press `F1` in Code (`CODE        HELP 1/6`) and turn pages with `Left`/`Right`. Press `Esc` to return to `0100h`, press `E` and `F1` (`EDIT        HELP 1/4`) to confirm context switching, then leave LIVE (`Q` on starter 114, or `F10` on 0.1 target KD-545).
  3. Mount `BASIC` (`cd basic`) and open `basic times` (`base times` on starter 114). Record the 0.1 target `F1` help check (KD-545 / work item C1), noting that starter 114 `BASE.COM` has no in-app help yet.
  4. Point to [reference.md](reference.md) (Appendix J) for the shared key conventions across all four applications and remind Workbench phone users where `Fn` and `F1`–`F10` sit on the touch keypad.
- **Figure H4** · Four aligned 20 × 4 LCD crops showing `F1` help headers and return lines in Commander, TED, LIVE Code and BASIC (0.1 target). Mark the differing page keys (`Up`/`Down` vs `Left`/`Right`) outside the grids.

## 3. A failed command

### 3.1 Tracing a missing file or command

- **Starting file** · Fresh `A:WORK>` (empty) with `SAMPLE.ASM` on unmounted `ASM` and `C:SYSTEM` fixed.
- **Reader knows** · `dir`, `cd` and `help`.
- **Question** · When Tecos refuses a command, how do I tell a typo, a missing file, the wrong volume and a fixed drive apart?
- **Action** · Run three deliberate failures on `A:WORK>`: a misspelt command (`drr`), a valid command naming a file on another volume (`type sample.asm`) and an illegal mount onto `C:` (`cd c:asm`). Then recover the second case with `cd`, `cd asm` and `type sample.asm`.
- **Evidence** · `drr` prints `DRR?` (or 0.1 target KD-551 wording), `type sample.asm` prints `NO FILE` (0.1 target plain sentence-case message), `cd c:asm` prints `C: SYSTEM is fixed`, and after `cd asm` the file displays cleanly.
- **Paragraph beats** ·
  1. Type `drr` at `A:WORK>` and read the refusal: Tecos checked built-ins, `A:WORK` and `C:SYSTEM` and found no matching command.
  2. Type `type sample.asm` on empty `A:WORK>`. `TYPE` ran from `C:SYSTEM`, so the command succeeded in loading, while its operand was missing on `A:WORK`. Run `dir` to confirm `0 files`, then `cd` (`cd ?` on starter 114) to locate `ASM`, switch with `cd asm` and retry `type sample.asm`.
  3. Type `cd c:asm` and read `C: SYSTEM is fixed`: the message names the protected drive directly so you know to switch `A:` or `B:` instead.
  4. Return to `A:WORK` with `cd work` and establish the three-step habit: read the prompt, check `dir`, check `cd`.
- **Figure H5** · Captured 20 × 4 LCD sequence of `type sample.asm`, the missing-file message, `cd asm` and the opening lines of `SAMPLE.ASM`.

### 3.2 From symptom to the right manual

- **Starting file** · None (lookup index linking symptoms observed on the machine to the library).
- **Reader knows** · Basic prompt diagnostics and `F1` help.
- **Question** · Which book or reference entry answers a problem that short on-screen help does not resolve?
- **Action** · Match each recurring symptom to one concrete next step and one book section.
- **Evidence** · Each row leads to a verifiable check in the named manual or [reference.md](reference.md).
- **Paragraph beats** ·
  1. Group symptoms by what appears on screen: unknown command or missing file ([shell.md](shell.md)), wrong panel or file too large in Commander ([commander.md](commander.md)), assembly diagnostic or missing `.COM` ([ted.md](ted.md) and [tas.md](tas.md)), unresolved name or refused save in LIVE ([live.md](live.md)), out-of-space or refused volume change ([vol.md](vol.md)) and missing `SHELL.COM` recovery prompt ([shell.md](shell.md) Ch 4).
  2. Keep the symptom index short and link to [reference.md](reference.md) (Appendix D) for the single authoritative catalogue of error messages and recovery rules.
- **Figure H6** · None (concise symptom-to-manual lookup list).

## Cross-references

- Authoritative error messages and recovery rules: [reference.md](reference.md) (Appendix D).
- Authoritative command syntax and shared application key tables: [reference.md](reference.md) (Appendix J).
- First-session walkthrough: [using-tecos.md](using-tecos.md).

## 0.1 targets to replay

- **KD-545 / C1** · `F1` help added to `BASIC` (`BASE.COM` on starter 114 has no `F1` help), `F10` exit across all four interactive applications and uniform `Esc` return.
- **KD-546 / B1** · Bare `CD` listing volumes with paging and `BASIC` / `BASC` names replacing `BASE` / `BASEC` inside `HELP.TXT`.
- **KD-547 / B3** · `HELP.COM` reading human-readable `C:HELP.TXT` with a scrolling topic menu (`Up`/`Down`, `Ctrl+Up`/`Ctrl+Down`, `Enter`, `Esc`) and direct lookup (`HELP CD`), plus updated startup screen naming Tecos version, `HELP` and `CMDR` (starter 114 `HELP.COM` is a static 21-line `TN_PAGE` listing with `HELP /S` printing `Type HELP`).
- **KD-551 / B4** · Sentence-case error messages readable at 20 columns replacing legacy uppercase `NO FILE` / `NAME?` messages where updated.
