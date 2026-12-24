# sfx.clack

- **Kind:** sfx
- **Status:** final
- **Current file:** sfx/clack.mp3
- **Final size / format:** about 1.84 s placeholder (see the prompt for the real length), MP3

## Prompt (paste this whole block)

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Two wooden clappers struck twice, soft then hard, 0.2 s apart, in a wooden hall: a stage announcing that something is about to begin. Opens each cross-examination.
```

## Acceptance checklist

- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `sfx.clack` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
