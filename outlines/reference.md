# Tecos technical reference

Working outline for Tecos 0.1. Baseline for planning is starter 114 (Tecos ABI 6.12, `src/abi.inc`, `format/format.json`, `docs/*.md`, `programs/*.asm`, `apps/*/src/` and `tecos-workbench`). Every interface in the Tecos library has **one authoritative table** here, linked back to the first worked example in the tutorial books and verified directly against the candidate build before publication.

**Reader** · A programmer or operator who already knows what they want to do and needs an exact contract: command syntax, register inputs and clobbers, memory addresses, error recovery, container offsets or hardware ports.

**Outcome** · Look up any Tecos 0.1 interface in one authoritative entry, verify preconditions, side effects and failure states, trace a file from container header to 128-byte disk record and distinguish hardware-verified facts from emulator measurements.

**Existing material** · Maps Appendices A through J in `content/tec-os/` to single authoritative entries below, revising each to Tecos 0.1 and retiring the standalone Viewer appendix ([appendix-i-web-page.md](../content/tec-os/appendix-i-web-page.md)) in favour of the Workbench entry. The full library disposition ledger at the end of this outline accounts for every existing chapter and appendix in `content/`.

## Chapter sequence

1. Who owns this operation? (Commands, BDOS, BIOS/ROM services and error recovery)
2. Where can I put data? (Memory map, TEC-1G hardware and `.SVC` format)
3. How do I read an image? (Container v1.1, `tecvol` and Workbench)

## 1. Who owns this operation?

### 1.1 Shell syntax, commands, VOL and application keys (supplies Appendix J)

- **Authoritative table** · Single command, chain, script, `VOL` and shared key-convention reference, revising [appendix-j-command-reference.md](../content/tec-os/appendix-j-command-reference.md).
- **Starting file** · `programs/shell.asm`, `programs/shellcmd.asm`, `src/cpm/ccpts.asm`, `src/cpm/ccpdir.asm`, `apps/cmdr/src/help.asm`, `apps/ted/src/data.asm`, `apps/basec/docs/guide.md`, `apps/live/src/help.asm` and `apps/tas/docs/language.md` + `apps/tas/src/tbg.asm`.
- **Reader knows** · Basic command usage from [using-tecos.md](using-tecos.md) or [shell.md](shell.md).
- **Question** · What is the exact syntax, lookup order, separator rule or key binding for every Tecos command and supplied application?
- **Action** · Index every interface by task and by command/application: shell built-ins (`DIR`, `DIR /W`, `TYPE`, `COPY`, `MOVE`, `DEL`, `CLS`, `SERVICES`, `CD`, `CON`, `UNLOAD`, `ECHO`, `PAUSE`, `EXIT`), chain rules (`!`, ` &`, `.CMD` scripts, `STARTUP.CMD`), `VOL`, `HELP`, `TAS` (`NAME [OUT.TYP] [/C]`, directives, operators, limits), `BASC`/`BASIC` and the unified key table across Commander, TED, BASIC and LIVE (noting `TC.EXT` associations and `C:CLIP.TXT`).
- **Evidence** · Every row cites its first worked example in the library (`shell.md`, `commander.md`, `ted.md`, `tas.md`, `basic.md`, `basc.md`, `live.md`, `vol.md`, `help.md`) and is replayed against the 0.1 candidate binary.
- **Paragraph beats** ·
  1. Open with an ownership map showing what lives in ROM (minimal recovery, boot, file/hardware services) versus `C:SHELL.COM` versus transient applications (`CMDR`, `TED`, `TAS`, `BASIC`, `BASC`, `LIVE`, `LIVEX`, `HELP`, `VOL`).
  2. Supply the command syntax, 8.3 name/wildcard rules, search order (built-in -> current drive -> `C:SYSTEM` across `.COM`, `.SVC`, `.MN3`, `.CMD` current/named only) and `!`/`&` separator rules.
  3. Supply the TAS directive/operator/limit summary (including `/C`), `VOL` subcommand syntax (0.1 target KD-562) and the unified application key and confirmation table (KD-545) with explicit application-specific differences (such as Commander `F2`–`F9` and LIVE `Ctrl+F5`).
  4. Mark starter 114 divergences (such as retired `REN`/`ERA`, `CD ?`, `BASE`/`BASEC`) outside the main 0.1 tables until candidate verification closes them.
