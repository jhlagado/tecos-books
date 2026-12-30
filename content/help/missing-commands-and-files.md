---
title: Missing commands and files
parent: Help
nav_order: 6
folio: 6
---

# 6. Missing commands and files

At `A:WORK>`, the command `drr` gives the message `DRR not found`. The shell could not find a command called `drr`. The Help topic **DIR List files** gives the correct spelling, `dir`.

The command `view sample.asm` gives a similar message, `SAMPLE.ASM not found`. Here the shell recognised the command. The missing item is the file. Drive A still holds WORK, while `SAMPLE.ASM` is on ASM.

## Finding SAMPLE.ASM

Type `cd` to list the volumes. Use `Down` to find ASM, the volume with the assembly examples. Press `Esc` to close the list without changing drives. The command `cd c:asm` gives the message `C: SYSTEM is fixed` because drive C is reserved for the system programs. Mount ASM on drive A instead.

```text
cd asm
view sample.asm
```

Look for the prompt `A:ASM>` after the first command. The second prints the opening comments of a program, including the instruction to build it with `TAS SAMPLE`. Press `Esc` to stop the listing. Type `cd work` to return to `A:WORK>`. The file stays on ASM.

## The next check

| Symptom | Check |
| --- | --- |
| A file is missing after a change of drive | Check the prompt, then use `dir` and `cd` to [check the files and volumes](../shell/drives-and-file-names.md). |
| TAS reports an error in the source | [Find the line in TED](../ted/a-diagnostic-with-an-address.md). |
| A COM file is missing after assembly | [Check what TAS produced](../tas/program-files-hex-output-and-bytes.md). |
| The prompt looks the same, but `dir` gets the reply `DIR?` | [Recover the shell](../shell/commands-scripts-and-recovery.md#the-prompt-without-the-shell). |

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
