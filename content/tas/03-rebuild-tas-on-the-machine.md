---
title: Rebuild TAS on the machine
parent: TAS
nav_order: 3
nav_group: Self-hosting
---

# 3. Rebuild TAS on the machine

Tecos ships the complete source of TAS on the `TAS-SRC` volume. In this chapter you build a private copy of `TAS.COM` on `TAS-SRC` without touching `C:TAS.COM`, verify that your build assembles `SAMPLE.ASM` and matches the shipped binary byte for byte and walk through the standard `BUILD.CMD`, `INSTALL.CMD` and `CLEAN.CMD` cycle.

## Building TAS locally on TAS-SRC

Work on a disposable copy of the starter card. Mount `TAS-SRC` on drive `A:` and inspect `BUILD.CMD`:

```text
cd tas-src
type build.cmd
```

`BUILD.CMD` records the SHA-256 hash of the shipped 11,835-byte `TAS.COM` and runs one command:

```text
C:TAS TAS TAS.COM
```

Notice that `BUILD.CMD` invokes `C:TAS` explicitly and writes `TAS.COM` onto the active volume `A:TAS-SRC`, leaving `C:TAS.COM` on `C:SYSTEM` untouched. Every source file in `TAS-SRC` uses an 8.3 name and stays within 16 KiB so you can inspect or edit any module with TED or Commander.

Run `build` from `A:TAS-SRC>`:

```text
build
```

TAS prints a spinning progress bar while it assembles `TAS.ASM` and its 28 included modules. In the emulator at 4 MHz the self-build takes about 99 guest seconds (395 million cycles) and ends with `TAS.COM written`. On physical hardware the timing reflects card I/O as well as CPU speed.

Check the generated files with `dir tas.*`:

```text
TAS.ASM         1536
TAS.COM        11904
TAS.TBG        67968
3 files, 81408 bytes
```

`A:TAS.COM` occupies 11,904 bytes on disk (93 CP/M 128-byte records holding the 11,835 logical bytes of the assembler) and `A:TAS.TBG` holds 67,968 bytes of symbols and statements.

## Testing your build and checking byte identity

To prove your local `A:TAS.COM` works independently of `C:TAS.COM`, mount `WORK` (carrying `SAMPLE.ASM` and `DIGTONE.INC`) on drive `B:` and run `a:tas` explicitly:

```text
cd b:work
a:tas b:sample b:sampnew.com
b:sampnew
```

`a:tas` prints `SAMPNEW.COM written`, and `b:sampnew` prints the exact same `Hello from Tecos.`, `Screen: 40 by 24` and `Back to the prompt.` output as `SAMPLE.COM`.

Even stronger, `A:TAS.COM` matches `C:TAS.COM` across all 11,835 logical bytes (`SHA-256 ff70bcf343b5479ca079db7c5f39676e716f51dffb6293a18e7bf7512aeb6150`). Assembling `TAS.ASM` again with `a:tas tas tas2.com` reproduces the same bytes: TAS is a fixed point under itself.

To verify side-by-side isolation when you edit TAS itself, run `c:tas` with no arguments first:

```text
c:tas
```

It prints `usage: TAS INPUT.ASM [OUTPUT.TYP]`. If you change a wording line in `MSG.ASM`, rebuild with `build` and run `a:tas` with no arguments, `a:tas` prints your updated message while `c:tas` still prints the original shipped line.

## Installing, reverting and cleaning a local build

Standard source volumes ship four project files: `README.TXT`, `BUILD.CMD`, `INSTALL.CMD` and `CLEAN.CMD`. Keep your work local until `build` and your tests pass.

Before replacing `C:TAS.COM`, keep a backup copy on `B:STORE` so you can revert at any time:

```text
copy c:tas.com b:tasold.com
```

`INSTALL.CMD` builds first and stops if assembly fails so a broken build never overwrites `C:SYSTEM`. When the build succeeds, `INSTALL.CMD` asks for a fresh `Enter` before copying `A:TAS.COM` onto `C:SYSTEM`. Test pressing `Esc` once to confirm `C:TAS.COM` stays unchanged, then run `install` again and confirm with `Enter`. Reboot the machine and run `tas` from `A:WORK>` to confirm the installed binary survives a cold start.

If you need to revert to the earlier assembler, copy your backup back to `C:SYSTEM`:

```text
copy b:tasold.com c:tas.com
```

Finally, run `clean` on `A:TAS-SRC>` to remove generated `.COM` and `.TBG` outputs while keeping every `.ASM` source file intact. Check `dir` afterwards to confirm that your source files remain and generated binaries are gone.

For complete reference tables of TAS switches, directives, operators, limits and error messages, see [Chapter 4](04-reference.md).
