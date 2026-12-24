# sfx.shock

- **Kind:** sfx
- **Status:** final
- **Current file:** sfx/shock.mp3
- **Final size / format:** about 0.98 s placeholder (see the prompt for the real length), MP3

## Prompt (paste this whole block)

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

The floor drops: a two-note saw stab a tritone apart (C5 and F sharp 5) that dives an octave in 0.4 s, a hard FM metal hit on top and a 70 to 35 Hz drop underneath. Under one second. It plays into silence, just after the music is cut dead.
```

## Acceptance checklist

- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `sfx.shock` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
