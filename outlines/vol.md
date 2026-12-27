# Managing volumes with VOL

Working outline for Tecos 0.1. Entire utility is a **0.1 target** (KD-560, KD-561 and KD-562, work items A2 and D1). `VOL.COM` does not ship on starter 114, and starter 114 restricts geometry 4 (`SYS8M`, 8 MiB) to fixed drive `C:`. Use disposable card images throughout and keep a clean offline copy before every exercise.

**Reader** · A Tecos user who already maps existing volumes onto `A:` and `B:` with `CD` and wants to inspect card capacity, add new 2 MiB or 8 MiB working volumes, rename them and safely remove unused ones on the machine itself.

**Outcome** · Read a card's volume table and unallocated space with `VOL`, distinguish volume free space from card free space, create and verify both 2 MiB and 8 MiB volumes on `A:` and `B:`, rename an unmounted volume and delete an empty unmounted volume without harming neighbouring volumes.

**Existing material** · New book for Tecos 0.1. Separates occasional volume management (`VOL.COM`) from everyday mounting (`CD` in [shell.md](shell.md)) and PC container maintenance ([workbench.md](workbench.md) and `tecvol`). Authoritative container format, geometry and error tables stay in [reference.md](reference.md) (Appendices D, E, F and J).

## Chapter sequence

1. Is there space?
2. A project volume
3. Safe removal and recovery

## 1. Is there space?

### 1.1 Listing all volumes with bare VOL (0.1 target)

- **Starting file** · Disposable copy of the starter card image (59,392 blocks of 512 bytes, 11 volumes: `WORK`, `STORE`, `SYSTEM`, `ASM`, `BASIC`, `CMDR-SRC`, `TED-SRC`, `TAS-SRC`, `BASIC-SRC`, `LIVE-SRC`, `TECOS-SRC`).
- **Reader knows** · How to list files with `DIR` and switch mounted volumes with `CD`.
- **Question** · How do I see every volume on the card, its size and its block span, including volumes not currently mounted on `A:`, `B:` or `C:`?
- **Action** · Run bare `vol` from `A:WORK>` and inspect one volume in detail with `vol` inspection mode (verify exact subcommand once D1 lands).
- **Evidence** · `vol` lists all 11 volumes in container order, showing mounted drives (`A:`, `B:`, `C:`), unmounted volumes, geometry (`2 MiB` or `8 MiB`), start block, block length and container free space.
- **Paragraph beats** ·
  1. State the boundary set by KD-560: `CD` maps existing volumes onto `A:` and `B:` for everyday work, while `VOL.COM` on `C:SYSTEM` inspects and alters the container's volume table.
  2. Run bare `vol` on the 20 × 4 LCD and page through the 11 entries. Identify the three mounted volumes (`WORK` on `A:`, `STORE` on `B:`, `SYSTEM` on `C:`) and the eight unmounted volumes.
  3. Inspect one descriptor's details (volume id, geometry, start block, length and flags), explaining that the volume id is stable while the drive letter is only a current mount.
  4. Verify on a 40-column VDP that the same listing expands to show size and span cleanly without truncation.
- **Figure V1** · Paired 20 × 4 LCD (paged) and 40-column VDP frames of bare `vol` on the starter card. Record build id, image size (59,392 blocks), input `vol<CR>` and cursor state.

### 1.2 Volume free space versus card free space (0.1 target)

- **Starting file** · Disposable copy of the 59,392-block starter card image, plus a larger disposable test image (for example 64 MiB) prepared for Chapter 2.
- **Reader knows** · How to read `vol` output and `dir` free space.
- **Question** · Why can `A:WORK` show nearly 2 MiB free in `dir` while `vol` refuses to create a new 2 MiB volume on the starter image?
- **Action** · Compare `dir` free space on `A:WORK` with unallocated container space in `vol`, draw the starter 114 extent map, then attempt to create a new 2 MiB volume on the full starter image before switching to the larger disposable image.
- **Evidence** · The starter image holds 11 volumes filling all blocks past the first MiB. Blocks 0–7 hold the version 1.1 header and descriptor table, leaving less than 4,096 contiguous blocks (2 MiB) free, so creation refuses cleanly with no metadata change.
- **Paragraph beats** ·
  1. Run `dir` on empty `A:WORK` to see nearly 2 MiB free inside the CP/M filesystem, then run `vol` to see unallocated space outside existing volumes. Separate filesystem free space from container free space.
  2. Map the starter card's 59,392 blocks (512 bytes each): block 0 holds the header and first 15 descriptors, blocks 1–7 are reserved for up to 127 descriptors, the remainder of the first MiB is under 2 MiB and the 11 volumes occupy the rest.
  3. Attempt to create a 2 MiB volume on the disposable starter image and observe the plain refusal message (KD-551). Re-run `vol` and `dir` to prove nothing changed.
  4. Switch to a larger disposable card image with confirmed unallocated space (verifying physical capacity independently of container length) for Chapters 2 and 3.