- **Figure R1** · Command-ownership and lookup-order flow diagram (prompt -> `SHELL.COM` -> ROM loader -> `A:`/`B:` -> `C:SYSTEM`) annotated with exact extension priority.

### 1.2 BDOS functions and sequential-read model entry (supplies Appendix A)

- **Authoritative table** · Single CP/M 2.2 + Tecos BDOS function table (functions 0–40, 44–48, 99 and 108), revising [appendix-a-bdos-functions.md](../content/tec-os/appendix-a-bdos-functions.md).
- **Starting file** · `src/cpm/bdos.asm`, `src/cpm/bdosfn.asm`, `src/cpm/bdosfile.asm`, `src/cpm/bdosrec.asm`, `src/cpm/bdoscon.asm`, `src/cpm/bdoslog.asm` and the tested caller `SHOW.ASM` ([system-programming.md](system-programming.md) Ch 2).
- **Reader knows** · How to invoke `call 0005h` with function number in `C`.
- **Question** · What are the exact register inputs, clobbers, return values, buffer rules and end conditions of each supported BDOS function?
- **Action** · Present the complete BDOS table by function number and by task, anchored by one fully worked model entry for BDOS 20 (Sequential Read) verified against `SHOW.ASM`.
- **Evidence** · Every function's inputs, return codes, DMA/FCB mutations and ABI 6.11/6.12 behaviours (preserved key typed during output, no `^S` pause or `^P` echo, BDOS 10 history on first prompt load, BDOS 47 chaining, BDOS 108 return code) match the ROM source and tests.
- **Paragraph beats** ·
  1. State the global BDOS contract (`C` = function, `DE`/`E` = argument, `A`/`HL` = result, no register preservation guarantee, including `IX` and `IY`, BDOS uses its own 64-byte stack, non-reentrant).
  2. Give the full model entry for **BDOS 20 (Sequential Read)**: inputs (`C = 20`, `DE` -> opened 36-byte FCB with `CR` set), outputs (`A = 0` record copied to current DMA, `A = 1` no record read, transfer errors follow function 45), clobbers, DMA ownership (caller owns the 128-byte buffer set by BDOS 26), FCB mutation (`CR` incremented, `CR = 128` after record 127, next call changes extent), end conditions (nonzero `A` vs `1Ah` text sentinel) and link to `SHOW.ASM` in [system-programming.md](system-programming.md) Ch 2.2.
  3. Supply the complete function-by-function table covering console, disk/file, drive/allocation, chain (47) and return-code (108) calls, noting any unsupported CP/M calls explicitly.
  4. Link each group back to its first worked example in [system-programming.md](system-programming.md) Chapters 1, 2 and 5.
- **Figure R2** · Model-entry FCB and DMA state diagram for BDOS 20 showing `EX`, `RC`, `CR` and the 128-byte DMA transfer before and after reading record 127 -> extent rollover.

### 1.3 BIOS jump table, ROM table and numbered services (supplies Appendix B)

