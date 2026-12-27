# TAS replay list

Commands in `content/tas/` that depend on unfinished 0.1 shell or source-volume work (KD-546 to KD-552 and KD-558) and must be replayed once those changes land on a starter card. All core TAS assemblies (`SAMPLE.ASM`, `ONE.ASM`, `ONEB.ASM`, `M3DEMO.ASM`, `SKIP.ASM`, `SKIP2.ASM`, `LOOP1.ASM`, `LOOP0.ASM`, `LOOPBAD.ASM` and `TAS-SRC` `BUILD.CMD`) were replayed on starter 115.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `content/tas/01-what-did-tas-make.md` | `cd` | Lists volumes and drive assignments without `?` (KD-546) |
| `content/tas/01-what-did-tas-make.md` | `copy b:sample.asm a:`, `copy b:digtone.inc a:` and `copy b:m3demo.asm a:` | Copies files onto `A:WORK` with drive-only destination syntax and reports decimal byte counts (KD-548) |
| `content/tas/02-where-does-a-label-point.md` | `del loopbad.asm` | Identifies `LOOPBAD.ASM`, requires a fresh `Enter` to delete or `Esc` to cancel and reports `1 file deleted` (KD-550) |
| `content/tas/03-rebuild-tas-on-the-machine.md` | `install` on `A:TAS-SRC>` | Runs `BUILD.CMD` first, stops on build failure (KD-551), asks for a fresh `Enter` before overwriting `C:TAS.COM`, leaves `C:TAS.COM` untouched on `Esc` and persists the installed binary across cold boot (KD-558) |
| `content/tas/03-rebuild-tas-on-the-machine.md` | `clean` on `A:TAS-SRC>` | Removes generated `.COM` and `.TBG` outputs while keeping all `.ASM` source files intact (KD-558) |
| `content/tas/03-rebuild-tas-on-the-machine.md` | `copy c:tas.com b:tasold.com` and `copy b:tasold.com c:tas.com` | Backs up and restores `C:TAS.COM` with replacement confirmation requiring a fresh `Enter` (KD-548) |
