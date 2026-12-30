---
title: Programs and services
parent: Using Tecos
nav_order: 5
folio: 5
---

# 5. Programs and services

The command `con glcd` loads a small program from SYSTEM to control the graphics LCD. A program that controls a device is called a **driver**. The video display has its own driver, which Tecos loads the first time the VDP is selected.

When Help closes, the memory it occupied becomes available for another program. The display driver stays in memory so that the shell and other programs can continue to use the display. A program that stays in memory to provide a facility like this is called a **service**.

The letters after the dot in a filename indicate the **file type**. The Help program is stored as `HELP.COM`. The graphics LCD driver is stored as `GLCD.SVC`. The ending `.SVC` identifies a service file.

## Services on the card and in memory

The command `dir c:*.svc` lists the service files on SYSTEM. The starter card includes `GLCD.SVC`, `VDP.SVC` and `MON3.SVC` regardless of which displays are fitted. Press `Esc` to close the directory.

The command `services` lists the services in memory. On a fresh start with the built-in LCD, the prompt returns immediately. The list is empty because the Tecos ROM contains all the code needed for that display.

On a machine fitted with both larger displays, enter `con glcd`, then `con vdp 40`. The command `services` now lists both drivers.

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board both 'con glcd' 'services' 'con vdp 40' 'services' 'con lcd' 'services' -->
```text
VDP 3
GLCD 4
```

The most recently loaded service comes first. Tecos measures memory in units of 256 bytes called **pages**. The VDP driver takes three pages, or 768 bytes. The graphics LCD driver takes four pages, or 1,024 bytes.

Switching back to the built-in LCD with `con lcd` leaves both drivers in memory. The list from `services` stays the same.

## The MON-3 monitor

The TEC-1G normally comes with a monitor called MON-3. Programs written for it call routines in the MON-3 ROM to sound the beeper or write to the six digits. The Tecos ROM replaces the MON-3 ROM. The MON3 service provides many of the same routines so these programs can run under Tecos.

The MON3 service works with the four-line LCD. Check the list with `services`. If MON3 is present, leave it in place. Otherwise load it and check the list again.

```text
mon3.svc
services
```

<!-- Tecos 29ad356e, starter 196. node tools/capture.mjs --board lcd 'services' 'mon3.svc' 'services' 'unload' 'services' -->
The entry `MON3 12` means that MON3 occupies 12 pages, or 3,072 bytes. Other programs have 3,072 fewer bytes available until MON3 is unloaded. MON-3 programs have the file type `.MN3`. The service stays in memory between programs, so it only needs to be loaded once. [HELLO3](../shell/commands-scripts-and-recovery.md#a-mon-3-program) is an example of a MON-3 program.

The command `unload` removes the most recently loaded service. To remove MON3, first check that it heads the list. Enter `unload`, then `services` to confirm its removal. The file `MON3.SVC` remains on SYSTEM.

## Files of commands

A **script** is a text file containing a sequence of commands for the shell to carry out in order. Scripts have the type `.CMD`. At startup the shell reads a script called `STARTUP.CMD` on SYSTEM.

The command `type c:startup.cmd` displays the script. On a fresh starter card it contains one command, `WELCOME`, which displays the greeting. [Adding a line](../shell/commands-scripts-and-recovery.md#the-startup-script) containing `con glcd` before `WELCOME` moves the greeting to the graphics LCD.

## Running a file by name

The shell first checks for a built-in command such as `dir`. For a filename without a type, it tries the following types in order.

| Type | Example | Action |
| --- | --- | --- |
| `.COM` | `help.com` | Run a program |
| `.SVC` | `mon3.svc` | Load a service |
| `.MN3` | `hello3.mn3` | Run a MON-3 program using the MON3 service |
| `.CMD` | `start.cmd` | Read and run the commands in a text file |

For each of the first three types, Tecos looks on the current drive and then on SYSTEM. For a script it looks only on the current drive. An explicit drive letter limits the search to that drive.

For example, `help` at `A:WORK>` finds `HELP.COM` on SYSTEM. Typing `c:help.com` tells Tecos exactly which file to run.
