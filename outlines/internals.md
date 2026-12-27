# Inside Tecos


- Reader — comfortable with Z80 instructions and the TEC-1G. Assume no experience of CP/M disk structures.
- Question — how can I change the software on this machine, prove which copy ran and get my working system back?
- Voice — a fellow programmer at the keyboard. Ask for a prediction before revealing a trace. Identify the instruction or disk byte that settles it.
- Route — follow one printed character down into the machine, then follow a change to its source back up through storage, assembly and installation.
- Evidence — use starter 114 as the implementation baseline. Keep release targets in the editorial notes until demonstrated. Record ROM and card identity alongside each captured trace.

## Part I · A program on disk

### 1 · Where did the A come from?

Start with an entire execution small enough to hold in mind. The unexplained addresses give the next two chapters their questions.

- **One character** — reproduce the six lines of `apps/live/examples/HELLO.ASM` verbatim → locate the instruction that chooses 41h → predict the output and whether it includes a newline → run HELLO.
- **One call** — break at 0100h → step until E holds 41h and C holds 2 → inspect the jump at 0005h → step over the call → follow the final RET using the saved stack word. Separate the program's output from the returning prompt.
- **One change** — work on a copy → change 41h to 42h → assemble, run and reopen → compare the two executable images and mark the single changed operand. Keep both copies for chapter 3.
- **Plate** — linked source, bytes and four-line LCD at the call and on return. Align the cursor with the last character emitted. Label debugger observations separately from LCD content.

### 2 · Who put a jump at 0005h?

The experiment assumes writable low memory. Reset begins with ROM there.

- **The first fetch** — map the first 2 KiB at zero → follow RESET to RSTENT at the high mapping → explain the test at 0002h before removing the overlay → compare COLD and WBOOTR. Check `src/reset.asm` and `src/boot.asm`.
- **The running map** — locate the installed vectors, default file control blocks, command tail and transient program at 0100h → derive the upper bound from this build's resident allocations → reconcile 48 KiB of address space below C000h with the actual room for code, data and stack.
- **Bank ownership** — mark what a bank switch replaces → identify which code, stack and return addresses must remain accessible → distinguish DI from NMI exclusion. Use `src/layout.asm` and `src/ram.asm`.
- **Plate and check** — three maps on the same vertical scale at reset, prompt and program entry. Compare bytes at zero and 0005h across captures. Mark every change the reader can attribute to boot.

### 3 · Which copy ran?

With a destination address established, trace how the loader chooses the bytes.

- **Three identities** — record the logged drive, its volume and the drive supplying a command → run the two HELLO variants from different working volumes → compare unqualified and explicitly qualified names → repeat with a missing qualified file. Capture the actual lookup attempts.
- **The prompt** — follow CMDFCB through `src/cpm/ccpts.asm` at tsSelect → resolve a zero drive field → check sysDrv and the padded name → compare an empty tail with a named tool. Trace `dir` separately from loading an ordinary COM.
- **Returning to Commander** — follow a launch in `apps/cmdr/src/run.asm` → inspect the function 47 chain request → observe which panel and drive return. Enumerate the state that survives replacement of the transient program.
- **Fault exercise** — use disposable images with SHELL missing, then both interfaces missing. Record current diagnostics separately from the agreed recovery design. Restore the known image between trials.

## Part II · The hardware behind the call

### 4 · From a key contact to a screen cell

The output call from chapter 1 supplies one endpoint. An echo program adds input and makes timing visible.

- **Input** — build a complete one-character echo program → trace a matrix sample through KBSTEP, KBSTR and CINTAKE → compare a tap, a held arrow and Ctrl-Shift-S → record the bytes delivered and the application action separately. Anchor in `src/keyboard.asm` and `src/console.asm`.
- **Output** — follow the echoed byte through console and terminal handling to a display write → repeat at the right edge and on the last row → predict wrapping and scrolling. Compare `src/term.asm`, `src/lcd.asm` and `src/video.asm`.
- **Service boundary** — compare CALL 0005h with CALL TEC_SVC → select one documented hardware query from `src/abi.inc` → trace its arguments, flags and preserved registers through `src/services.asm`. Have the example print the result after returning.
- **Plate** — matrix contacts, decoded bytes and before/after cell grids on one timeline. Pair physical LCD and GLCD observations with a separately labelled VDP emulator trace. Measure serial output traffic independently.

