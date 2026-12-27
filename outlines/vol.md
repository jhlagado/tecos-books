# Managing volumes with VOL

0.1 target. Use disposable images throughout.

## 1. Is there space?

- Inspect the list with `vol`. Separate free space inside a volume from unallocated card space.
- Draw the starter 114 extent map. The first MiB cannot fit another 2 MiB volume. Check refusal before using a larger test image.

## 2. A project volume

- Create a default 2 MiB volume, select it with CD, copy a file and remount. Repeat with 8 MiB on each working drive.
- Rename the unmounted volume. Find the file under the new mapping.

## 3. Safe removal

- Check refusal for SYSTEM, mounted and non-empty volumes. Empty and unmount the scratch volume. Cancel, then confirm. Reboot and read neighbouring files.
