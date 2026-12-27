# At the Tecos prompt

For a reader who can run a program and wants to predict which file a command will affect. Use a disposable copy of SAMPLE.ASM throughout.

## 1. A name at the prompt

- Read drive and volume separately. List with `dir`, then list volumes with `cd` (0.1 target, starter 114 uses `cd ?`).
- Select ASM with `cd asm`. Switch to B and back. Ask which operation changed the file listing on A.
  - Paragraph 1. Write down the two mappings before the first change.
  - Paragraph 2. Predict the effect of switching back. Check with a listing.
  - Figure. Two successive maps with only the changed link emphasised. Keep C on SYSTEM.
- Open `ted sample.asm`. Trace the unqualified executable and source separately. Check an explicit drive and a missing command against the build.

## 2. Two copies, then one new name

- Copy to STORE and compare listings. Change the copy. Use size and contents to identify it.
- Target MOVE. Rename within STORE, then move across volumes. Interrupt a failed destination write and check the original.
- Target wildcard COPY. Prepare two matches and one near miss. Predict the set, then introduce one collision. Record what survives a skip and a cancel.

## 3. Removing the right files

- Target DEL. Start with one scratch file. Read the selected name and drive aloud before confirming.
- Hold Enter as the question appears. Show release and fresh press on a key timeline. Repeat with N and Esc across several matches.
- End with a lookup sheet organised by intent. Include startup commands, drive selection, help and recovery. Derive syntax and errors from the release shell.