### 5 · What does changing a drive change?

Move from the name used in chapter 3 to the first sector needed to find HELLO.

- **Card enrolment** — inspect block zero → decode one descriptor using the container specification → calculate the exclusive end in card sectors → follow validation in `src/vol.asm`. Corrupt a late descriptor on a copy and check that partial mappings are cleared.
- **Mapping** — draw A to WORK, B to STORE and fixed C to SYSTEM → change A to ASM → compare the descriptor table, drive map and directory before and after → follow the corresponding Commander operation through TN_DESC and TN_MOUNT.
- **Space cost** — derive allocation-vector sizes for 2 MiB and 8 MiB at 4 KiB per block → compare 64 and 256 bytes against ALVPUT in `src/boot.asm` → distinguish disk capacity from resident RAM cost.
- **Release exercise** — once VOL ships, create each supported size on expendable media, list, mount, write and reopen. Check refusal of unsafe removal. Keep starter 114's restricted geometry clearly dated in working notes.

### 6 · Where did the changed byte go?

The descriptor gives a starting sector. Finding one operand now requires the directory, allocation map and cache.

- **Opening** — decode the HELLO directory entry → match the padded name and extent → follow LOGOK and READDIR in `src/cpm/bdoslog.asm` → distinguish the in-memory FCB from the entry on disk.
- **Address arithmetic** — locate the operand in a 128-byte record → identify its quarter of a 512-byte sector → apply the allocated block and volume base → compare the predicted byte with a raw image. Repeat across records 3/4 and 31/32 with a marked fixture, including non-contiguous allocation.
- **Persistence** — trace CFILL and CWRITE in `src/cache.asm` → inspect the absolute tag and dirty byte in EXPAND 1 → follow the write through `src/sd.asm`. Stop before a console read can trigger a flush. Compare the cache, backing image and cold reopen after a successful flush.
- **Plate** — magnify one directory entry into block, sector, record and byte. Alongside it show the same sector before editing, while dirty and after writing. Inject a failed write in emulation and trace how the caller learns of it.

## Part III · Changing the supplied system

### 7 · A private build of Commander

Use the two-copy experiment to test a real change while keeping the installed tools available.

- **Find the owner** — open CMDR-SRC → inspect README and BUILD.CMD → trace a visible function-bar label through `bar.asm` to its key handler → choose a same-width wording change.
- **Build locally** — preserve the original → edit, save, reopen and run `build` → check the generated file's location → launch that copy explicitly. Test the key and label on four lines and a larger display. Launch the installed copy to prove isolation.
- **Install and recover** — release exercise. Cancel `install` and verify the original → confirm a fresh installation → reboot and test from WORK → restore the previous version → run `clean` and reopen the edited source. Repeat with an interrupted installation on a disposable image.

### 8 · Rebuilding the machine that built the program

A COM can be replaced by launching a different file. A ROM change needs a separate test environment and a recovery route.

- **Source to image** — follow the include order in `src/rom.asm` → relate the map to chapter 2 → assemble an unchanged baseline on Tecos → compare with the distributed image. Account for every differing byte before proceeding.
- **One controlled alteration** — pick a fixed-width visible string → predict the changed range → rebuild and compare symbols, size and free space → boot a separate emulator instance with the new image. Keep device programming outside the exercise.
- **Acceptance** — rerun HELLO, the keyboard trace, remount and cold reopen → test cartridge banking and SD writes on hardware where available → record display, board and emulator evidence separately. Recover using the original image.
- **Closing plate** — the edited source, changed ROM bytes, first visible effect and original system restored. Ask which changes in the book actually required replacing ROM.

## Editorial checks before drafting

- Reproduce each exercise from the shipped card. Reading copies of sources leave the rebuild chapters open. Check flat 8.3 filenames, the 16 KiB source limit and opening every listing in Commander.
- Use the Debug 80 and Glimmer schematic screen conventions. Derive cell positions, clipping, cursor and status text from captured states. Put annotations outside the grid.
- Keep a short lookup appendix for register contracts, disk units and trace locations. Link each entry to its first worked use. Leave command catalogues and application tutorials to their own books.
