# VOL replay

P11, P3 F4. Draft checked against Tecos `cfadebec` source and assertions in
`apps/vol/check.mjs`. Replayed all three lessons on the emulated 20 × 4 LCD with matrix input, 27 December 2026. Repeat on the final candidate. No screens or
transcripts are included. If adding a capture, record the actual candidate,
image, display and input recipe under LB-4 and LG6.

- **Starter 134.** I replayed all three lessons on Tecos 42b5396d, 28 December 2026, with the 41 MiB copy made by the program printed in lesson 2. SCRATCH reused block 63,488, BIGWORK stayed at 67,584, the starter volumes kept their files and `tecvol verify` passed. Workbench rewrites STARTUP.CMD when it starts a new card, so an exported card cannot match the published image hash. The program now checks the image length, header and volume count instead of the hash. Evidence is in studies/p11-books/evidence/vol-134.
- **Fixture.** Verify the local starter 128 with
  `node tools/tecvol.mjs verify dist/starter.img` from Tecos. The inspected
  image has 63,488 blocks of 512 bytes and 12 volumes, with contiguous
  extents from block 2,048 to the end. WORK has 2,080,768 bytes free.
  Keep the original offline. Prepare two disposable copies, one at the
  original length and one extended to exactly 42,991,616 bytes (41 MiB,
  83,968 blocks) using the lesson 2 program to update the header and checksum. Confirm that the backing
  device exposes the added blocks. Workbench's `cardFromFile` slices imports
  to the header length, and returned the full 41 MiB byte for byte in the import test. The Workbench recipe produced the same SHA-256 as dist/starter.img.
- **Lesson 1.** Start at A:WORK on the short copy. Page bare VOL with Space
  and exit with Esc. Inspect ASM while unmounted, then compare DIR and
  VOL WORK. Try VOL /N NOTES and check the refusal precedes confirmation.
  Compare the image with its starting copy or check the volume table.
- **Lesson 2.** On the extended copy, create NOTES and BIGWORK with a fresh
  Enter for each. Check sizes, file counts and the two automatic restarts.
  Expected extent starts are 63,488 and 67,584. Replay the exact SAMPLE.ASM
  copy, mounted rename and readback. Power cycle, mount the volumes as
  shown and compare the copy to the original. Verify BIGWORK on both
  drives. The mixed-geometry test evidence is in
  `test/volume-sizes.test.mjs`; the lesson checks mounting and inspection
  and uses no large write fixture.
- **Lesson 3.** Replay all three refusals, the shell DEL confirmation, ESC
  cancellation and the held-Enter check with matrix input. After a quiet
  interval, press a fresh Enter. Verify that SCRATCH reuses block 63,488
  and BIGWORK retains its extent, and that the starter volumes are intact
  after power cycle. Verify the resulting image with `tecvol verify`.
  Recovery prose covers the documented failure case; power-cut injection
  is outside the lesson. The candidate's fault tests belong to VOL.

The starter-114 outline predates the shipped command. VOL has no card-wide
free-space or extent display. It permits mounted rename and limits creation
and deletion on format 1.1 to the single-block table of 15 descriptors.

Observed all three refusals, Esc cancellation and the held Enter question on release. DRAFT and ASM copies matched after power cycling. The host verified all 14 volumes, SCRATCH at 63,488 and BIGWORK at 67,584. The import test used the Workbench function directly. Browser interaction remains to be replayed.
