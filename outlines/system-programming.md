# Writing programs for Tecos

For Z80 programmers writing a text-file reader.

## 1. A command that returns

- Assemble a complete program that prints one character and returns. Mark entry, stack and return path.
- Trace the character through BDOS. Name inputs and verify which registers survive.

## 2. Where does the record go?

- Pass a filename. Identify the file control block. Place the transfer buffer clear of the command tail. Open, read and close.
- Test empty and multi-record files. Put a marker across the 128-byte boundary. Separate text end from record exhaustion.

## 3. A useful failure

- Give the reader a missing file. Preserve the working drive and return a result. Chain a second command to check it. Extend to services once the need for persistent state arises.
