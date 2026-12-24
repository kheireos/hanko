# bg.kamo

- **Kind:** bg
- **Status:** final
- **Current file:** bg/kamo.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The bank of the Kamo river in Kyoto, nine o'clock on a clear November night. A wide gravel path with a stone kerb leads away from us; on the left a stone wall with the backs of old wooden tea houses above it, lattice windows glowing amber, round lamps hung out over the path; at the top left a maple leans in, its last leaves gone rust-brown in the dark, a few of them on the ground. On the right, dry grasses and the shallow river breaking the lights into strokes. Far off, a long low bridge with a row of lamps, low roofs, dark hills, and a small round moon up on the right with a soft halo. Cold air, quiet, a good place to be asked questions.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.kamo` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
