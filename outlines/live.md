# LIVE · A program you can stop and change

Working outline for Tecos 0.1. Publication remains on hold. Retain the greeting and counter from the published LIVE lessons. Replace the old GREET.ENV session and dedicated test site throughout. Start on the common starter card in Workbench or on a TEC-1G with the matrix keyboard, four-line LCD and a second display for output.

**Reader** · Can launch a command and recognise a filename. Teach the Z80 instructions as each prediction requires them. A reader who already knows assembly can enter at the saved GREET checkpoint in chapter 3 after building it in chapter 2.

**Destination** · Make a small sign that prints a personalised greeting a chosen number of times. Trace a wrong count, repair it, preserve the change across a cold start and take the program into TAS. Use one project name throughout. Keep each known good pair together on a separate practice volume or card image.

**Voice and scale** · Write as a programmer sharing the bench. Ask for a prediction while the evidence is visible. Each numbered beat below gives one paragraph or action sequence. Lead with the decision, name the visible detail that settles it and give the next action only once the reader can explain it. Put key inventories in the reference.

## Part I · A program on the card

### 1 · Where does the letter come from?

**Entry** · Starter card with HELLO on ASM. Establish the difference between the two displays before asking anyone to interpret a stop.

#### 1.1 · A known result

1. From A, select ASM with `cd asm`. Locate HELLO.COM and HELLO.TBG with DIR. Run HELLO at the prompt and find the single A among the prompt characters.
2. Open `live hello`. Locate 0100h on the LCD with F2 if necessary. Identify the next instruction and leave the program stopped.
3. Use F1 and return to the same line. Show how to reach a function key on the matrix before the first step.

#### 1.2 · The byte that reaches the display

1. Predict A after `LD A,41`. Step with F7, inspect Registers with R and return to Code. Separate register A from the character it holds.
2. Follow the copy into E and the service number 2 into C. Step over CALL 0005. Look at the second display before stepping through RET.
3. Quit without changing HELLO. Return to WORK and check that GREET is unused. The next experiment needs its own name.

**Figures L1–2** · Pair the prompt after HELLO with the initial LCD. Then align the register cells before the call with the output after it. Mark E=41h and C=02h outside the grid. Check that only one new A appeared.

### 2 · A greeting of your own

**Entry** · A service call can print a byte. A sentence makes the cost of repeating that call obvious.

#### 2.1 · The smallest project

1. Open `live greet` on WORK. Accept creation. Identify the initial RET and explain where control returns.
2. Press E. Insert above RET with Ctrl+Enter. Try an out-of-range byte in a draft, inspect the reported line and cancel it. Locate the surviving RET.
3. Enter the message address in DE, function 09h in C and CALL 0005 ahead of RET. Add MSG after RET. Resolve the forward name before leaving the listing.

#### 2.2 · One complete line

1. Supply the complete tested listing at this point. MSG contains `Hello, Mark!` followed by 0Dh, 0Ah and 24h. Trace the last displayed character, the move to a new line and the dollar terminator separately.
2. Leave the Editor with Esc. Locate the unsaved star. Save with S, wait for completion and run through the call. Check one greeting and the new line.
3. Quit and run GREET from the prompt. Reopen with LIVE. Find MSG by name. Explain what each file contributed using these two launches.

**Figures L3–5** · Initial RET at 0100h beside the insertion point. Show the unresolved MSG use and its completed definition in separate four-row windows. Pair the saved title with DIR showing both files on WORK.

## Part II · Evidence from a stopped program

### 3 · Why does it print three times?

**Entry** · A saved, single greeting. Keep the printing instructions unchanged so each new line has one job.

#### 3.1 · A count that survives the call

1. Add LEFT as a byte initially zero. Initialise it to 03h at entry. Introduce parentheses through the difference between the address LEFT and the value stored there.
2. At AGAIN load the byte, test with OR A and branch to DONE on zero. Follow the message call with LD HL,LEFT, DEC (HL) and JR AGAIN. DONE labels RET.
3. Supply the complete second listing. Trace the paths for zero and one on paper before saving. Predict the number of visits to AGAIN for three greetings.

#### 3.2 · Four visits and three lines

1. Find AGAIN with F. Use P to show where execution is stopped. Reselect AGAIN and use F5 to reach it. Distinguish the selected line from the next instruction.
2. Toggle a breakpoint with Space. Resume to successive stops using the verified run sequence for the target build. Read LEFT in Memory each time and tally complete output lines.
3. At zero step through OR A and inspect Z before the branch. Remove the breakpoint and finish. Explain the extra visit from the order of the test and print.

**Figures L6–8** · Code window with cursor away from PC, then both at AGAIN. Four aligned observations of LEFT=03,02,01,00 and output totals 0,1,2,3. Last pair shows Z after OR A and the next PC at DONE after the taken branch. Derive addresses from the assembled listing.

### 4 · A wrong count

**Entry** · The four observations give a baseline for a fault the reader can reproduce.

#### 4.1 · Find the first difference

1. Duplicate DEC (HL) with whole-line selection, Ctrl+C and Ctrl+V. Set the initial count to four for this exercise. Save a practice copy first. Predict two lines instead of four.
2. Stop on the first pass before the decrements. Follow HL into Memory. Step the two instructions separately to see 04, 03 and 02 at the same address.
3. Explain why an odd starting count would miss zero. Keep the even test case until the extra instruction is gone.

#### 4.2 · A repair that holds

