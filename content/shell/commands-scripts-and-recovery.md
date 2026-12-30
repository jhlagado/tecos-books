---
title: Commands, scripts and recovery
parent: Shell
nav_order: 15
folio: 15
---

# 15. Commands, scripts and recovery

<!-- Tecos 42b5396d, starter 134, emulated 20 × 4 LCD and matrix keyboard. -->

The `&` operator runs a program only when its build succeeds. A script stores a sequence of commands in a file and runs them by name.

Start at `A:WORK>` with `SAMPLE.ASM` and `DIGTONE.INC`.

## Earlier commands

Press `Up` at the prompt to recall the last command and `Enter` to run it again. `Up` goes further back and `Down` comes forward. `Left`, `Right` and `Backspace` correct the line before it runs.

Tecos keeps about 95 characters of history, which is a few commands of ordinary length. A line of more than 93 characters is not kept.

## Two commands on one line

An `&` after a space joins two commands. The second runs only if the first succeeds:

```text
tas sample &sample
```

`TAS` builds `SAMPLE.COM`, then the program runs and prints `Hello from Tecos.` The next line asks `TAS` to build a file that doesn't exist:

```text
tas nosuch &sample
```

`TAS` prints `cannot open file NOSUCH.ASM` and the prompt returns. `SAMPLE.COM` was there and would have run, but the build failed, so Tecos skipped it. Joining the commands with `&` prevents an old program from running after a failed build.

At the prompt, `!` runs the next command even if the previous one failed. Here `echo` prints `Finished` even after a failed build.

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

Tecos shows each command as it would appear when typed at the prompt. The program runs, then the script waits:

```text
Read, then press a key
```

Press `Space` to continue, and `Finished` appears before the prompt returns. Run the script again and press `Ctrl+C` at the pause. Tecos reports `Line 3 failed`. The count includes the comment on line 1, so line 3 is the cancelled pause. The script stops there and `Finished` never appears.

## Scripts and the current drive

Switch to `B:` and run the script from there:

```text
b:
check
```

The shell reports `CHECK not found`. A script is read from the current drive only, without the second search on `C:`. A drive letter selects the script on `A:`:

```text
a:check
```

The script starts, but `TAS` prints `cannot open file SAMPLE.ASM`. The commands inside a script use the current drive just as typed ones do, and there is no `SAMPLE.ASM` on `B:`.

Tecos reports `Line 2 failed`. The script stops before `pause` and `echo Finished`.

A script stops at the first failed command, even in the middle of a line. If the line reads `tas nosuch &sample !echo Finished`, the script stops at `tas nosuch` and never prints `Finished`.

Type `a:` to return to WORK.

Scripts have three further limits. One script can't start another. A script can't use `cd` to change the volume on the drive it is being read from. A running script can't be deleted, moved or replaced. An attempt to do so produces the message `Script is running`.

## The startup script

The shell runs `C:STARTUP.CMD` each time the TEC-1G is switched on or reset. Returning to the shell from a program is a **warm boot**. The shell skips the script on a warm boot, so the current console stays in use.

To display the commands in the startup script, type:

```text
type c:startup.cmd
```

On a fresh starter card the file contains one command, `WELCOME`. It prints the greeting on the four-line LCD when the Matrix switch is on.

On an older card the file may also contain `VDP.SVC` and `GLCD.SVC`. These lines load display drivers at startup. To start on the four-line LCD, remove those two lines in TED and keep `WELCOME`. Leave any other added commands in place.

### A different display at startup

Before changing the startup script for a graphics LCD, test the display with `con glcd` at the prompt. Continue only if the prompt appears on the graphics LCD. The following steps make Tecos start there every time.

1. Type `ted c:startup.cmd` to open the file in TED.
2. Insert `CON GLCD` on a line of its own before `WELCOME`.
3. Press `Ctrl+S` to save and `Ctrl+Q` to quit.
4. Type `type c:startup.cmd` and check the two lines.

```text
CON GLCD
WELCOME
```

Press RESET. The greeting and `A:WORK>` should appear on the graphics LCD.

