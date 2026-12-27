# Tecos 0.1 library

Working outlines. The published Tecos and LIVE books remain in content. Starter 114 is the baseline for planning. Each release lesson needs a replay against the shipping card. Proposed exercises here are questions to test.

## Reading routes

- **My first evening with the machine.** [Using Tecos](using-tecos.md) takes a MON 3 programmer from a blank working volume to a program still there after restart. [Help](help.md) gives a short route back when a key or name slips away.
- **Looking after a project.** [The shell](shell.md) and [Commander](commander.md) approach the same files from the prompt and the two panes. [VOL](vol.md) covers the proposed volume utility. [Workbench](workbench.md) follows an image off the machine and back.
- **Working in BASIC.** [BASIC](basic.md) carries a listing through successive runs. [BASC](basc.md) starts when someone else needs to run it as a command.
- **Working in assembly.** [TED](ted.md) and [TAS](tas.md) follow source through a separate edit and build. [LIVE](live.md) keeps the reader inside one project through a fault, repair and export with LIVEX.
- **Changing Tecos.** [Writing programs](system-programming.md) follows the caller. [Inside Tecos](internals.md) follows the same operations into the implementation. [Technical reference](reference.md) supplies exact contracts.

## Existing material

Review Tecos chapters 1–8 against the first two routes, 9–14 against the caller’s book and 15–29 against the internals book. Map appendices A–J to reference entries. Keep one authoritative table per interface. Link back to the first worked example. Retain the LIVE greeting sequence and recapture it on the common card.

## From outline to lesson

Use the progression in Glimmer’s *First Light*. Begin with a program the reader recognises. Make one change whose effect they can predict. Stop at the point where the prediction can be checked. Introduce the next idea when the result raises a question.

For each section, record the starting file, what the reader already knows, the question, the action and the evidence that settles it. Expand a difficult step into paragraph beats before drafting. For example, after saving TIMES, ask which copy changed. Locate the active volume, reopen the file, predict a single row and run it. The next paragraph earns its place by asking what survives a cold start.

## Illustrated editions

Use the Debug 80 and Glimmer figure generators as models for the existing Tecos and LIVE scripts. Collect the build, starting image, input sequence, display dimensions, cell data, cursor and selection for each plate. Keep the capture recipe with the figure. Generate the schematic from captured data. Put labels outside the display.

For a change of state, pair the last frame before the key with the first settled frame after it. Show the four-line LCD at the step where space affects the operation. Add a wider view when it changes what the reader can see. Mark hardware and emulator evidence separately. Check each sequence again from a fresh card before publication.
