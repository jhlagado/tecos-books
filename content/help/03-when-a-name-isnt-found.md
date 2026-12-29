---
title: When a name isn’t found
parent: Help
nav_order: 3
nav_group: On the machine
---

# 3. When a name isn’t found

At `A:WORK>`, type `drr` and press `Enter`. Tecos replies `DRR not found`. The name it couldn’t find is the command itself. You can look up the spelling under **DIR List files** in `help`. The command is `dir`.

Now enter `type sample.asm`. You’ll see `SAMPLE.ASM not found`. The name in the message is the file. The command ran, but drive `A:` still holds the empty `WORK` volume.

## Finding SAMPLE.ASM

Type `cd` to list the volumes. Press `Space` at each pause and look for `ASM`, the volume with the assembly examples. If you try `cd c:asm`, you’ll see `C: SYSTEM is fixed`. Drive C holds the system programs. Leave it there and change the volume on A instead.

```text
cd asm
type sample.asm
```

Look for the prompt `A:ASM>` after the first command. The second prints the opening comments of a program, including the instruction to build it with `TAS SAMPLE`. Press `Esc` to stop the listing. Type `cd work` to return to `A:WORK>`. The file stays on ASM.

## The next check

| What you see | Where to look |
| --- | --- |
| A file is missing after you’ve changed drives | Check the prompt, then use `dir` and `cd` to [check the files and volumes](../shell/01-a-name-at-the-prompt.md). |
| TAS reports an error in your source | [Find the line in TED](../ted/03-a-diagnostic-with-an-address.md). |
| You expected a COM file after assembly | [Check what TAS produced](../tas/01-what-did-tas-make.md). |
| The prompt looks the same, but `dir` gets the reply `DIR?` | [Recover the shell](../shell/04-chains-scripts-and-recovery.md#the-prompt-without-the-shell). |

<!-- Checked against starter 134 on the emulated TEC-1G, 28 December 2026. -->
