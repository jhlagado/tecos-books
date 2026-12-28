# Shell replay list

I replayed chapters 1 to 3 on starter 134, Tecos 42b5396d, with the emulated 20 × 4 LCD and matrix keyboard. The first of five screens from `dir /w c:` includes HELP.TXT, VOL.COM, XFER.COM and UNZIP.COM. I checked `nosuch` and `type b:sample.asm` separately. Prepared cards covered `Directory full` and an injected delete failure after a copy produced `Both files remain`.

## Chapter 4 on starter 134

At B:STORE, A:CHECK stopped on line 2. With SAMP2.ASM renamed,
BOTH stopped on line 1. Neither reached PAUSE. The typed line
`tas nosuch &sample !echo Finished` printed Finished. The script stopped
at the failed assembly. The usage messages for CD ? and bare COPY
matched the reference. STARTUP.CMD ended with WELCOME.

I restored all 6,272 bytes of SHELL.COM from B and checked the
shell after reset and a cold restart on a disposable image.

## Serial confirmation on starter 134

DEL, COPY and MOVE ask for Y at the first `>` and Enter at the second.
Repeated carriage returns before and during the question left the
file intact. So did Enter at the first `>` and another key at the
second. Esc cancelled at both. N skipped one file. A replaced the
rest of a batch and is absent for one named file. I compared the
file bytes after each answer and after a cold start. The printed
question in chapter 3 matches the serial output.

## Figures

The recipes `shell-mounts`, `shell-replace`, `shell-delete` and `shell-exit` match starter 135. Its programs are the same as those on starter 134.
