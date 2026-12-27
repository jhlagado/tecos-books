# TAS replay list

Repeat these checks on a disposable candidate card. Use a fresh card for Chapter 3.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `content/tas/01-what-did-tas-make.md` | `cd` | Lists volumes and drive assignments without `?` (KD-546) |
| `content/tas/01-what-did-tas-make.md` | `copy b:sample.asm a:`, `copy b:digtone.inc a:` and `copy b:m3demo.asm a:` | Copies files onto `A:WORK` with drive-only destination syntax and reports decimal byte counts (KD-548) |
| `content/tas/02-where-does-a-label-point.md` | `del loopbad.asm` | Identifies `LOOPBAD.ASM`, requires a fresh `Enter` to delete or `Esc` to cancel and reports `1 deleted` (KD-550) |
| `content/tas/03-rebuild-tas-on-the-machine.md` | `install` on `A:TAS-SRC>` | Install the existing local TAS.COM after a successful build with the changed usage message. Check Esc leaves C:TAS.COM intact. Confirm with Enter, reset and check for USAGE (KD-558) |
| `content/tas/03-rebuild-tas-on-the-machine.md` | `revert` before `clean` | Swap TAS.COM with TAS.OLD and check that `c:tas` shows the original lower-case usage message |
| `content/tas/03-rebuild-tas-on-the-machine.md` | `clean` on `A:TAS-SRC>` | Removes generated `.COM` and `.TBG` outputs while keeping all `.ASM` source files intact (KD-558) |
