# TAS replay list

All three chapters passed on Tecos 42b5396d, starter 134. Chapters 1 and 2 used the 20 × 4 LCD. Chapter 3 used the 40-column VDP and a fresh card. The rebuilt program matched all 11,835 bytes, Esc left C:TAS.COM intact, and install, reset, revert and clean gave the files described.

Use a disposable card to repeat these checks.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `content/tas/program-files-hex-output-and-bytes.md` | `cd` | Lists volumes and drive assignments without `?` (KD-546) |
| `content/tas/program-files-hex-output-and-bytes.md` | `copy b:sample.asm a:`, `copy b:digtone.inc a:` and `copy b:m3demo.asm a:` | Copies files onto `A:WORK` with drive-only destination syntax and reports decimal byte counts (KD-548) |
| `content/tas/labels-branches-and-build-switches.md` | `del loopbad.asm` | Identifies `LOOPBAD.ASM`, requires a fresh `Enter` to delete or `Esc` to cancel and reports `1 deleted` (KD-550) |
| `content/tas/rebuild-tas-on-the-machine.md` | `install` on `A:TAS-SRC>` | Install the existing local TAS.COM after a successful build with the changed usage message. Check Esc leaves C:TAS.COM intact. Confirm with Enter, reset and check for USAGE (KD-558) |
| `content/tas/rebuild-tas-on-the-machine.md` | `revert` before `clean` | Swap TAS.COM with TAS.OLD and check that `c:tas` shows the original lower-case usage message |
| `content/tas/rebuild-tas-on-the-machine.md` | `clean` on `A:TAS-SRC>` | Removes generated `.COM` and `.TBG` outputs while keeping all `.ASM` source files intact (KD-558) |
