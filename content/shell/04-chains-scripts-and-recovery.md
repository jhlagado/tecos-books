---
title: Commands, scripts and recovery
parent: Shell
nav_order: 14
folio: 14
---

# 14. Commands, scripts and recovery

<!-- Tecos 42b5396d, starter 134, emulated 20 × 4 LCD and matrix keyboard. -->

Use `&` to run a program only when its build succeeds. Once you’ve tried the pair of commands at the prompt, you can save them in a script and run it by name.

Start at `A:WORK>` with `SAMPLE.ASM` and `DIGTONE.INC`.

## Earlier commands

Press `Up` at the prompt. The last command returns and you can run it again with `Enter`. `Up` goes further back and `Down` comes forward. `Left`, `Right` and `Backspace` let you correct the line first.

Tecos keeps about 95 characters of history, which is a few commands of ordinary length. A line of more than 93 characters is not kept.

## Two commands on one line

An `&` after a space joins two commands. The second runs only if the first succeeds:

```text
tas sample &sample
```

`TAS` builds `SAMPLE.COM`, then the program runs and prints `Hello from Tecos.` Now ask `TAS` to build a file that doesn't exist:

```text
tas nosuch &sample
```

`TAS` prints `cannot open file NOSUCH.ASM` and the prompt returns. `SAMPLE.COM` was there and would have run, but the build failed, so Tecos skipped it. This is how you avoid running an old program after a failed build.

At the prompt, `!` lets you run the next command even if the previous one failed. Here `echo` prints `Finished` even after a failed build.

```text
tas nosuch &sample !echo Finished
```

```text
cannot open file NOSUCH.ASM
A:WORK>echo Finished
Finished
```

`&sample` was skipped and `!echo Finished` ran. Tecos shows each later command after its own prompt as it starts.

The space before `&` is required. Without it the `&` is part of the word.

## A script

A script is a text file of commands with the type `CMD`. Create one with TED:

```text
ted check.cmd
```

Type these four lines, then save with `Ctrl+S` and quit with `Ctrl+Q`:

```text
; Build and run SAMPLE
tas sample &sample
pause Read, then press a key
echo Finished
```

A line that begins with `;` is a comment and is not run. `pause` prints its message and waits for a key.

Run the script by name:

```text
check
```

Tecos shows each command as if you had typed it. The program runs, then the script waits:

```text
Read, then press a key
```

Press `Space` to continue, and `Finished` appears before the prompt returns. Run the script again and press `Ctrl+C` at the pause. You’ll see `Line 3 failed`, because the shell counts the comment as line 1 and line 3 is the pause you cancelled. The script stops there and `Finished` never appears.

## Scripts and the current drive

Go to `B:` and try the script:

```text
b:
check
```

The shell reports `CHECK not found`. A script is read from the current drive only, without the second search on `C:`. Name its drive instead:

```text
a:check
```

The script starts, but `TAS` prints `cannot open file SAMPLE.ASM`. The commands inside a script use the current drive just as typed ones do, and there is no `SAMPLE.ASM` on `B:`.

You’ll see `Line 2 failed`. The script stops before `pause` and `echo Finished`.

A script stops at the first failed command, even in the middle of a line. If the line reads `tas nosuch &sample !echo Finished`, the script stops at `tas nosuch` and never prints `Finished`.

Type `a:` to return to WORK.

Three limits are useful to know. One script can't start another. A script can't use `cd` to change the volume on the drive it is being read from. While it runs, it can't be deleted, moved or replaced, and Tecos reports `Script is running` if you try.

## The startup script

The shell runs `C:STARTUP.CMD` each time you switch on the TEC-1G or press RESET. Returning to the shell from a program is a **warm boot**. The shell skips the script on a warm boot, so you keep your current console.

To see the commands on your card, type:

```text
type c:startup.cmd
```

On a fresh starter card you’ll see three lines.

```text
VDP.SVC
GLCD.SVC
WELCOME
```

Each of the first two lines loads a display driver if the display is present and the four-line LCD is still in use. With both displays fitted, the VDP comes first and you get a 40-column screen. `WELCOME` prints the greeting on the selected display.

