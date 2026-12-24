# sfx.stamp

- **Kind:** sfx
- **Status:** final
- **Current file:** sfx/stamp.mp3
- **Final size / format:** about 1.53 s placeholder (see the prompt for the real length), MP3

## Prompt (paste this whole block)

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A heavy wooden seal swung down onto paper on a desk, in step with the picture: 0.22 s of rising air, then the hit. A bright clack (1760 and 2640 Hz), a wooden body (220 and 330 Hz), a crisp paper slap and a short 55 Hz weight. Tuned to A so the rebuttal music can start on it. No ring, no reverb wash.
```

## Acceptance checklist

- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `sfx.stamp` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
