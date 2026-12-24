# sfx.phone

- **Kind:** sfx
- **Status:** final
- **Current file:** sfx/phone.mp3
- **Final size / format:** about 0.8 s placeholder (see the prompt for the real length), MP3

## Prompt (paste this whole block)

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A mobile phone ringing twice, then picked up.
```

## Acceptance checklist

- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `sfx.phone` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
