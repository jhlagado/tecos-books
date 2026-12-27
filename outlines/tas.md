# Assembling with TAS

Turn a source file into a command on the machine.

## 1. What did TAS make?

- List ASM before and after `tas sample`. Run the result.
- Change one printable character. Predict the byte, rebuild and compare the two files at that offset.

## 2. Where does a label point?

- Trace a branch. Insert a byte between instruction and target and calculate the displacement again.
- Break the reference and repair the first diagnostic. Identify any stale COM before running.

## 3. Rebuild TAS

- Build in a scratch copy of the TAS source volume. Reassemble SAMPLE with the new tool and compare bytes and output.
