# sfx.dosa

- **Kind:** sfx
- **Status:** final
- **Current file:** sfx/dosa.mp3
- **Final size / format:** about 0.8 s placeholder (see the prompt for the real length), MP3

## Prompt (paste this whole block)

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A big mass of roof snow sliding off and landing with one heavy, soft, muffled thump.
```

## Acceptance checklist

- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `sfx.dosa` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