For a VDP, test `con vdp 40` first, then use `CON VDP 40` in place of `CON GLCD`. To start on the four-line LCD again, remove the added line and save the file.

<a id="displays-and-loaded-services"></a>

## A MON-3 program

HELLO3 is an example on the starter card that uses the [MON3 service](../using/services.md#the-mon-3-monitor). It displays its output on the four-line LCD and the six digits on the TEC-1G.

Use the matrix keyboard and the four-line LCD for this example. Start at `A:WORK>` with STORE on B. Check that `dir hello3.*` finds no files on WORK. Copy the source from ASM and put STORE back on B.

```text
cd b:asm
copy b:hello3.asm a:
cd b:store
```

The output name `HELLO3.MN3` in the TAS command makes Tecos run the program with MON-3. Build the program, load the service and start the program.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board lcd 'cd b:asm' 'copy b:hello3.asm a:' 'cd b:store' 'tas hello3 hello3.mn3' 'mon3.svc' '@start hello3.mn3' $'@key \033' 'services' -->
```text
tas hello3 hello3.mn3
mon3.svc
hello3.mn3
```

The digits count up. Press a digit on the hexadecimal keypad to show its code on the two rightmost digits. Press `Esc` to return to the shell. Type `services` to confirm that MON3 is still in memory. `hello3.mn3` can run again without loading the service a second time.

## The prompt without the shell

The shell is a file called `SHELL.COM` on `SYSTEM`. The ROM contains a simpler prompt for use when the shell can't run. The `exit` command leaves the shell for the ROM prompt:

```text
exit
dir
```

![The ROM prompt refuses DIR, and starting the shell brings it back.](/images/sessions/shell-exit.svg)

The prompt looks the same, but `DIR?` shows that the shell's commands are unavailable. The ROM prompt can change drives and start programs by name. That is enough to start the shell again:

```text
c:shell.com
```

`dir` works once more. A question mark after `dir` or `copy` at an ordinary prompt usually means that the shell isn't running. Enter `c:shell.com` before trying other repairs.

Holding a key on the hex keypad through a reset also starts Tecos at the ROM prompt. This skips the startup script, which helps when a line in it stops the machine from starting properly.

## A card with no shell

If `SHELL.COM` is missing from `SYSTEM`, Tecos prints `Cannot run SHELL.COM` and starts Commander, which still gives access to the files. If Commander is missing too, the screen shows `Repair SYSTEM from B` and a repair command split across two rows. Type the command as one line at the ROM prompt, as shown below.

Practise this repair only on a spare starter card. Switch off, put the usual card aside and start the machine with the spare. First type `copy c:shell.com b:`. Check the copy with `dir b:shell.com` and compare the size with `dir c:shell.com`. Stop if the copy failed or the sizes differ. On the spare card only, delete the original.

```text
del c:shell.com
```

Press `Enter` to confirm and reset the machine. `Cannot run SHELL.COM` appears briefly and Commander opens. Press `Fn+0` to leave it. Tecos returns to the ROM prompt, where `copy` isn't available.

The shell can run a single command and finish. The command follows the shell's name:

```text
b:shell.com copy b:shell.com c:
```

Check that the destination is `C:SHELL.COM` and the byte count matches the copy on B. Start it with `c:shell.com` and check that `dir` works. Then remove the spare copy with `del b:shell.com` and reset the machine to check that it starts normally.

<a id="exercise"></a>

## Building two programs from a script

Return to the card used in Chapter 13 and check for `A:WORK>`. Use `dir samp*.asm` to check that both source files are there. Create `BOTH.CMD` on WORK with these three lines.

```text
tas samp2 &samp2
pause
tas sample &sample
```

Save the script and enter `both` at the prompt.

The command `both` prints `Hello again from Tecos.` before the pause and `Hello from Tecos.` after it. Then rename `SAMP2.ASM` to `SAMP3.ASM` and run `both` again. The script stops with `cannot open file SAMP2.ASM` before it reaches the pause. Rename `SAMP3.ASM` to `SAMP2.ASM` to restore the original filename.
