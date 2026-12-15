---
title: The two-file edition
parent: LIVE
nav_order: 8
nav_group: Reference
---

# 8. The two-file edition

Can you change the letter that HELLO prints, run it outside LIVE and open it again with your edit intact? Use a fresh copy of the two-file test card for this exercise. Keep the original card if you have work on it.

## A change you can see

At the SYSTEM prompt type `LIVE HELLO` and press Enter. The Debugger opens at `0100`. Look for `LD A,41`. The value 41 is the character code for A in hexadecimal.

1. Press **E** to enter the Editor. Press **Enter** to open the line.
2. Press **Backspace**, type **2** and check that you have `LD A,42`. Press **Enter** to accept it.
3. LIVE opens a blank line so you can keep typing. Leave it empty and press **Esc** once. You’re back in the Debugger. The asterisk tells you there’s work to save.
4. Press **S**. Wait for `Saving COM+TBG` to change to `Saved COM+TBG`. This can take several seconds.
5. Press **Q** and confirm with **Y**. At the prompt run `HELLO.COM`. Look for B on the console.

Enter `DIR HELLO.*`. HELLO.COM is the program you just ran. HELLO.TBG describes the program, including its labels, data and saved breakpoints. **Copy both files from the same save.** Leave temporary files alone while LIVE is open.

Enter `LIVE HELLO` again. If you see `LD A,42` at 0100, you’ve read your change back from disk.

## Stepping through HELLO

Press **F7** four times, pausing after each instruction. On the matrix keyboard use **Fn+7**. Watch the program counter as you go. The call to 0005 prints B and returns to 0108.

Leave `LD C,02` alone. The 02 tells Tecos to print a character. Changing it to 03 asks for a byte from the serial port, even if you’re using the VDP. If Workbench shows a serial input prompt, send one character there.

Move the cursor up a line. This moves the selection. The program will still continue from 0108. Press **P** to find the stopped instruction again.

## Keeping or abandoning an edit

From 0108 press Up four times to select `LD A,42` at 0100. Press E, Enter, Backspace and 1. Press Enter and Esc as before. Leave the asterisk on screen while you decide what to do.

| What you want to do | In the Debugger |
| --- | --- |
| Run again with the current edits | F10 then Y returns to the start and stops. F5 runs the program. |
| Keep the new version on disk | S saves both files. |
| Get the saved B version back | L then Y reloads both files. You lose every change since the last save. |
| Decide as you leave | Q offers to save outstanding changes. Y saves and quits, N discards them and Esc keeps you in LIVE. |

While you’re still typing a line, **Esc** cancels that draft. If you marked lines, Esc clears the selection. Esc from the listing returns to the Debugger.

If you see `N Retry Y lose edits` after a disk error, press **N** to retry with your work intact. **Y** abandons the session. After an interrupted save, reopen the same project on the original volume before copying files.

## Starting a project

Type `LIVE MARK` and answer **Y** to create it. If you enter just `LIVE`, the usage message asks for a project name. Leave out the angle brackets and the extension.

MARK starts with a single `RET` at 0100. You can already quit and run `MARK.COM`. It returns straight to the prompt. To add code, open MARK again, press E and use **Ctrl+Enter** to insert a line above RET. Try `NOP` and press Enter. If LIVE asks `End run? Y/N`, Y lets it move the following instructions and ends the paused run.

If you enter a jump such as `JR LOOP` and never define LOOP, LIVE will point to the problem when you try to leave. At `Lose all edits? Y/N`, press **N** to keep working. Correct the jump or define the missing name. **Y** reloads the saved project, losing even the valid changes you made since saving.

## Finding your way

Press **F1** for help with the current task. In a listing, use Left and Right to turn help pages and Esc to return. In the Editor, try F1 while an error is still visible.

In the Debugger, **Tab** and **Shift+Tab** cycle through Code, Registers, Names, Stack, Memory and Text. Their shortcuts are **C**, **R**, **N**, **K**, **M** and **T**. A shortcut can follow the selection. For example, select HL in Registers and press M to inspect the memory it points to. Another M follows the two bytes under the cursor as an address, low byte first. Esc retraces each jump.

Use **F** in the Debugger or **Ctrl+F** in the Editor to find a name or address. Type a prefix, use Up and Down to choose a match and press Enter. Esc cancels. After finding a name, use **Ctrl+Down** and **Ctrl+Up** in the listing to visit its references and definition. In Memory or Text, finding an address keeps you in that view.

LIVE reads `FACE` as a hexadecimal number. Use a name such as `FACE_` if you want a label. When typing an instruction, Tab and Shift+Tab cycle through completions. In the Editor listing, Ctrl+L shows or hides addresses.

## Taking assembly source away

To make an assembly file, start on the drive holding MARK.COM and MARK.TBG. Mount the ASM volume on C and run LIVE Export.

```text
CD C:ASM
C:LIVEX MARK
```

LIVEX writes MARK.ASM and leaves an existing source file alone. In the exported file, hexadecimal numbers have a dollar prefix. Comments recorded by TAS with `/C` can appear in this file even though the Code view omits them.

Keep SYSTEM on A. To assemble a separate copy, first check that the name COPY is free. Load the shell to copy the source, unload it and call TAS on drive C.

```text
SHELL.SVC
COPY MARK.ASM COPY.ASM
UNLOAD
C:TAS COPY.ASM /C
LIVE COPY
```

Look for the same opening instruction in COPY. Giving the source its own name protects MARK.TBG. Changing only the output COM name can overwrite MARK.TBG because TAS takes the metadata name from the source file.