- **Figure V2** · Extent-map diagram of the starter 114 container (header/table blocks 0–7, sub-2 MiB gap, 11 contiguous volumes up to block 59,392) beside the captured refusal frame on 20 × 4 LCD.

## 2. A project volume

### 2.1 Creating a default 2 MiB volume (0.1 target)

- **Starting file** · Larger disposable card image with at least 12 MiB of free space past the starter volumes, booted to `A:WORK>`.
- **Reader knows** · Container free space, `vol` listing and `cd`.
- **Question** · How do I create a new 2 MiB project volume, put a file on it and prove it survives reboot and remount?
- **Action** · Run `vol` to confirm free space, create a default 2 MiB volume named `NOTES` (exact `vol` create syntax to be verified when D1 lands), mount it with `cd notes`, copy `SAMPLE.ASM` onto it from `B:ASM`, cold boot and inspect `NOTES`.
- **Evidence** · `vol` lists `NOTES` at 2 MiB (4,096 blocks, aligned on an 8-block boundary), `dir` on `A:NOTES` shows `SAMPLE.ASM`, and after reboot and remounting `cd notes`, `type sample.asm` reads back cleanly.
- **Paragraph beats** ·
  1. Check `vol` on the larger disposable image to record the free span before creation.
  2. Create `NOTES` using the default 2 MiB size (KD-561: default 2 MiB, optional 8 MiB). Observe the reported block range and confirmation that the new directory was initialised empty.
  3. Mount `NOTES` on `A:` with `cd notes`, check `dir` (`0 files, 0 bytes`, 2 MiB free), copy `SAMPLE.ASM` onto it and restore `B:STORE`.
  4. Cold boot the machine, remount `cd notes` and read `type sample.asm` to confirm both the new descriptor and the copied file persisted on the card.
- **Figure V3** · Paired `vol` listing before and after creating `NOTES`, highlighting the new descriptor and reduced free extent.

### 2.2 Creating and exercising an 8 MiB volume on A and B (0.1 target)

