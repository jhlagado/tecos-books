---
title: I. The web page
parent: Tecos
nav_order: 109
nav_group: "Reference"
---

# Appendix I. The web page

<!-- Workbench a98f055, Tecos 414d3e41, starter 135. -->

## Workbench {#the-current-standalone-viewer}

Open [Workbench](https://workbench.tec-os.org/) and choose **Cards**.
Choose **New starter card** for a fresh copy of the current software.
To use a card you already have, click its name. You can inspect the
volumes, upload files and download them with the machine switched off.
Choose **Run in emulator** to start Tecos.

Choose **Card → Download Tecos ROM** for the supplied ROM as
`tecos.bin`. You can do this with no card open. The starter card has
the assembly source on [TECOS-SRC](27-build-the-rom-and-media.md).
To [try your own build](27-build-the-rom-and-media.md#try-the-change-in-workbench),
choose **Load ROM…** in the emulator. It runs on a copy of the card.
The download still gives you the supplied ROM.

On starter 135, A: and B: point to two empty volumes, WORK and STORE.
C: points to SYSTEM, which holds the shell and programs such as
`BASIC.COM`. Type `cd` to list the volumes. Look on BASIC for
`TIMES.BAS` and `BOUNCE.BAS` and on ASM for `HELLO3.ASM`.

[Build details](https://workbench.tec-os.org/build.json) identifies the
software on the site. Your own card may have older programs. Starting an older card keeps its existing programs. Tools you removed
stay off the card. You can keep that card and make a new starter card to try a
later release.

See [Using Tecos](../using/index.md) for a first session and the
[Workbench manual](../workbench/index.md) for the card library and
emulator controls.

## Controls and displayed state

On a first visit Workbench starts with a 40-column VDP display.
The screen follows the Tecos console. Try `con vdp 80` for a wider
screen or `con vdp 40` to return. The VDP also supports 32 columns.
The other displays are the graphics LCD (GLCD) and the four-line,
20-column LCD.

| Control | Effect |
| --- | --- |
| **Pause** | Stops the processor with the current session in memory. |
| **Run** | Resumes the paused session. |
| **Reset** | Restarts the machine with the same card and RAM contents. |
| **Power cycle** | Clears RAM and restarts with the same card. |
| **Change card** | Lets you choose another card or **Power off and take the card out**. |

Save and close open files before you restart or change cards. Reset
keeps RAM contents at the instant of reset, but Tecos clears its
cache as it starts. Wait for pending writes to finish first.

## Typing

Click the machine display before typing. Workbench sends key presses
and releases to the emulated keyboard matrix. Workbench ignores repeated presses from the browser. Release the key
and press it again to send another keystroke.
If a button, link or form field has focus, click back on the display.
The serial input has its own keyboard handling. Enter there sends a
carriage return.

On a touch screen use the on-screen modifiers and function keys.
In Commander, **Ctrl+F4** offers the selected name for editing.
**Shift+F4** gives you a blank name for a new file.

## Saving the card

**Saved** means Workbench has stored the card image in this browser.
A program may still have text in its editor or Tecos may have a write
pending in RAM. Neither appears in an exported image.

1. Save the file in the program and close it. Return to the Tecos prompt.
2. If Tecos reports **Write pending**, correct the cause and wait for
   **Cache clear**. Reopen the file and check the last change. Clearing
   the cache alone cannot tell you whether the program finished closing
   the file. If you see **Write error**, check what survived and save
   again from any copy you still have.
3. Wait for **Saved** in Workbench. Choose **Export image** to keep a
   copy outside the browser. The download takes the card name with an
   `.img` extension.

Workbench saves changes automatically after about two seconds. It keeps
up to three versions per card in the browser's `tecos-workbench` IndexedDB
database. Inserting the card starts a version. Further saves during that
run update it. Deleting the card removes its versions. Clearing site data
can remove the entire library.

When you change cards or take one out, Workbench tries to save first.
If saving fails, choose **Keep it in** to continue working or **Export
image** to rescue the current card bytes. **Discard unsaved changes**
loses changes since the last successful browser save. Exporting a card
while it is out of the machine gives you the last saved image.

To check a backup, choose **Cards**, then **Import image…** and select
the download. Workbench checks the card metadata and requires all the
bytes declared by the image. It ignores extra bytes beyond that length.
The imported copy gets its own entry. If **Practice** already exists,
look for **Practice 2**. Open that copy and check your file before
deleting anything.

## Importing a file safely

For a single file, take the card out of the emulator, open it in
**Cards** and select the destination volume. Choose **Upload…**.
Use a name with up to eight characters and an optional extension of up
to three characters. Uploads go to user 0. **Download** reads the file
in the user area shown in the listing.

| Transfer setting | When to use it |
| --- | --- |
| **text or binary, by file** | A mixed selection. Workbench treats `.COM`, `.SVC`, `.RTL` and `.BIN` as binary and examines the contents of other files. |
| **text** | Source or prose. Upload converts line endings to CR LF and pads with Ctrl+Z. Download converts line endings to LF. |
| **binary, as it is** | An exact copy, including any padding in the last record. |

Automatic detection accepts Ctrl+Z as the end of text only if every
following byte is `1Ah` or `00h`. Without Ctrl+Z it can strip trailing
zeroes from the last record unless that whole record is zero. Forced
text uses the full file when it cannot identify an end. Choose binary
whenever those last bytes matter.

Check the result for each name. If Workbench skips one file, it can
still accept the others in the same selection. Read-only files and volumes are protected.
Workbench prepares the accepted files together and saves the new image
before making it available. If preparation or saving fails, none of that
batch takes effect.

For an inserted card, Workbench needs the Tecos prompt and must be able
to read the current drive assignments. It cannot check the Tecos write
cache for you. Finish the writes first. A successful upload restarts
the machine. If the restart fails, inspect the volume before repeating
the upload. The files may already be there.

## Startup preparation

At power-on Workbench prepares a copy of the card. It looks for
`STARTUP.CMD` in user 0 on SYSTEM, normally C: and on older cards A:.
It adjusts the display commands for the selected screen.

| Screen | Required file | Command written |
| --- | --- | --- |
| VDP | `VDP.SVC` | `CON VDP 32`, `CON VDP 40` or `CON VDP 80` |
| GLCD | `GLCD.SVC` | `CON GLCD` |
| LCD | None | None. The ROM starts on the LCD. |

If you maintain your own startup file, put the shell and display
commands on separate lines. Put commands you want to keep below them.
The following rules explain what happens to an existing file.

* Workbench reads up to the first Ctrl+Z. It preserves comment lines
  beginning with `;` and lines beginning with a conditional `&`.
* A `!` separates commands unconditionally. An `&` separates them at
  the start or after a space, tab or separator. Inside a word it is
  ordinary text. A group of separators containing `!` is unconditional.
* Workbench leaves conditional chains and chains containing the shell
  intact, with two exceptions. It recognises the older `& :` form
  when rewriting commands. It also recognises a shell followed solely
  by unconditional display commands as a display template.
* On lines it can rewrite, Workbench keeps the first shell selection
  ahead of the new display command if `SHELL.COM` exists. It recognises
  `SHELL`, `SHELL.` and `SHELL.COM` with an optional `A:` or `C:`.
  It adds no shell selection to a card that had none.
* Workbench removes old display selections from those lines. It
  recognises `PICO`, `PICO40`, `PICO32`, `VDP` and `GLCD` with either
  `.SVC` or `.DRV`. It also recognises `CON` with `VDP`, `CRT`, `GLCD`,
  `LCD` or `UC1` and width commands for `PICO`, `VDP` or `CRT`.
  The device name can end in a colon. Matching ignores case.
* The remaining commands keep their order. The first runs
  unconditionally. Each later command keeps its preceding separator,
  with a legacy leading colon converted to `&`. Empty lines drop out.
  Workbench writes CR LF after each line and Ctrl+Z at the end.

## Preparation notices and protected cards

If the chosen service is missing or has an incompatible format, the
card boots with its existing startup file. Try the LCD or use a fresh
starter card to check the display. A protected card can start without a
write if the startup text already matches. If a change is needed and
the file or volume is read-only, or there is too little space, Workbench
reports the problem and keeps the original image. Export a backup before
changing protection or making space.

## Serving the page

The Tecos repository includes a separate development page. Its controls
and defaults differ from the public Workbench. To run it locally, follow
[Chapter 6](06-cards-on-the-pc.md) and prepare the ROM and media as in
[Chapter 27](27-build-the-rom-and-media.md). In the Tecos directory run

```sh
npm run web
npm start
```

Open `http://127.0.0.1:8765`. The local page comes from `web/dist`.
