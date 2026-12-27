# Workbench and the SD card

Working outline for Tecos 0.1. Baseline for planning is the single public Workbench at `workbench.tec-os.org` (KD-542, `tecos-workbench` checkout, starter 114). Keep a clean offline backup of any physical card image before importing, editing or flashing.

**Reader** · A Tecos user carrying files, custom builds or whole SD card images between a browser (desktop or phone), a PC and a physical TEC-1G. Assumes familiarity with basic Tecos files and volumes.

**Outcome** · Identify the active card and display in Workbench on desktop and phone, test matrix and touch modifier keys, move individual files and whole `.img` containers in and out without data loss, understand what survives power-on and safely flash a verified image to a physical microSD card.

**Existing material** · Revises [06-cards-on-the-pc.md](../content/tec-os/06-cards-on-the-pc.md) to make Workbench the primary interactive workflow while retaining `tecvol` and raw disk imaging for physical cards. Retires [appendix-i-web-page.md](../content/tec-os/appendix-i-web-page.md) as a standalone Viewer appendix and replaces it with the authoritative Workbench reference entry in [reference.md](reference.md) (Appendix I). Authoritative `tecvol` options and container fields stay in [reference.md](reference.md) (Appendices E and F). Note the earlier short outline used `workbench.tecos.org`, whereas the verified URL under KD-542 and `tecos-workbench/README.md` is `workbench.tec-os.org`.

## Chapter sequence

1. Which machine am I using?
2. What travels in an image?
3. What survives power-on and flashing?

## 1. Which machine am I using?

### 1.1 Cards, Card and Emulator pages at workbench.tec-os.org

- **Starting file** · Fresh browser session at `https://workbench.tec-os.org/` (first visit builds a Starter card automatically with a 15-second download limit).
- **Reader knows** · What a Tecos card, volume and display (`LCD`, `GLCD`, `VDP`) are.
- **Question** · Where does my card live in Workbench, which display am I typing into and how do I inspect a file without booting?
- **Action** · Open **Cards**, verify the starter card entry, open **Card** to browse volumes (`WORK`, `STORE`, `SYSTEM`, `ASM`, `BASIC`) and inspect `ASM`'s `SAMPLE.ASM`, then switch to **Emulator**, note the active display and focus chip and run `dir` on `A:WORK`.
- **Evidence** · The **Cards** library lists the starter card with its version number (keeping the last 3 versions in IndexedDB), **Card** lists the exact 11 volumes and **Emulator** shows the 20 × 4 LCD beside GLCD/VDP, front panel and serial, with the keyboard focus chip naming where keystrokes go.
- **Paragraph beats** ·
  1. Open `workbench.tec-os.org` (one public Workbench carrying every Tecos tool including LIVE per KD-542, with the old `/live/` and Preview editions retired). Explain that everything runs locally in the browser and nothing is uploaded.
  2. Walk through the three pages: **Cards** (library: New starter card, New blank card, Import image, Duplicate, Export image), **Card** (volume browser: Upload, Download, Delete, Copy as CP/M text or raw bytes) and **Emulator** (running TEC-1G that stays running when you switch pages).
  3. Open **Card** on the starter card, select `ASM` and verify `SAMPLE.ASM` is listed. Note that a card currently in the emulator cannot be deleted, and adding or deleting files on **Card** while the emulator runs only commits at a waiting prompt followed by a reset.
  4. Open **Emulator**, click the LCD or VDP to give the matrix keyboard focus, confirm the focus chip and type `dir` at `A:WORK>`. Repeat opening the same card on a phone viewport so the reader sees how the display and touch keypad rearrange.
- **Figure W1** · Annotated layout of Workbench's **Emulator** page on desktop and phone viewports, labelling the focus chip, 20 × 4 LCD, VDP/GLCD column, guest-cache indicator and browser-storage indicator outside the screen grids.

### 1.2 Keys, modifiers and the phone touch keypad

