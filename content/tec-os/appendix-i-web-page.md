---
title: I. The web page
parent: Tecos
nav_order: 109
nav_group: "Reference"
---

# Appendix I. The web page

## Workbench {#the-current-standalone-viewer}

Use [Workbench](https://workbench.tec-os.org/) to try a ROM on a copy
of your card. For the first session see [Using Tecos](../using/index.md).
The [Workbench section](../workbench/index.md) covers the card library,
keyboard, displays and file transfers.

For a physical board, [install Tecos on a TEC-1G](../workbench/04-install-tecos.md) using **Tecos ROM (.bin)** and **Starter card (.img)** on **Cards**. You can also choose **Card → Download Tecos ROM** for the supplied ROM as
`tecos.bin`. You can do this with no card open. The starter card has
the assembly source on [TECOS-SRC](27-build-the-rom-and-media.md).
To [try your own build](27-build-the-rom-and-media.md#try-the-change-in-workbench),
choose **Load ROM…** in the emulator. It runs on a copy of the card.
The download still gives you the supplied ROM.

[Build details](https://workbench.tec-os.org/build.json) identifies the
software supplied by the site. Starting an existing card keeps the
programs already on it.

## Controls and displayed state

The screen shows the active Tecos console. [Chapter 7](07-choose-a-console.md)
explains how to get the display back after a console change.

## Typing

See [The console and the keyboard](../workbench/01-which-machine-am-i-using.md#the-console-and-the-keyboard) for the keys to use in the emulator.

## Saving the card

**Saved** refers to the browser’s copy of the card. Save your text and
close the editor before exporting an image. If you see `Write pending`,
follow [Appendix D](appendix-d-error-messages.md#write-pending-cache-clear-and-write-error).

## Importing a file safely

An upload to the running machine restarts Tecos. Finish your work and
return to the prompt first. If the restart fails, check the destination
before you try the upload again.

## Startup preparation

At power-on Workbench prepares a copy of `STARTUP.CMD` on SYSTEM.
It replaces display commands with `CON VDP` and the selected width
or `CON GLCD`. The character LCD needs no display command. Keep
your display commands on separate lines above your own commands.
Workbench keeps the other commands in order and leaves conditional
chains intact, so a display command inside a chain may still run.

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