- **Authoritative table** · Single BIOS jump table, ROM ABI 6.12 table (`C003h`), `TEC_SVC` (`BF40h`) selectors 0–31 and driver records (`VDP` v4, `GLCD` v1), revising [appendix-b-rom-services.md](../content/tec-os/appendix-b-rom-services.md).
- **Starting file** · `src/abi.inc`, `src/bios.asm`, `src/services.asm`, `docs/rom-services.md` and `docs/services.md`.
- **Reader knows** · How to check `ABITAB` (`"TNA"`) and call `TEC_SVC` ([system-programming.md](system-programming.md) Ch 4).
- **Question** · Which ROM services, BIOS entries and driver-table offsets exist in ABI 6.12, what stack depth do they need and which selectors are retired?
- **Action** · Tabulate the 17 RAM BIOS jumps at `BF00h`, the `C003h` header (verifying `ABIMIN = 12` from `src/abi.inc`, correcting `docs/rom-services.md`'s stale table value `10`), active `TEC_SVC` selectors (0, 2, 3, 6, 9, 11, 12, 13, 17–25, 27, 29, 30, 31), retired selectors returning `TN_EBAD` (1, 4, 5, 7, 8, 10, 14, 15, 16, 26, 28) and `VDP` v4 / `GLCD` v1 record offsets.
- **Evidence** · Exact numbers, stack bounds, register preservation rules (`IX`/`IY`/alternates except `TN_MOUNT`, `TN_DESC` and `TN_RES` load/unload) and error codes (`TN_EBAD = 1`, `TN_ENODV = 2`) match `src/abi.inc` and `test/hwsvc.test.mjs`.
- **Paragraph beats** ·
  1. Tabulate the 17 RAM BIOS entries at `BF00h` (`WBOOT` at `BF03h`), caller-stack usage and interrupt discipline.
  2. Tabulate the ROM header at `C003h–C00Ah` (`ABITAB`, `ABIMAJ = 6`, `ABIMIN = 12`, retired `C008h`) and the `TEC_SVC` (`BF40h`) dispatcher contract and foreground hook rules.
  3. Tabulate every selector `0` through `31` with exact inputs, results, flags, caller-stack upper bound, housekeeping participation and minimum ABI minor version, keeping retired selectors clearly flagged in one table.
  4. Tabulate `VDP` v4 (`VDPREG`, `VDPFIL`, `VDPWR`, `VDPRD`, `VDPWID`, state offsets `VDPVRB`/`VDPTPD`/`VDPTPS`, reserved VRAM `3000h–37FFh`) and `GLCD` v1 records, plus card include libraries (`DIGTONE.INC`, `RTC.INC`, `FILEREC.INC`). Link to [system-programming.md](system-programming.md) Ch 4 and [internals.md](internals.md) Ch 4.
- **Figure R3** · Dispatch diagram from caller -> `TEC_SVC` (`BF40h`) -> ROM dispatcher -> hardware/volume/registry handler or `TN_FIND` driver table, showing stack ownership.

### 1.4 Error messages and recovery actions (supplies Appendix D)

- **Authoritative table** · Single diagnostic, error-code and recovery catalogue across boot, ROM/BDOS, shell, `VOL`, Commander, TED, TAS, BASIC/BASC and LIVE, revising [appendix-d-error-messages.md](../content/tec-os/appendix-d-error-messages.md).
- **Starting file** · `src/cpm/ccpdir.asm`, `programs/shellcmd.asm`, `apps/cmdr/src/messages.asm`, `apps/cmdr/README.md`, `apps/ted/src/data.asm`, `apps/tas/src/msg.asm`, `apps/basec/docs/guide.md` and `apps/live/src/help.asm`.
- **Reader knows** · How to read a prompt or status-row message.
- **Question** · What does a specific error message mean, what state is still safe on disk and what exact action recovers cleanly?
- **Action** · Group every exact error string and code by producer (`No volume mounted, error XX`, `Disk reset failed`, `C: SYSTEM is fixed`, shell/VOL refusals, Commander `Left`/`Kept`/`Split name`/`Old`/`New`, TED `EDIT error 03–06` and `Save failed`, TAS messages 1–35, BASIC/BASC stage errors, LIVE `Lose all edits?` / `Keep RAM data?` / `Code or refs changed`), giving cause, disk state and recovery step.
- **Evidence** · Every quoted message matches the verified source strings (or is explicitly tagged as 0.1 target KD-551 pending implementation).
- **Paragraph beats** ·
  1. Give boot and card-mount diagnostics (`Tecos needs 64K RAM`, `No volume mounted, error 20h–2Ah`, `Disk reset failed` / `Enter retries`, missing `SHELL.COM` / `CMDR.COM` recovery per KD-555).
  2. Give shell and `VOL` error messages (updated for KD-551 sentence-case 20-column wording once B4/D1 land, keeping `C: SYSTEM is fixed` verified from `src/cpm/ccpdir.asm`).
  3. Give Commander, TED, TAS, BASIC/BASC and LIVE error catalogues with explicit "which copy is intact" recovery rules (never delete leftovers before inspecting a complete copy).
  4. Link every subsection back to its worked fault-recovery lesson in [help.md](help.md), [shell.md](shell.md), [commander.md](commander.md), [ted.md](ted.md), [tas.md](tas.md), [basic.md](basic.md), [basc.md](basc.md), [live.md](live.md) and [vol.md](vol.md).
- **Figure R4** · None (structured lookup tables keyed by exact visible message).

## 2. Where can I put data?

### 2.1 Memory map, stacks and state lifetimes (supplies Appendix C)

- **Authoritative table** · Single CPU address space, ROM layout, classic resident RAM, EXPAND 1 cache, stack bounds and boot-survival table, revising [appendix-c-memory-map.md](../content/tec-os/appendix-c-memory-map.md).
- **Starting file** · `docs/memory-map.md`, `src/layout.asm`, `src/ram.asm`, `src/abi.inc` and `docs/services.md`.
- **Reader knows** · Basic hex addressing and TPA ceiling `(0006h)` ([system-programming.md](system-programming.md) Ch 3).
- **Question** · What occupies every address from `0000h` to `FFFFh` at reset, at the prompt, during a `.COM` and with a resident service loaded, and what survives warm boot versus reset?
- **Action** · Tabulate inclusive boundaries for boot overlay (`0000h–07FFh`), page zero (`0000h–00FFh`), bare starter 114 TPA (`0100h–B8D5h`, 47,062 bytes), BDOS jump and allocation vectors (`B8D6h–BA58h`, 384 bytes for two 64-byte slots plus one 256-byte slot on starter 114, rising by 384 bytes under KD-561 / A2), resident workspace (`BA59h–BFFFh`), ROM (`C000h–FFFFh`, 16,383 of 16,384 bytes on starter 114), EXPAND 1 (`8000h–BBFFh` 30 × 512-byte cache lines, `BC00h–BC9Dh` tags/dirty bytes, `BD00h–BFFFh` free) and all four OS stacks (BIOS 48, CCP 56, BDOS 64, housekeeping worker 56).
- **Evidence** · Addresses, byte counts and stack censuses come directly from `docs/memory-map.md` and `docs/services.md` (re-measured on the 0.1 candidate once A1 and A2 land).
- **Paragraph beats** ·
  1. Present the full inclusive address-space table (`0000h–FFFFh`) for cold reset, bare prompt, `.COM` execution and resident service (`VDP.SVC` `B500h`, `GLCD.SVC` `B400h`, floor `7A00h`).
  2. Present the page-zero and restart-vector ownership table (`RST 1`–`5` program, `RST 6` debugger, `RST 7` service interrupt, `LATCHV` `0040h`, `PZLDRV` `0050h`, `COMVEC` `BF62h`, `KBLAST` `BFEF`).
  3. Present the EXPAND 1 cache layout and the four OS stacks with reserved, base, census and service-limit figures.
  4. Present the state-lifetime table separating what survives warm boot, reset and power cycle. Link to [system-programming.md](system-programming.md) Ch 3 and [internals.md](internals.md) Ch 2.
- **Figure R5** · Four vertical memory maps drawn to the same scale: reset (boot overlay active), prompt (no resident), `.COM` with `VDP.SVC` (`B500h`) and EXPAND 1 bank view, with every inclusive boundary labelled.

### 2.2 TEC-1G hardware, displays, keyboard and serial (supplies Appendix G)

- **Authoritative table** · Single TEC-1G hardware configuration, I/O port, display geometry, VT escape subset, matrix key encoding and serial timing table, keeping and revising [appendix-g-tec-1g.md](../content/tec-os/appendix-g-tec-1g.md).
- **Starting file** · `docs/console.md`, `docs/firstboot.md`, `docs/diagnostics.md`, `src/keyboard.asm`, `src/abi.inc` and `stages/release-readiness.md` (KD-565 checklist).
- **Reader knows** · How to switch consoles (`CON`) and call `TN_INFO` / `TN_KEYS`.
- **Question** · What ports, switch settings, display geometries, terminal escape sequences and matrix key bytes apply on the TEC-1G, and which are verified on physical hardware versus emulation?
- **Action** · Tabulate required board setup (64 KiB RAM with U9 fitted, 4 MHz FAST, keypad NMI jumper off, Matrix switch on/off), I/O ports (`01h` bit 6 serial TX rule, `03h` switches, `04h`/`84h` LCD, `BEh`/`BFh` VDP, `FEh` matrix, `FFh` system latch), display dimensions (`20 × 4` LCD, `21 × 8` GLCD, `32/40/80 × 24` VDP, `80 × 24` serial), VT escape subset, matrix key sequences (including starter 114 `Ctrl+Shift+S` = `ESC [ 1 1 5 ; 6 u` and `Ctrl+Shift+arrow` = `ESC [ 1 ; 6 X`), 4800 8N2 serial bit timing (833.3 T-states at 4 MHz) and the KD-565 hardware vs emulator status column.
- **Evidence** · Every port, sequence and timing figure matches `docs/console.md` and `docs/memory-map.md`, with physical LCD/GLCD/matrix/SD results kept strictly separate from emulated VDP and browser evidence (KD-565).
- **Paragraph beats** ·
  1. Give hardware prerequisites, switch/jumper settings and the I/O port table with shared-port warnings (port `01h` bit 6 high, `FFh` shadowed in `LATCHV`).
  2. Give the display geometry and IOBYTE `CON:` table (`TTY:`, `CRT:`, `BAT:`, `UC1:`) together with the supported VT escape sequence subset and CGRAM ownership rule (`00h–07h` belongs to programs).
  3. Give the matrix keyboard layout and complete escape-sequence table (plain arrows, `Fn` + arrows, `Shift` + arrows, `Ctrl` + arrows, `Ctrl+Shift` + arrows, `Ctrl+Shift+S`, `Shift+Tab`, `Fn+1..0`, no key repeat).
  4. Give serial 4800 8N2 settings and a clean hardware-versus-emulator evidence status table tied to KD-565 (work items G2/G3). Link to [shell.md](shell.md) Ch 4 and [system-programming.md](system-programming.md) Ch 4.
- **Figure R6** · TEC-1G port and console-routing schematic showing matrix keyboard, LCD, GLCD, VDP, serial and SD card paths with hardware-verified vs emulated badges.

### 2.3 Service file format and resident ABI (supplies Appendix H)

- **Authoritative table** · Single `.SVC` format 4 binary layout, execution record v1, registry record and loader contract, keeping and revising [appendix-h-service-file-format.md](../content/tec-os/appendix-h-service-file-format.md).
- **Starting file** · `docs/services.md`, `src/loader.asm` and `src/abi.inc`.
- **Reader knows** · How to build and load a `.SVC` file ([system-programming.md](system-programming.md) Ch 6).
- **Question** · What is the exact byte layout of a `.SVC` header, dependency list, execution record, registry record and relocation stream?
- **Action** · Tabulate the 25-byte format-4 header (in-file vs in-memory overlay), 9-byte dependency entries, 16-byte execution record v1 (`"EX"`, version 1, ready/enter-on-install/`EXRMV` bits, entry offset, 8-byte installed name), 13-byte registry record, gap-encoded relocation stream, loader error codes (`SVCRC` 0/1/2/4) and `INIT`/`REMOVE` register and stack rules.
- **Evidence** · Every offset, bit mask and loader check matches `docs/services.md` and `src/loader.asm`.
- **Paragraph beats** ·
  1. Tabulate the 25-byte `.SVC` header (both on disk and after the loader overwrites resident links in memory) and the 9-byte dependency record.
  2. Tabulate the 16-byte execution record v1 (`"EX"` at offset 25) and entry contract (`A = FFh` from startup else `0`, `HL` entry, `PZLDRV` at `0050h`, `EXRMV` warm-boot self-removal).
  3. Tabulate the 13-byte registry record, 256-record limit, 8-bit removal generation and gap-encoded relocation list.
  4. Tabulate loader return codes (`SVCRC`), rollback rules and stack-declaration bounds. Link to [system-programming.md](system-programming.md) Ch 6 and [internals.md](internals.md) Ch 2.
- **Figure R7** · Byte-offset layout of a `.SVC` file on disk aligned beside its relocated image in resident memory below `(0006h)`.

## 3. How do I read an image?

### 3.1 Container format v1.1 and volume geometries (supplies Appendix E)

- **Authoritative table** · Single container v1.1 header, volume descriptor, overflow table (blocks 1–7), checksum rules, mount check codes (`20h`–`2Ah`) and volume geometry table, revising [appendix-e-container-format.md](../content/tec-os/appendix-e-container-format.md).
- **Starting file** · `format/format.json`, `docs/container-format.md`, `src/vol.asm` and starter 114 `dist/starter.img`.
- **Reader knows** · Volumes, 512-byte blocks and 128-byte CP/M records ([vol.md](vol.md) or [internals.md](internals.md) Ch 5–6).
- **Question** · Given a raw `.img` file, how do I locate the exact byte offset of a file's first record from block 0?
- **Action** · Tabulate header bytes `0–31`, descriptor bytes `0–31` (up to 15 in block 0, 16–127 in blocks 1–7), 16-bit header and table checksums, ROM mount check codes `20h–2Ah` and geometry parameters (`G2M` id 3 = 2 MiB with DSM 511 and 64-byte ALV, `SYS8M` id 4 = 8 MiB with DSM 2047 and 256-byte ALV, and KD-561 general 2 MiB and 8 MiB on A and B), then work one verified trace per geometry from block 0 -> descriptor -> directory entry -> allocation block -> 512-byte sector -> 128-byte record.
- **Evidence** · Every offset, little-endian width, checksum coverage and `cpmtools` `diskdef` matches `format/format.json` and `docs/container-format.md`, and the worked byte trace matches a real starter 114 / 0.1 candidate image.
- **Paragraph beats** ·
  1. Tabulate the block-0 header (`"TECOSVOL"`, version 1.1, count `1–127`, container blocks, 16-bit header checksum, drives `1–3`, 16-bit table checksum) and overflow table in blocks 1–7.
  2. Tabulate the 32-byte volume descriptor (little-endian id, 8-block-aligned start, length, geometry id, read-only flag, mount drive `0–2`/`FFh`, 11-byte ASCII label) and ROM mount check codes `20h–2Ah`.
  3. Tabulate the two active geometries (`2 MiB` and `8 MiB`, 128-byte records, 4 KiB blocks, 512 directory entries, `EXM = 1`, noting ids 1 and 2 are retired and KD-561 separates geometry from fixed `C:`).
  4. Walk one complete numerical trace per geometry from container block 0 -> volume start block -> directory entry -> allocation block number -> 512-byte card sector and 128-byte quarter-record, verified against a real file on the starter card. Link to [vol.md](vol.md) and [internals.md](internals.md) Ch 5–6.
- **Figure R8** · Magnified address-translation chain from block 0 header -> volume descriptor -> CP/M directory entry -> 4 KiB block -> 512-byte sector -> 128-byte record, with concrete verified numbers for both 2 MiB and 8 MiB geometries.

### 3.2 Host image tool tecvol (supplies Appendix F)

- **Authoritative table** · Single `tecvol` command, option, flag and exit-behaviour reference, keeping and revising [appendix-f-tecvol.md](../content/tec-os/appendix-f-tecvol.md).
- **Starting file** · `tools/tecvol.mjs` (or host CLI sources in `tecos/tools/`), `docs/container-format.md` and `dist/starter.recipe.json`.
- **Reader knows** · Container images and basic PC shell usage ([workbench.md](workbench.md)).
- **Question** · What exact `tecvol` commands create, inspect, verify, edit and flash a Tecos container image on a PC?
- **Action** · Tabulate `create`, `info`, `verify`, `dir`, `put`, `get`, `era`, `recipe` and `install`, including text vs binary conversion flags, read-only volume/file flags (`:wb` refused as obsolete), recipe schema `tecos-file-recipe-v1` and raw flashing rules.
- **Evidence** · Every subcommand, option and refusal matches the shipped `tecvol` implementation and verifies `starter.img`.
- **Paragraph beats** ·
  1. State common rules (volume selection by label or drive letter, user area defaults, CP/M 8.3 name validation, text CRLF/`1Ah` handling).
  2. Tabulate container creation and validation commands (`create`, `info`, `verify`, `recipe`) updated for the three-drive layout and KD-561 geometries.
  3. Tabulate file and media commands (`dir`, `put`, `get`, `era`, `install`), highlighting safety checks before raw block-0 flashing.
  4. Link to [workbench.md](workbench.md) Ch 2–3 for the worked PC/card workflow.
- **Figure R9** · None (concise command-and-option reference table).

### 3.3 Workbench controls, storage and persistence (replaces Appendix I)

- **Authoritative table** · Single Workbench URL, page, keyboard-mapping, storage, persistence and import/export reference, replacing retired [appendix-i-web-page.md](../content/tec-os/appendix-i-web-page.md).
- **Starting file** · `tecos-workbench/README.md`, `tecos-workbench/app/src/emulator/emulator.mjs`, `tecos-workbench/app/src/cards/store.ts` and `tecos-workbench/app/src/tecos/card.ts`.
- **Reader knows** · How to open and run a card in Workbench ([workbench.md](workbench.md)).
- **Question** · What exact controls, key translations, storage guarantees and card-preparation rules govern `workbench.tec-os.org`?
- **Action** · Tabulate the single public address (`workbench.tec-os.org`, KD-542), the three pages (**Cards**, **Card**, **Emulator**), desktop/Mac/phone keyboard and **Commander keys** translations, IndexedDB 3-version history, **Guest cache** vs **Browser storage** indicators, personal-card power-on preservation (KD-559) and `.img` import/export trimming rules.
- **Evidence** · Matches `tecos-workbench` source and README, explicitly tagging `blankCard()` three-drive update and bounded large-image import as 0.1 targets.
- **Paragraph beats** ·
  1. Record the canonical Workbench address (`workbench.tec-os.org`) and note retirement of the old standalone Viewer appendix (`appendix-i-web-page.md`) and `/live/` / Preview editions (KD-542).
  2. Tabulate desktop, Mac (`Option` -> `Ctrl`) and phone touch keypad / **Commander keys** mappings to matrix key events.
  3. Tabulate IndexedDB storage (last 3 versions, 2-second retry cadence, **Guest cache** vs **Browser storage** meanings) and the exact power-on `STARTUP.CMD` display-line behaviour (preserving custom programs and respecting read-only `STARTUP.CMD` per KD-559).
  4. Link to [workbench.md](workbench.md) for the worked export/import and flashing walkthrough.
- **Figure R10** · None (structured control, keyboard and persistence contract tables).

## Library disposition ledger

| Existing file in `content/` | Disposition | Target book or entry |
| --- | --- | --- |
| `tec-os/01-first-session.md` | Revised | [using-tecos.md](using-tecos.md) |
| `tec-os/02-make-a-small-program.md` | Revised (split) | [ted.md](ted.md) and [tas.md](tas.md) |
| `tec-os/03-build-a-basic-program.md` | Retired | Replaced by [basic.md](basic.md) and [basc.md](basc.md) |
| `tec-os/04-work-with-files.md` | Revised | [shell.md](shell.md) (paired with [commander.md](commander.md)) |
| `tec-os/05-drives-and-user-areas.md` | Revised | [shell.md](shell.md) (user areas reduced to compatibility note) |
| `tec-os/06-cards-on-the-pc.md` | Revised | [workbench.md](workbench.md) |
| `tec-os/07-choose-a-console.md` | Revised | [shell.md](shell.md) Ch 4 and Appendix G |
| `tec-os/08-commands-at-startup.md` | Revised | [shell.md](shell.md) Ch 4 |
| `tec-os/09-call-tec-os.md` | Revised | [system-programming.md](system-programming.md) Ch 1 |
| `tec-os/10-read-and-write-a-file.md` | Revised | [system-programming.md](system-programming.md) Ch 2 |
| `tec-os/11-memory-for-programs.md` | Revised | [system-programming.md](system-programming.md) Ch 3 |
| `tec-os/12-use-the-boards-devices.md` | Revised | [system-programming.md](system-programming.md) Ch 4 |
| `tec-os/13-results-and-command-chains.md` | Revised | [system-programming.md](system-programming.md) Ch 5 |
| `tec-os/14-write-a-resident-service.md` | Revised | [system-programming.md](system-programming.md) Ch 6 |
| `tec-os/15-state-and-memory.md` to `29-the-host-model-as-evidence.md` | Revised (consolidated) | [internals.md](internals.md) |
| `tec-os/appendix-a-bdos-functions.md` | Revised | Section 1.2 (authoritative BDOS table) |
| `tec-os/appendix-b-rom-services.md` | Revised | Section 1.3 (authoritative BIOS/ROM/driver table) |
| `tec-os/appendix-c-memory-map.md` | Revised | Section 2.1 (authoritative memory and stack table) |
| `tec-os/appendix-d-error-messages.md` | Revised | Section 1.4 (authoritative error and recovery table) |
| `tec-os/appendix-e-container-format.md` | Revised | Section 3.1 (authoritative container v1.1 table) |
| `tec-os/appendix-f-tecvol.md` | Kept and revised | Section 3.2 (authoritative `tecvol` table) |
| `tec-os/appendix-g-tec-1g.md` | Kept and revised | Section 2.2 (authoritative hardware and key table) |
| `tec-os/appendix-h-service-file-format.md` | Kept and revised | Section 2.3 (authoritative `.SVC` format table) |
| `tec-os/appendix-i-web-page.md` | Retired (replaced) | Section 3.3 (authoritative Workbench table) |
| `tec-os/appendix-j-command-reference.md` | Revised | Section 1.1 (authoritative command, `VOL` and key table) |
| `live/01-greeting.md` to `07-reference.md` | Revised (recaptured) | [live.md](live.md) (common starter card, replacing old `GREET.ENV`) |
| `tbug/*` | Kept as redirects (or retired at G1) | Legacy forwarding stubs to `live/` |
| `tools/index.md` | Retired | Replaced by library index, [help.md](help.md) and Section 1.1 |

## 0.1 targets to replay

- **KD-554 / KD-555 / A1** · Update command-ownership table (Section 1.1), memory map (Section 2.1) and missing-shell recovery messages (Section 1.4) once command policy moves from ROM into `SHELL.COM`.
- **KD-561 / A2** · Update container geometry table (Section 3.1), `format/format.json` citations and starter memory map / ALV costs (Section 2.1) once 2 MiB and 8 MiB volumes work on both `A:` and `B:`.
- **KD-546 to KD-553 / B1–B5 / C1–C3** · Regenerate Section 1.1 command, `HELP`, `COPY`/`MOVE`/`DEL`, component-naming (`LIVE_DBG.SVC`), shared-clipboard (`C:CLIP.TXT`) and unified key tables, plus Section 1.4 sentence-case error catalogue, from the 0.1 candidate binaries.
- **KD-562 / D1** · Add exact `VOL.COM` subcommands, flags, confirmation wording and error codes to Sections 1.1 and 1.4 once `VOL.COM` lands.
- **KD-565 / G2 / G3** · Fill in the physical TEC-1G hardware column of Section 2.2 from the completed hardware acceptance run on LCD, GLCD, matrix keyboard and SD card.
- **Documentation discrepancies to resolve during F5** · Correct `docs/rom-services.md` (`ABIMIN` listed as `10` vs actual `12` in `src/abi.inc`), add `/C` to `apps/tas/docs/language.md`, and update stale `A:SHELL.COM` / `A:SYSTEM` references in `docs/shell-interface.md`, `docs/services.md`, `docs/console.md`, `docs/firstboot.md`, `apps/cmdr/README.md` and `apps/live/README.md`.