### A different display at startup

Suppose you normally use the graphics LCD even though you have a VDP. Typing `con glcd` at the prompt changes the display for this session. To make the same choice every time you switch on, open the script in TED.

```text
ted c:startup.cmd
```

Insert `CON GLCD` on a line of its own just before `WELCOME`. Leave the other lines in place.

```text
VDP.SVC
GLCD.SVC
CON GLCD
WELCOME
```

Save with `Ctrl+S` and quit with `Ctrl+Q`. Type `type c:startup.cmd` to check the saved file. Press RESET. You should see the greeting and `A:WORK>` on the graphics LCD.

For the four-line LCD, use `CON LCD` in place of `CON GLCD`. For a 32-column VDP screen, use `CON VDP 32`. To restore the original behaviour, remove the line you added and save the file.

## Displays and loaded services

The [console commands](../using/console.md) let you move the prompt to another display. The first time you select a GLCD or VDP, the shell needs its driver on SYSTEM.

A **service** is a program that stays in memory while others run. The display drivers are services, and so is `MON3`, which runs programs written for MON 3. Type `services` to check what’s already loaded. If `MON3` is already there, leave it in place and skip to [the ROM prompt](#the-prompt-without-the-shell). Otherwise load it and list the services again.

```text
mon3.svc
services
```

```text
MON3 12
```

The number is the memory it occupies in pages of 256 bytes, so `MON3` takes 3,072 bytes. On a GLCD or VDP the display's own service is listed too. `unload` removes the service loaded last.

Type `unload` to remove `MON3`. Type `services` again and compare the list with the one you started with.

## The prompt without the shell

The shell is a file called `SHELL.COM` on `SYSTEM`. The ROM contains a simpler prompt for the times when the shell can't run. Visit it with `exit`:

```text
exit
dir
```

![The ROM prompt refuses DIR, and starting the shell brings it back.](/images/sessions/shell-exit.svg)

The prompt looks the same, but `DIR?` shows that the shell's commands have gone. The ROM prompt can change drives and start programs by name. That is enough to start the shell again:

```text
c:shell.com
```

`dir` works once more. When `dir` or `copy` comes back with a question mark at an ordinary prompt, this is the first thing to try.

Tecos also starts at the ROM prompt if you hold a key on the hex keypad through a reset. That skips the startup script, which helps when a line in it stops the machine from starting properly.

## A card with no shell

If `SHELL.COM` is missing from `SYSTEM`, Tecos prints `Cannot run SHELL.COM` and starts Commander, so you can still reach your files. If Commander is missing too, you’ll see `Repair SYSTEM from B` and a repair command split across two rows. Type the command as one line at the ROM prompt, as shown below.

Practise this repair only on a spare starter card. Switch off, put your usual card aside and start the machine with the spare. First type `copy c:shell.com b:`. Check the copy with `dir b:shell.com` and compare the size with `dir c:shell.com`. Stop if the copy failed or the sizes differ. On the spare card only, delete the original.

```text
del c:shell.com
```

Press `Enter` to confirm and reset the machine. `Cannot run SHELL.COM` appears briefly and Commander opens. Press `Fn+0` to leave it. You are at the ROM prompt, where `copy` isn't available.

The shell can run one command for you and finish. Put the command after its name:

```text
b:shell.com copy b:shell.com c:
```

Check that the destination is `C:SHELL.COM` and the byte count matches the copy on B. Start it with `c:shell.com` and check that `dir` works. Then remove the spare with `del b:shell.com` and reset the machine to see an ordinary start.

## Exercise

Return to the card you used in Chapter 12 and check for `A:WORK>`. Use `dir samp*.asm` to check that both source files are there. Write a script called `BOTH.CMD` on `WORK` that builds and runs `SAMP2`, waits for a key and then builds and runs `SAMPLE`. Predict the greetings and their order before you run it.

You should see `Hello again from Tecos.` before the pause and `Hello from Tecos.` after it. Then rename `SAMP2.ASM` to `SAMP3.ASM` and run `both` again. The script should stop with `cannot open file SAMP2.ASM` before it reaches the pause. Give the file its old name back when you have finished.