- **Starting file** · Disposable test image holding `NOTES` (2 MiB) plus at least 8 MiB free.
- **Reader knows** · Creating and mounting a 2 MiB volume.
- **Question** · When should I choose an 8 MiB working volume, and how do I prove both `A:` and `B:` handle mixed 2 MiB and 8 MiB geometries safely?
- **Action** · Create an 8 MiB volume `BIGWORK` with `vol`, mount `BIGWORK` on `A:` with `STORE` (2 MiB) on `B:`, write files or test data past the 2 MiB mark (block 512+), cold boot, swap mounts so `BIGWORK` is on `B:` and `NOTES` (2 MiB) is on `A:`, and read the files back.
- **Evidence** · `vol` shows `BIGWORK` at 8 MiB (16,384 blocks), `dir` reports 8 MiB capacity on whichever working drive mounts it, data written beyond 2 MiB survives reboot and drive swap, and `C:SYSTEM` remains untouched.
- **Paragraph beats** ·
  1. Explain the two sizes fixed by KD-561: 2 MiB (512 allocation blocks of 4 KiB) is the default for focused projects and 8 MiB (2,048 allocation blocks) is available on either working drive `A:` or `B:` for large collections, while `C:` stays fixed on 8 MiB `SYSTEM`.
  2. Create `BIGWORK` at 8 MiB with `vol`, mount it on `A:` with `cd bigwork` and verify the larger free space in `dir` alongside 2 MiB `B:STORE`.
  3. Write files crossing past 2 MiB (or copy a repeatable pattern fixture), cold boot, then mount `NOTES` on `A:` and `BIGWORK` on `B:` (`cd notes`, `cd b:bigwork`) to verify mixed geometry in both directions.
  4. Note the resident RAM cost settled by A2: supporting 8 MiB on both `A:` and `B:` reserves 256-byte allocation vectors per working drive (384 bytes more than starter 114's two 64-byte slots). Record the measured TPA ceiling in [reference.md](reference.md) (Appendix C).
- **Figure V4** · Mixed-geometry table and captured `dir` summaries showing 2 MiB `A:NOTES` beside 8 MiB `B:BIGWORK`, with `C:SYSTEM` fixed.

### 2.3 Renaming an unmounted volume (0.1 target)

- **Starting file** · Disposable test image with `NOTES` holding `SAMPLE.ASM`.
- **Reader knows** · Mounting with `CD` and inspecting with `VOL`.
- **Question** · How do I rename a volume without moving its files, and why must it be unmounted first?
- **Action** · Attempt to rename `NOTES` while mounted on `A:` (observe refusal), mount `WORK` on `A:` (`cd work`), rename `NOTES` to `DRAFT` with `vol`, check `vol`, then mount `cd draft` and inspect `SAMPLE.ASM`.
- **Evidence** · Renaming a mounted volume is refused. Once unmounted, `vol` updates the 11-byte ASCII label in place without changing the volume id or start block, and `cd draft` exposes the intact `SAMPLE.ASM`.
- **Paragraph beats** ·
  1. Attempt to rename `NOTES` while it is mounted on `A:` and read the refusal: Tecos keeps active drive labels in RAM (`RLBL`) and open caches per mount, so `VOL` requires the volume to be unmounted first.
  2. Unmount `NOTES` by selecting `cd work` (and verify with `vol` that `NOTES` shows no drive letter).
  3. Rename `NOTES` to `DRAFT` (checking valid label rules: up to 11 ASCII characters, unique across the container in format 1.1). Check `vol` to see the same volume id and block range under the new name.
  4. Mount `cd draft` and run `dir` and `type sample.asm` to prove the files never moved.
- **Figure V5** · Paired `vol` descriptor lines for `NOTES` and `DRAFT` aligned on volume id and start block, proving only the label bytes changed.

## 3. Safe removal and recovery

### 3.1 Refusals that protect your card (0.1 target)

- **Starting file** · Disposable test image with `DRAFT` mounted on `A:` holding `SAMPLE.ASM`, `BIGWORK` on `B:` and `SYSTEM` on `C:`.
- **Reader knows** · How to list, create and rename volumes with `VOL`.
- **Question** · What stops `VOL` from wiping `SYSTEM`, an active drive or a volume that still holds files?
- **Action** · Attempt three forbidden deletions in order: `SYSTEM`, mounted `DRAFT` and unmounted non-empty `DRAFT` (after `cd work`).
- **Evidence** · All three are refused cleanly with plain 20-column messages (KD-551, KD-562), leaving the volume table and every file unchanged.
- **Paragraph beats** ·
  1. Attempt to delete `SYSTEM` and read the refusal: `VOL` never deletes or alters `C:SYSTEM`.
  2. Attempt to delete `DRAFT` while mounted on `A:` and observe the mounted-volume refusal.
  3. Unmount `DRAFT` with `cd work` and try deleting it while `SAMPLE.ASM` is still inside it. Read the non-empty refusal, confirming `VOL` scans the directory before permitting removal.
  4. Confirm with `vol` and `cd draft` + `dir` that all files and descriptors stayed untouched.
- **Figure V6** · Three captured 20 × 4 LCD refusal frames aligned with the rule each enforces (`SYSTEM` protected, mounted, non-empty).

### 3.2 Emptying, unmounting and deleting with fresh Enter (0.1 target)

- **Starting file** · Disposable test image with `DRAFT` on `A:` holding `SAMPLE.ASM`.
- **Reader knows** · Confirmed `DEL` ([shell.md](shell.md)) and `VOL` safety refusals.
- **Question** · What is the safe sequence to remove a scratch volume and verify neighbouring volumes survived?
- **Action** · Delete `SAMPLE.ASM` inside `DRAFT` with `del sample.asm`, unmount with `cd work`, run `vol` delete on `DRAFT`, cancel once with `Esc`, repeat testing held Enter then fresh Enter, cold boot and read files on `WORK`, `STORE`, `BIGWORK` and `SYSTEM`.
- **Evidence** · Cancelling with `Esc` leaves `DRAFT` in `vol`. Holding Enter does not confirm. A fresh Enter removes the descriptor, updates header checksums and frees the 2 MiB extent, and neighbouring files read back intact after reboot.
- **Paragraph beats** ·
  1. Mount `DRAFT` (`cd draft`), remove `SAMPLE.ASM` with confirmed `del sample.asm`, verify `0 files, 0 bytes` with `dir` and unmount with `cd work`.
  2. Invoke `vol` delete on `DRAFT`. Read the confirmation prompt naming `DRAFT` and its size. Press `Esc` first and verify with `vol` that `DRAFT` is still present.
  3. Repeat the delete, hold Enter as the prompt draws to confirm a held key cannot trigger removal, then release and press Enter freshly (KD-545, KD-562). Check `vol` to see the reclaimed space.
  4. Cold boot and read files from `WORK`, `BIGWORK` and `SYSTEM` (plus an independent `tecvol verify` on the exported image) to verify neighbouring volumes and checksums are sound.
- **Figure V7** · Paired 20 × 4 LCD frames of the `VOL` delete confirmation dialogue and the post-deletion `vol` extent summary showing reclaimed free blocks.

### 3.3 Table boundaries, capacity and interrupted writes (0.1 target)

- **Starting file** · Disposable test image exercising the 15-to-16 descriptor boundary and a simulated interrupted metadata write.
- **Reader knows** · Full create, rename and delete lifecycle of `VOL`.
- **Question** · What happens when a card grows past 15 volumes, approaches 127 volumes or loses power during a volume-table update?
- **Action** · Inspect the 15-to-16 descriptor transition (block 0 to blocks 1–7 with 16-bit table checksum) and review the refusal at 127 volumes, physical capacity verification and interruption recovery rules on a disposable image.
- **Evidence** · Volume 16 allocates descriptor block 1 and updates the header table checksum (bytes 23–24). Volume 128 is refused cleanly. Flushed caches and staged header writes preserve recoverability, and `tecvol verify` confirms container validity.
- **Paragraph beats** ·
  1. Explain the two container table limits from format 1.1: descriptors 1–15 sit in block 0, descriptors 16–127 extend into blocks 1–7 covered by the table checksum, and 127 is the hard maximum.
  2. Explain why `VOL` checks physical card capacity and flushes the block cache before committing metadata changes, and why vacant extents are reused safely rather than growing past card capacity.
  3. Walk through testing an interrupted write on a disposable image and checking the card on a PC with `tecvol verify` before trusting it on hardware.
  4. Note that `VOL.COM` ships with readable buildable source on `VOL-SRC` (work item E4, KD-557/KD-558) and link to [reference.md](reference.md) (Appendix E container format, Appendix F `tecvol` and Appendix J command syntax).
- **Figure V8** · Diagram of block 0 (header + descriptors 1–15) and blocks 1–7 (descriptors 16–127 with table checksum arrow) annotated with the exact byte offsets from `docs/container-format.md`.

## Cross-references

- Authoritative container v1.1 header, descriptor, checksum and check-code tables: [reference.md](reference.md) (Appendix E).
- Authoritative `tecvol` host command table: [reference.md](reference.md) (Appendix F).
- Authoritative `VOL` syntax and error wording: [reference.md](reference.md) (Appendices D and J).
- Everyday drive mounting: [shell.md](shell.md). Moving card images to and from a PC: [workbench.md](workbench.md).

## 0.1 targets to replay

- **KD-561 / A2** · General 2 MiB and 8 MiB volumes on both `A:` and `B:`, separating geometry from fixed `C:SYSTEM` (starter 114 restricts geometry 4 `SYS8M` to `C:` only). Update `format/format.json` and `docs/container-format.md` once A2 lands.
- **KD-560 / KD-562 / D1** · `VOL.COM` itself on `C:SYSTEM`: bare `VOL` listing all volumes, inspection, creation (2 MiB default, 8 MiB option), renaming unmounted volumes, safe deletion with refusals (`SYSTEM`, mounted, non-empty), capacity checks, cache flush, vacant-space reuse, 15-to-16 descriptor boundary, 127-volume limit and interrupted-write recovery.
- **KD-545 / C1** · Fresh Enter confirmation on `VOL` destructive prompts and `Esc` cancellation.
- **KD-551 / B4** · Sentence-case 20-column `VOL` error messages.
- **KD-557 / KD-558 / E4** · Buildable source volume for `VOL.COM` with `README.TXT`, `BUILD.CMD`, `INSTALL.CMD` and `CLEAN.CMD`.
