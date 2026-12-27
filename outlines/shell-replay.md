# Shell replay list

I replayed chapters 1 to 3 on starter 133, Tecos 3e39f5a0, with the emulated 20 × 4 LCD and matrix keyboard. The first of five screens from `dir /w c:` includes HELP.TXT, VOL.COM, XFER.COM and UNZIP.COM. I checked `nosuch` and `type b:sample.asm` separately. Prepared cards covered `Directory full` and an injected delete failure after a copy produced `Both files remain`.

## Chapter 4 on starter 133

At B:STORE, A:CHECK stopped on line 2. With SAMP2.ASM renamed,
BOTH stopped on line 1. Neither reached PAUSE. The typed line
`tas nosuch &sample !echo Finished` printed Finished. The script stopped
at the failed assembly. The usage messages for CD ? and bare COPY
matched the reference. STARTUP.CMD ended with WELCOME.

I restored all 6,016 bytes of SHELL.COM from B and checked the
shell after reset and a cold restart on a disposable image.

## Serial confirmation on starter 133

On the emulated 4 MHz machine the shell waited 540 ms for quiet.
A first repeat at 750 ms confirmed deletion without a second press.
A carriage return during the question also confirmed deletion.
Repeat both cases on the candidate. Check Esc and a deliberate
confirmation separately, then verify the files after a cold start.

## Figures

The LCD frames for `shell-mounts`, `shell-replace`, `shell-delete` and `shell-exit` matched starter 133. The shared captures still use starter 128. Refresh the set together.
