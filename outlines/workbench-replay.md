# Workbench replay list

Chapter 1 is drafted against Workbench c562e12 and Tecos cfadebec, public starter 128. I checked the local published build in desktop Chromium on 27 December 2026. The first visit made Starter card. New starter card added Starter card 2 alongside it. I found SAMPLE.ASM in ASM and returned to the running second card. Keys: TEC-1G appeared. CON LCD, DIR C:ZIP.COM, CON VDP and CON GLCD worked in sequence. ZIP.COM occupied 2,176 bytes. The personal-file, unsaved switch, phone and modifier cases and full F4 candidate replay remain open.

| Start | Steps | What to check |
| --- | --- | --- |
| Empty browser library | Open the public Workbench | The first starter card is created and runs. Record its name and where the prompt appears. |
| Library with a personal card and a distinct saved file | Save and return to the prompt. Open **Cards**, choose **New starter card** and note its name in **Emulator**. Open its **Card** page from **Cards**, choose **ASM** and find `SAMPLE.ASM`. Choose **Go to the emulator**. | A separate card runs, the named file is listed and returning to the emulator keeps the same card inserted. Switch back to the personal card and verify its saved file. On a disposable card also confirm the **Keep it in** route when switching is refused. |
| Fresh starter, desktop | Click the display with the prompt. Type `con lcd`, `dir c:zip.com`, `con vdp` and `con glcd`, pressing Enter after each. | The keyboard indicator reads **Keys: TEC-1G**. The prompt moves to each requested display, the folding headers identify the console and the LCD listing shows `ZIP.COM`. |
| Fresh starter, phone | Tap the display with the prompt and repeat the commands. Locate the touch keypad. | The phone keyboard sends text to Tecos. Record the folded layout and console badge. |
| Desktop and phone, after the first replay | Try the outline's held arrow, navigation keys, Mac Option, **Ctrl+Shift+S** in BASIC and **Ctrl+F5** / **Shift+F5** in Commander. On the phone, check one-shot modifiers and the **Commander keys** strip. | Record actual behaviour and intercepted chords before adding a modifier exercise. Treat physical matrix rollover as a separate check. |

The draft uses the card list to identify the image and the directory to identify a file introduced in starter 128. Workbench's per-card version field starts at 1 and tracks edits. It does not identify the starter recipe. The **Card** page lists and downloads files, so the lesson checks the presence of `SAMPLE.ASM` there.

Source references for replay are Workbench's `app/src/pages/EmulatorPage.tsx`, `app/src/pages/CardPage.tsx` and `app/src/cards/{commands.tsx,store.ts}`. Existing checks to consult include `starter-refresh-browser.test.mjs`, `console-follows-browser.test.mjs`, `web-touch.test.mjs` and `commander-keys-browser.test.mjs`. The outline's W1 and W2 figures await captured evidence.
