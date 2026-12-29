---
title: Drives and user areas
parent: Tecos
nav_order: 35
nav_group: "Machine setup and exercises"
---

# 5. Drives and user areas

You can keep WORK on A: and use B: to read files on ASM. You’ll
change which volume B: refers to, then put STORE back on B:.

## Drive letters and volumes

A volume holds files on the card. A drive letter gives you a short
way to name the volume. On a fresh starter card, type `cd` to
list the volumes. Three of them have drive letters.

| Drive | Volume | Size | Contents at first use |
| --- | --- | --- | --- |
| A: | WORK | 2 MiB | Empty |
| B: | STORE | 2 MiB | Empty |
| C: | SYSTEM | 8 MiB | System programs and startup files |

The prompt gives you both the current drive and its volume.
At `A:WORK>`, a file name without a drive letter refers to WORK.
Type `B:` to make B the current drive. Type `A:` to come back.
A still refers to WORK and B to STORE.

## Changing a drive's volume

Start at `A:WORK>` and enter these commands one at a time.

```text
cd b:
cd b:asm
cd b:
dir b:sample.asm
cd b:store
```

The first `cd b:` tells you the name and size of STORE. `cd b:asm` assigns ASM to B: and the next `cd b:`
reports ASM. The prompt stays at `A:WORK>` throughout. The directory
listing shows the entry for SAMPLE.ASM on ASM. The last command
gives you access to STORE again. Its files stay on the card while
you use ASM.

With no drive letter, `cd asm` puts ASM on the current drive.
At `A:ASM>`, type `cd work` to get back to `A:WORK>`.

A and B each take a 2 MiB or 8 MiB volume. Each volume can have
only one drive letter at a time. If ASM is already on B, use
`type b:sample.asm` at the prompt on A. To move the assignment to A,
first put another volume on B. C always holds SYSTEM. Use `dir c:`
to see its files.

A command script needs its drive until it finishes reading the file.
An attempt to change that drive’s volume stops the script with
`Script drive in use`. See [The shell reference](../shell/05-reference.md)
for the command forms and messages.

## The drives after a reset

A reset can keep the assignments on A and B when Tecos recognises
the card and the selected volumes are still available. A power-on
start uses the defaults in the card header. Check with `cd` before
you write a file. [Chapter 8](08-commands-at-startup.md) explains
how the shell reads STARTUP.CMD on SYSTEM.

## User areas

A CP/M user area groups files on a volume. A program can select
which group it works with. The prompt always uses area 0. There’s no `USER`
command. If a program leaves a file in another area, the next
command at the prompt won’t find it there.

## Volume and file protection

A read-only volume protects all its files. The read-only attribute
on a single file protects that file against writing, renaming and
erasure. The system attribute affects the directory listing. A file
omitted from `DIR` because of that attribute is still accessible by
name in the same user area.

## Program lookup

Even with WORK empty, you can type `tas` at `A:WORK>`. The shell
checks its built-in commands first, then finds TAS.COM on SYSTEM. On a fresh card,
`C:TAS` selects that copy explicitly. `B:TAS` restricts the search
to the empty STORE volume.

For a bare name, Tecos looks for a COM program on the current drive
and then on SYSTEM. It repeats that order for SVC and then MN3.
Finally the shell looks for a CMD script on the current drive.
A program found on SYSTEM therefore takes precedence over a script
of the same name on WORK. If a program is found but can’t be loaded,
the search stops. [Appendix J](appendix-j-command-reference.md#drives-and-program-lookup)
covers explicit file types and resident services.

## Programs and resident services

A resident service stays in memory after the command that loaded it
has finished. Type `services` to see the newest service first and
its size in 256-byte pages. `unload` removes the newest one. Check
the name at the top before removing it.

On the starter card, STARTUP.CMD tries VDP.SVC and then GLCD.SVC
before running WELCOME. With neither display fitted, the ROM handles
the character LCD. The shell itself takes no resident pages.
`exit` returns to the ROM prompt with the services still in memory.
Type `C:SHELL.COM` there to start the shell again.

## A MON-3 session

Start on drive A with a fresh starter card. These commands assemble
HELLO3 on ASM, load the MON-3 service and run the program. The `.MN3`
file type tells the shell to run the program through MON-3.

```text
cd a:asm
tas hello3 hello3.mn3
mon3.svc
hello3
```

Watch the LCD and the digits. Press a key to see its code, then Esc
to return to Tecos. Type `services` to find MON3. It occupies 12
pages and stays available for another MON-3 program. If it’s the
newest service and you’ve finished with it, type `unload`. Type
`cd work` to put WORK back on A.
