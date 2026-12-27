# Shell replay list

I replayed chapters 1 to 3 on starter 133, Tecos 3e39f5a0, with the emulated 20 × 4 LCD and matrix keyboard. The first of five screens from `dir /w c:` includes HELP.TXT, VOL.COM, XFER.COM and UNZIP.COM. I checked `nosuch` and `type b:sample.asm` separately. Prepared cards covered `Directory full` and an injected delete failure after a copy produced `Both files remain`.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `04-chains-scripts-and-recovery.md` | `a:check` at `B:STORE>` | `cannot read file` ends the script before `pause` (KD-551). Starter 118 goes on to `pause` and `echo Finished` |
| `04-chains-scripts-and-recovery.md` | `both` with `SAMP2.ASM` renamed to `SAMP3.ASM` | The script stops with `cannot read file` before `pause`. Starter 118 goes on and builds `SAMPLE` |
| `04-chains-scripts-and-recovery.md` | `tas nosuch &sample !echo Finished` in a script and typed | Typed, `Finished` appears, as on starter 118. Settle and record what a failed piece before `!` does to the rest of a script |
| `04-chains-scripts-and-recovery.md` | `type c:startup.cmd` | Still names `VDP.SVC` and `GLCD.SVC` after the new startup screen lands (KD-547) |
| `04-chains-scripts-and-recovery.md` | `b:shell.com copy b:shell.com c:` at the ROM prompt | Restores the shell. Compare the restored size with the backup |
| `01-a-name-at-the-prompt.md`, `05-reference.md` | `cd ?`, `copy` | Compare usage messages to the reference |

## Checked in the source only

| Page | Statement | What must be observed |
| --- | --- | --- |
| `03-removing-the-right-files.md` | The half-second wait on serial | Hold `Enter` across a `del` question on a serial terminal |

## Figures

The LCD frames for `shell-mounts`, `shell-replace` and `shell-delete` matched starter 133. The shared captures still use starter 128. Refresh the set together and check `shell-exit` with chapter 4.
