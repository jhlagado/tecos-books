---
title: Programs and services
parent: Using Tecos
nav_order: 5
folio: 5
---

# 5. Programs and services

When you type `con glcd`, Tecos loads a small program from SYSTEM to control the graphics LCD. A program that controls a device like this is called a **driver**. The video display has its own driver, which Tecos loads when you first select the VDP.

Suppose you open Help on the graphics LCD. When you leave Help, Tecos can use the memory that Help occupied for the next program you run. It keeps the driver in memory so the shell and the next program can use the same display.

You can see the difference on the starter card. The letters after the dot in a filename tell you the **file type**. In `HELP.COM`, the type `.COM` tells Tecos that the file contains a program it can run. The graphics LCD driver is in `GLCD.SVC`. The type `.SVC` identifies a **service**, a program that stays in memory for other programs to use.

## Services on the card and in memory

Type `dir /w c:*.svc` to list the service files on SYSTEM. Look for `GLCD.SVC`, `VDP.SVC` and `MON3.SVC`. You’ll see the same files whatever display you have connected. If Tecos reported `GLCD unavailable` or `VDP unavailable` earlier, check that the corresponding driver file is here.

Now type `services` to see which services Tecos has loaded into memory. If you’ve used only the four-line LCD since switching on, you’ll probably see the prompt again straight away. The Tecos ROM already contains the code for that display.

If you have a graphics LCD, type `con glcd` and then `services`. Look for `GLCD 4`. If you have a video display, try `con vdp 40` and then `services`. On a machine where you’ve selected both displays in that order, you’ll see two entries.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board both 'con glcd' 'services' 'con vdp 40' 'services' 'con lcd' 'services' -->
```text
VDP 3
GLCD 4
```

The most recently loaded service comes first. Tecos measures memory in units of 256 bytes called **pages**. The VDP driver takes three pages, or 768 bytes. The graphics LCD driver takes four pages, or 1,024 bytes.

If you’d like to check, type `con lcd` and try `services` again. The list stays the same. Changing the display leaves the drivers in memory, ready for the next time you select either display. You can switch back to your preferred display now.

## The MON-3 monitor

The TEC-1G normally comes with a monitor called MON-3. Programs written for it can use routines in the MON-3 ROM to sound the beeper or write to the six digits. When you fit the Tecos ROM in its place, you can still run many of these programs. The MON3 service supplies the routines they need.

You can try this service with just the four-line LCD. Type `services` and check the list. If MON3 is already there, leave it in place. Otherwise enter these two commands.

```text
mon3.svc
services
```

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board lcd 'services' 'mon3.svc' 'services' 'unload' 'services' -->
The first entry should now read `MON3 12`. That’s 3,072 bytes less memory for other programs. A MON-3 program has the file type `.MN3`. Once you’ve loaded MON3 you can run several such programs in succession. Later you’ll [build and run HELLO3](../shell/04-chains-scripts-and-recovery.md#a-mon-3-program).

If you just loaded MON3 and it’s still first on the list, type `unload`. This command removes the most recently loaded service from memory. Type `services` to check that MON3 has gone. You can still find the file with `dir c:mon3.svc` and load it again whenever you need it.

## Files of commands

You can save a sequence of shell commands in a text file and run them together. A file like this is called a **script** and has the type `.CMD`. You’ve already used one. Each time you switch on the TEC-1G, the shell reads `STARTUP.CMD` on SYSTEM.

To read the file, enter `type c:startup.cmd`. On a fresh starter card it contains one command, `WELCOME`, which displays the greeting. If you add `con glcd` before `WELCOME`, the greeting will appear on the graphics LCD. Later you’ll use TED to [edit the startup script](../shell/04-chains-scripts-and-recovery.md#the-startup-script).

## Running a file by name

The shell first checks whether you’ve typed one of its own commands, such as `dir`. If you’ve given it a filename without a type, it tries the following types in order.

| Type | Example | Action |
| --- | --- | --- |
| `.COM` | `help.com` | Run a program |
| `.SVC` | `mon3.svc` | Load a service |
| `.MN3` | `hello3.mn3` | Run a MON-3 program using the MON3 service |
| `.CMD` | `start.cmd` | Read and run the commands in a text file |

For each of the first three types, Tecos looks on the current drive and then on SYSTEM. For a script it looks only on the current drive. If you give a drive letter, Tecos looks only on that drive.

For example, `help` at `A:WORK>` finds `HELP.COM` on SYSTEM. Typing `c:help.com` tells Tecos exactly which file to run.