1. Delete the extra line with Ctrl+Y. Check the target of JR AGAIN after the code moves. Restore three and retest.
2. Test zero, one and three in turn. Record the expected output count for each before running. Save the three-line version and reopen it.

**Figures L9–10** · Two decrement lines with the selected one marked. Three memory crops aligned on LEFT. Caption each crop with the instruction just executed and retain the next PC.

### 5 · What survives a restart?

**Entry** · A saved baseline makes a temporary experiment reversible.

#### 5.1 · A change during a run

1. Stop at AGAIN after initialisation. Change LEFT from 03 to 01 in Memory. Predict the remaining output and finish.
2. Restart and watch the initialisation overwrite LEFT. Identify the instruction that decides the starting count.
3. Edit the initial value in the Editor. Restart before saving, then reload with L after confirming the saved baseline is safe. Compare the two counts.

#### 5.2 · Keeping a change to data

1. In Text change Mark to Mary. Keep the length fixed to isolate the changed byte. Enter the Editor from Code and inspect the RAM data question.
2. Keep the literal change, save and reopen. Run GREET from the prompt. Locate the new letter on the output display.
3. Put the refusal for changes to code or references alongside the data case. Trace which version would be restored before choosing an answer. Use a separate fixture for the refusal.

**Figures L11–12** · Text view centred on the final letter and the exact keep-data prompt. Draw three columns for running bytes, last accepted edit and saved pair. Fill them from the restart, reload and reopen observations.

## Part III · A project worth keeping

### 6 · Following a call of your own

**Entry** · A working loop. Separate the greeting routine so the reader can step inside code they own.

#### 6.1 · A named routine

1. Move the three output instructions to PRINT with a final RET. Replace the block in the loop with CALL PRINT. Give the complete revised listing and repeat the three-line check.
2. Find PRINT and follow its uses. Locate the instruction immediately after the call. Predict the return address from the listing.

#### 6.2 · Over, in and out

1. At CALL PRINT use F7. Record the next PC and one additional greeting.
2. On the next pass use F8. Read the saved return word in Stack and compare it with the prediction. Follow it into Code and retrace the inspection with Esc.
3. Use F6 to finish PRINT. Check PC and output against the earlier step over. Explain why a service call that waits for input needs a different test.

**Figures L13–14** · CALL, Stack and return site as three actual LCD states. Connect the low and high bytes to the address after CALL. Put the two routes to that address on a single execution diagram.

### 7 · From LIVE to assembly source and back

**Entry** · A saved GREET with names, a call and literal data. Each gives a separate check on the exported project.

#### 7.1 · A readable listing

1. Check for GREET.ASM before running `livex greet`. Preserve any existing listing. Inspect the export in TED.
2. Locate PRINT, LEFT and MSG. Compare LIVE hex with TAS dollar prefixes. Explain what a flattened listing can preserve using an included-file example in the margin.

#### 7.2 · An independent rebuild

1. Copy the exported source under a fresh stem on STORE. Assemble there with TAS and /C. Keep the original pair on WORK.
2. Run the new command, reopen its pair in LIVE and stop at PRINT. Compare the greeting, the three calls and the label. Inspect a retained comment.
3. Change the addressee and count independently. Cold boot and demonstrate the new version from STORE and the original from WORK. End with the two observed outputs.

**Figures L15–16** · Match one labelled instruction in LIVE to the exported TAS line. Show the final DIR on each drive and the corresponding output. Keep SYSTEM outside the project file groups.

## Reference and recovery

- **Which key now?** Group by listing, draft, stopped program, memory and question. Give one action, resulting state and escape route per row. Include find, completion, address and radix toggles.
- **Which copy is safe?** Begin with the visible symptom. Trace an unresolved name, abandoned edits, missing TBG, refused save and interrupted save. Identify the last intact pair before any destructive choice. Reopen the same stem for pending recovery. Leave temporary files alone.
- **Which limits apply?** Record measured project and display limits from the target build. Link the TAS syntax and Tecos service references at the first relevant example.

## Evidence before drafting

- Source checkpoints in order are HELLO, one greeting, counted greeting, faulty even count, repaired loop, changed text and factored PRINT. Assemble and replay each on a fresh card. Verify the run key at a breakpoint, forward references, save prompts and return behaviour before writing exact keystrokes.
- Current integrated LIVE uses Q to quit, F10 to restart, S to save and Y/N in several questions. The agreed design sets the release direction including F10 exit, Ctrl+F5 restart and deliberate Enter confirmation with Esc cancellation. Capture the shipping choices once implemented. Keep the two sets out of the same lesson.
- Use the Glimmer generator pattern in debug80-docs/scripts/generate-glimmer-diagrams.mjs and scripts/lib/figure.mjs. Feed cells, cursor, selection, PC, output and key sequence from the same replay. Preserve 20 × 4 spaces and clipping. Put annotations outside the screen, give each figure a text equivalent and check the LCD against hardware. Record GLCD and emulated VDP evidence separately.
- Recheck the published seven LIVE chapters against apps/live, its tests and the starter manifest. Keep old captures as historical evidence. No new screens, code examples or hardware results are certified by this outline.

## Starter 134 replay, 28 December 2026

I replayed chapters 1 to 6 on starter 134 (Tecos 42b5396d) with the matrix keyboard, the 20 × 4 LCD and the 40-column VDP. The saved pair from chapter 1 fed the later chapters. Every recorded screen matched the starter 133 replay. I also checked breakpoints saved with the project, reload, copy, cut, paste, Backspace on a listing line, the saved bytes and two cold reopens. The scripts and results are in studies/p11-books/evidence under the names ending in -134.
