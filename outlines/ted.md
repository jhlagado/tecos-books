# Editing with TED

For a reader maintaining assembly source on the machine. The exercise ends when TAS assembles the file reopened from disk.

## 1. Find the change

- Open a working copy with `ted sample.asm`. Identify the output text and predict its effect.
- Move to a line longer than the LCD. Track the cursor and the first visible column separately.
  - Paragraph 1. Use a distinctive character near the right edge as a landmark.
  - Paragraph 2. Move past it and return to the line start. Check the text remains intact.
  - Figure strip. Three successive windows over one source line, with the common character aligned.

## 2. Keep a second version

- Change one printable character. Contrast the modified buffer with the saved copy by cancelling a quit.
- Save under a second 8.3 name. Check the active name before the next edit. Verify the Save As chord on the target build.
- Reopen both versions. Use the first differing line to identify each.

## 3. A diagnostic with an address

- Introduce one wrong mnemonic in the copy. Assemble it, locate the reported line and repair it.
- Rebuild and run. Match the changed output to the literal in the reopened file.
- Close with the measured file limit, selection and clipboard behaviour, failed-save recovery and a keyboard lookup. Test each against TED itself.