- **Starting file** · Starter card running in Workbench **Emulator** with `SAMPLE.ASM` copied to `A:WORK` (or `TIMES.BAS` opened in `BASIC` / `BASE`).
- **Reader knows** · How to focus the machine in Workbench and launch an editor or Commander.
- **Question** · How do desktop keys, Mac shortcuts and the phone touch keypad reach Tecos's matrix keyboard, including modified arrows and `F1`–`F10`?
- **Action** · On desktop, test a held arrow, `Option`/`Alt` plus letter (Mac Ctrl substitute), `Page Up`/`Down`/`Home`/`End`, `Ctrl+Shift+S` in `BASIC` (`BASE`) and `Ctrl+F5` in Commander. On a phone viewport, tap the display, test sticky `Ctrl` and `Shift` modifiers plus `F5`, `F9`, `F10` and **Commander keys**, and cancel a modifier by tapping it again.
- **Evidence** · Matrix keyboard receives one key-down per press (no auto-repeat on the board), `Ctrl+Shift+S` delivers `ESC [ 1 1 5 ; 6 u` (opening Save As in `BASE`), `Ctrl+Shift+arrow` delivers `ESC [ 1 ; 6 X`, and phone keypad sticky modifiers visibly highlight, apply to the next key and clear on release or second tap.
- **Paragraph beats** ·
  1. Explain the single-keyboard rule: whichever display you click (LCD, GLCD or VDP), keys go to the TEC-1G matrix keyboard, while the serial terminal keeps its own input.
  2. Map desktop navigation and Mac workarounds: `Page Up`/`Down`/`Home`/`End` arrive as `Fn` + arrow, `Option` (`Alt`) + letter sends `Ctrl` + letter so macOS shortcuts do not steal `^C` or `^S`.
  3. Test modified function keys and three-key chords on desktop and phone: `Ctrl+Shift+S` in `BASIC` (`BASE`), `Ctrl+F5` and `Shift+F5` via the phone keypad or **Commander keys** (**Command** sends `Ctrl+Enter`, **Mark** sends `Space`).
  4. Record any missing phone control or browser-stolen chord explicitly before drafting, marking browser emulation separately from physical matrix rollover.
- **Figure W2** · Paired desktop focus chip and phone touch keypad showing highlighted sticky `Ctrl` before `F5`, alongside the resulting Commander destination prompt on the 20 × 4 LCD.

## 2. What travels in an image?

### 2.1 Files in and out on the Card page

- **Starting file** · Duplicate of the starter card named `Practice` in Workbench **Cards**.
- **Reader knows** · The three Workbench pages and Tecos 8.3 filenames.
- **Question** · How do I move a single text or binary file between my PC and a volume without breaking CP/M line endings or padding?
- **Action** · Duplicate the starter card on **Cards**, open **Card** on `WORK`, upload a small unique text file `NOTE.TXT` with **Copy as** set to text (`auto`), boot in **Emulator** to read `type note.txt`, edit it in `TED`, wait for browser save, then download `NOTE.TXT` from **Card** and compare bytes in text versus raw mode.
- **Evidence** · Text upload converts LF to CR LF and appends `1Ah`, `type note.txt` displays cleanly on Tecos, text download strips `1Ah` and restores LF, while raw download returns whole 128-byte records.
- **Paragraph beats** ·
  1. Always work on a duplicate card before experimenting (`Duplicate` on **Cards**). Note that **New blank card** in current `tecos-workbench` (`app/src/tecos/card.ts`) still creates a legacy two-drive `A:SYSTEM` / `B:WORK` card rather than the 0.1 three-drive layout (tracked as a 0.1 target / contradiction below).
  2. On **Card**, select `WORK`, upload `NOTE.TXT` with **Copy as** set to text and observe the uppercase 8.3 conversion. Boot **Emulator** and read `type note.txt` to prove it reached Tecos intact.
  3. Edit `NOTE.TXT` inside `TED`, save with `Ctrl+S`, quit to the prompt so Tecos flushes its block cache, wait for **Browser storage** to report saved and download `NOTE.TXT` back to the PC.
  4. Compare downloading the same file as text (clean LF text ending before `1Ah`) versus raw bytes (full 128-byte CP/M records) so the reader knows which mode to choose for `.ASM`/`.BAS` versus `.COM`/`.SVC`.
