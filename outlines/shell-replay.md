# Shell replay list

Parts of `content/shell/` written to the decided 0.1 design, or not yet seen on a card. Everything else was replayed on starter 118, Tecos 2ed1e040, on the emulated 20 × 4 LCD with the matrix keyboard. The `CON GLCD`, `CON LCD`, `CON VDP` and `SERVICES` lines were also checked on the emulated GLCD and VDP, and `CON TTY` with a return from the terminal.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `04-chains-scripts-and-recovery.md` | `a:check` at `B:STORE>` | `cannot read file` ends the script before `pause` (KD-551). Starter 118 goes on to `pause` and `echo Finished` |
| `04-chains-scripts-and-recovery.md` | `both` with `SAMP2.ASM` renamed to `SAMP3.ASM` | The script stops with `cannot read file` before `pause`. Starter 118 goes on and builds `SAMPLE` |
| `04-chains-scripts-and-recovery.md` | `tas nosuch &sample !echo Finished` in a script and typed | Typed, `Finished` appears, as on starter 118. Settle and record what a failed piece before `!` does to the rest of a script |
| `04-chains-scripts-and-recovery.md` | `type c:startup.cmd` | Still names `VDP.SVC` and `GLCD.SVC` after the new startup screen lands (KD-547) |
| `04-chains-scripts-and-recovery.md` | `b:shell.com copy b:shell.com c:` at the ROM prompt | Restores the shell. Check the 5,120-byte size after the shell changes |
| `01-a-name-at-the-prompt.md` | `dir /w c:` | First page after `BASIC`, `BASC`, `VOL`, `XFER`, `UNZIP` and `HELP.TXT` join `SYSTEM` |
| `01-a-name-at-the-prompt.md`, `05-reference.md` | `nosuch`, `type b:sample.asm`, `cd ?`, `copy` | Message wording after the KD-551 changes. Starter 118 prints `NOSUCH?`, `NO FILE`, `CD?` and `COPY source dest` |

## Checked in the source only

| Page | Statement | What must be observed |
| --- | --- | --- |
| `02-two-copies-then-one-new-name.md`, `05-reference.md` | `Both files remain` and `Directory full` | Produce each on a prepared card |
| `03-removing-the-right-files.md` | The half-second wait on serial | Hold `Enter` across a `del` question on a serial terminal |

## Figures

`shell-mounts`, `shell-replace`, `shell-delete` and `shell-exit` are current for starter 118. `Repair SYSTEM disk` and the missing-shell start were replayed without a figure because a recipe can't reset the machine.
