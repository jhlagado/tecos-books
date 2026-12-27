# TED replay list

Commands and screens in `content/ted/` that must be replayed once the `agreed-keys` build of `TED.COM` and the 0.1 shell commands (KD-546 to KD-552) land on a starter card.

## Commands to replay

| Page | Exact command | What must be observed |
| --- | --- | --- |
| `content/ted/01-find-the-change.md` | `cd` | Lists mounted volumes and drive assignments without needing `?` (KD-546) |
| `content/ted/01-find-the-change.md` | `copy b:sample.asm a:` and `copy b:digtone.inc a:` | Copies both files onto `A:WORK` using drive-only destination syntax and reports decimal byte counts (KD-548) |
| `content/ted/01-find-the-change.md` | `ted sample.asm`, `F1`, `Esc`, `Ctrl+F` `Hello` `Enter`, `Ctrl+F` `Down`, `Ctrl+Left`, `Ctrl+Right`, `Ctrl+Up`, `Ctrl+Down`, `Ctrl+G` `1` | Opens `SAMPLE.ASM` with `L1 C1`, `F1` help scrolls and returns unchanged, Find lands on `HELLO:` (`Found`) and `LCDTXT:`, horizontal scroll keeps line intact, `Ctrl+Left`/`Right` jump line ends, `Ctrl+Up`/`Down` page and `Ctrl+G` jumps to line 1 |
| `content/ted/02-keep-a-second-version.md` | `F10` / `Ctrl+Q` on modified buffer, then `Esc` | Shows `Save? Enter/N/Esc`, drains queued input and returns to editing with `Hello from WORK.` intact and `SAMPLE.ASM` unchanged on disk |
| `content/ted/02-keep-a-second-version.md` | `Ctrl+Shift+S` `SAMP2.ASM` `Enter` | Writes `SAMP2.ASM`, updates status row to `SAMP2.ASM`, shows `Saved` and leaves `SAMPLE.ASM` intact |
| `content/ted/02-keep-a-second-version.md` | `Ctrl+O` `Enter` | Prompt offers `SAMPLE.ASM` and flips back to its remembered cursor line. Repeating `Ctrl+O` `Enter` returns to `SAMP2.ASM` |
| `content/ted/02-keep-a-second-version.md` | `move oldname.asm newname.asm` | Renames on the same volume or copies and deletes across volumes (KD-549) |
| `content/ted/02-keep-a-second-version.md` | `del oldname.asm` | Names the file, requires a fresh `Enter` to delete or `Esc` to cancel and reports count deleted (KD-550) |
| `content/ted/03-a-diagnostic-with-an-address.md` | `F9` on `ldx de,HELLO` in `SAMP2.ASM` | Prompts `Build: SAMP2.ASM`, runs `TAS`, writes `TED.ERR` and reopens `SAMP2.ASM` with cursor on `ldx` and diagnostic on status row |
| `content/ted/03-a-diagnostic-with-an-address.md` | `F5` after restoring `ld de,HELLO` | Builds `SAMP2.COM` and `SAMP2.TBG`, clears `TED.ERR`, runs `SAMP2` printing `Hello from WORK.`, pauses for a key and returns to TED |
| `content/ted/03-a-diagnostic-with-an-address.md` | `Shift+arrows`, `Ctrl+A`, `Tab`, `Shift+Tab`, `Ctrl+R`, `Ctrl+C`, `Ctrl+X`, `Ctrl+V` | Reversed selection, two-space indent/outdent, exact-match replacement (`Replaced`) and clipboard round trip via `TED.CLP` (re-check against `C:CLIP.TXT` when KD-553 lands) |
| `content/ted/04-reference.md` | Filename containing `_` (for example `LIVE_DBG.ASM`) | Confirm whether `apps/ted/src/command.asm` (`comNchr`) is updated to accept `_` per KD-552 |

## Deferred figure recipes

These recipes wait until the `agreed-keys` build of `TED.COM` is installed on a starter card. Move each JSON into `figures/recipes/`, update the `starter` hash, run `TECOS=../tecos npm run figures` and embed the generated SVG in the corresponding chapter.

### `ted-find` (for `content/ted/01-find-the-change.md`)

```json
{
  "title": "Finding HELLO in SAMPLE.ASM on LCD and VDP",
  "sessions": [
    { "display": "lcd", "steps": [
      {"text":"cd b:asm\r","cycles":4000000},
      {"text":"copy b:sample.asm sample.asm\r","cycles":12000000},
      {"text":"ted sample.asm\r","cycles":20000000},
      {"text":"\u0006Hello\r","cycles":20000000},
      {"frame":"LCD after Ctrl+F Hello","expect":{"3":"Found"}}
    ] },
    { "display": "vdp40", "steps": [
      {"text":"cd b:asm\r","cycles":4000000},
      {"text":"copy b:sample.asm sample.asm\r","cycles":12000000},
      {"text":"ted sample.asm\r","cycles":20000000},
      {"text":"\u0006Hello\r","cycles":20000000},
      {"frame":"VDP after Ctrl+F Hello","expect":{"23":"Found"}}
    ] }
  ]
}
```

### `ted-quit-prompt` (for `content/ted/02-keep-a-second-version.md`)

```json
{
  "title": "Cancelling a quit on a modified buffer",
  "sessions": [
    { "display": "lcd", "steps": [
      {"text":"cd b:asm\r","cycles":4000000},
      {"text":"copy b:sample.asm sample.asm\r","cycles":12000000},
      {"text":"ted sample.asm\r","cycles":20000000},
      {"text":" ","cycles":4000000},
      {"text":"\u0011","cycles":4000000},
      {"frame":"Quit prompt","expect":{"3":"Save? Enter/N/Esc"}},
      {"text":"\u001b","cycles":4000000},
      {"frame":"After Esc","expect":{"3":"SAMPLE.ASM"}}
    ] }
  ]
}
```

### `ted-f9-error` (for `content/ted/03-a-diagnostic-with-an-address.md`)

```json
{
  "title": "Returning to a TAS diagnostic after F9",
  "sessions": [
    { "display": "vdp40", "steps": [
      {"text":"ted samp2.asm\r","cycles":20000000},
      {"matrix":[17,2],"cycles":4000000},
      {"text":"\r","cycles":60000000},
      {"frame":"Reopened at error","expect":{"23":"unknown instruction or directive"}}
    ] }
  ]
}
```