- **Figure W3** · Before/after byte strip of `NOTE.TXT`: host LF text -> card 128-byte record with CR LF and `1Ah` -> downloaded text vs raw bytes.

### 2.2 Importing, exporting and trailing card space

- **Starting file** · `Practice` card containing edited `NOTE.TXT`.
- **Reader knows** · How to upload and download individual files.
- **Question** · How do I take a whole `.img` file out of browser storage, verify it offline and bring a physical card dump back into Workbench?
- **Action** · Export `Practice` (`Export image` -> `Practice.img`), verify it with `tecvol verify Practice.img` (or re-import it in a fresh browser profile/session), open `NOTE.TXT` there and trace how Workbench trims trailing bytes past `containerBlocks * 512`.
- **Evidence** · The exported `.img` passes `tecvol verify`, re-imports with `NOTE.TXT` intact and matches the container block length in header bytes 16–19 even if a raw physical card read had gigabytes of trailing space.
- **Paragraph beats** ·
  1. Explain the two separate save indicators on **Emulator**: **Guest cache** (pending dirty blocks inside Tecos's RAM cache at validated firmware boundaries, where zero does not prove an app closed its file) and **Browser storage** (IndexedDB write attempted every two seconds, which can still be cleared by the browser).
  2. Export `Practice.img` to disk as the real offline backup. Re-import `Practice.img` into a fresh session (or second card slot) and verify `NOTE.TXT` opens with the exact edited line.
  3. Trace the path from a physical SD card image through import to export: `cardFromFile` reads the container header (`containerBlocks * 512` bytes) and drops trailing empty space past the container. Note the 0.1 target for large physical card dumps: current `importFiles` (`app/src/cards/store.ts`) still calls `file.arrayBuffer()` on the whole file before slicing rather than doing a header-first bounded read.
  4. Note the optional serial transfer roadmap (`XFER.COM` for single files over XMODEM-CRC, work item D2, and desktop ZIP unpack/pack, D3/D4) as separate from whole-image Workbench transfer.
- **Figure W4** · Pipeline diagram from physical SD card (with trailing space) -> imported container (`containerBlocks * 512`) -> browser IndexedDB (3 versions) -> exported `.img` -> verified reopen.

## 3. What survives power-on and flashing?

### 3.1 Documents, customised programs and STARTUP.CMD

- **Starting file** · `Practice` card holding `NOTE.TXT` on `A:WORK` and a locally built custom `TED.COM` or `CMDR.COM` installed on `C:SYSTEM` (plus a deleted optional file).
- **Reader knows** · Exporting and re-importing a card image and `STARTUP.CMD` ([shell.md](shell.md)).
- **Question** · When Workbench powers on a saved or imported card, does it keep my custom programs or overwrite them with the starter?
- **Action** · Power-cycle the card in **Emulator**, change the Workbench display selector (for example VDP 40 to LCD and back), check `NOTE.TXT`, the customised `TED.COM` and `C:STARTUP.CMD`, then test again with `C:STARTUP.CMD` marked read-only.
- **Evidence** · Under KD-559, `emulator.mjs` passes no starter image to `prepareCard`, so custom binaries on `C:SYSTEM` and removed files stay untouched. Only the display line in `C:STARTUP.CMD` updates to match the chosen Workbench display (and stays untouched with a notice if `STARTUP.CMD` is read-only).
- **Paragraph beats** ·
  1. Separate three things on a personal card: user documents on `A:WORK`/`B:STORE`, installed programs on `C:SYSTEM` and the display line in `C:STARTUP.CMD`.
  2. Test a document (`NOTE.TXT`) and a locally rebuilt `TED.COM` across Power cycle and a browser reload. Verify both survive untouched (confirming KD-559 personal-card ownership, in contrast to the older automatic starter refresh that `host/card.mjs` still contains if a caller passes `starter`).
  3. Switch the Workbench display selector and inspect `type c:startup.cmd` to show that Workbench adjusts only the display line while preserving your shell choice, and leaves a read-only `STARTUP.CMD` alone with an explicit notice.
  4. Explain how to get a new release without clobbering a personal card: create a **New starter card** alongside your saved card and copy what you want.
- **Figure W5** · Three-column survival check table (`Document on WORK`, `Custom binary on SYSTEM`, `STARTUP.CMD display line`) paired with captured post-reboot evidence.

### 3.2 Writing and reading back a physical SD card

- **Starting file** · Exported, verified `Practice.img` on the PC and a disposable microSD card.
- **Reader knows** · How to export a card image and verify it in Workbench.
- **Question** · How do I write an exported image onto a real microSD card and verify it before trusting it on the TEC-1G?
- **Action** · Verify `Practice.img` with `tecvol verify` and check the expected file list with `tecvol dir`, write raw from block 0 (`tecvol install` or balenaEtcher / Raspberry Pi Imager, cancelling any OS format prompt), boot on the TEC-1G (or read back raw bytes to verify) and check `NOTE.TXT` and custom tools.
- **Evidence** · `tecvol verify` passes before flashing, the OS does not format the card, and booting the TEC-1G (hardware evidence) reads `A:WORK`'s `NOTE.TXT` and custom binaries cleanly.
- **Paragraph beats** ·
  1. Run `tecvol verify Practice.img` and `tecvol dir Practice.img WORK` on the PC before touching physical media. Confirm the destination device carefully because raw imaging erases the entire card.
  2. Write `Practice.img` raw starting at card block 0 with `tecvol install` or an image writer, and cancel any Windows or macOS prompt offering to format the card (Tecos uses a raw container, not FAT).
  3. Boot the physical TEC-1G (Matrix switch and 64 KiB RAM per [reference.md](reference.md) Appendix G), read `NOTE.TXT` and run a quick check, marking physical-board proof separately from browser emulation.
  4. Show the reverse path for backup: image the physical card back to a `.img` file, verify with `tecvol verify` and import into Workbench. Link to [reference.md](reference.md) (Appendices E, F and I) for complete tool and container tables.
- **Figure W6** · Checklist schematic separating host `tecvol verify`, raw card write (block 0) and physical TEC-1G cold-boot read-back, with hardware and emulator evidence explicitly tagged.

## Cross-references

- Authoritative Workbench controls, storage and persistence entry: [reference.md](reference.md) (Appendix I).
- Authoritative `tecvol` CLI reference: [reference.md](reference.md) (Appendix F).
- Authoritative container format v1.1: [reference.md](reference.md) (Appendix E).
- Physical hardware preparation: [reference.md](reference.md) (Appendix G).

## 0.1 targets to replay

- **KD-559 / G1** · End-to-end verification that powering on, exporting and re-importing a personal card preserves custom builds and deleted files on the release candidate (note `tecos-workbench/app/src/emulator/emulator.mjs` already omits the `starter` argument to `prepareCard`, while `host/card.mjs` retains `refresh` and `release-readiness.md` still lists power-on verification open).
- **KD-543 / KD-544 (Workbench `blankCard`)** · Update `tecos-workbench/app/src/tecos/card.ts` `blankCard()` from legacy two-drive `A:SYSTEM` / `B:WORK` (2 MiB each) to the 0.1 three-drive layout (`A:WORK`, `B:STORE`, 8 MiB `C:SYSTEM`).
- **Large-image import (release-readiness)** · Update `tecos-workbench/app/src/cards/store.ts` `importFiles` to perform a header-first bounded read rather than `file.arrayBuffer()` on a full multi-gigabyte physical card dump before slicing to `containerBlocks * 512`.
- **KD-545 / KD-564 / C1 / C4** · Verify phone touch keypad access to every advertised shortcut (`F1`–`F10`, `Ctrl+Shift+S`, `Ctrl+F5`, `Shift+F5`, `Ctrl+F5` LIVE restart) on real phone viewports and hardware.
- **D2 / D3 / D4 (optional transfer roadmap)** · `XFER.COM` single-file XMODEM-CRC serial transfer and desktop ZIP unpack/pack if shipped in 0.1 (document separately once landed, as none of these holds 0.1).
