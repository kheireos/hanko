# bg.soba

- **Kind:** bg
- **Status:** final
- **Current file:** bg/soba.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Moriya Soba, a small family noodle shop by a canal in Fukagawa, Tokyo, just before nine on a February night, still open: home. Down the right side runs a long polished wooden counter with eight round stools in a row, the one nearest us with an indigo cushion; pots of chopsticks along it, stacked bowls and lacquer boxes on the shelf behind, blank wooden menu boards hanging from a beam, three round paper lamps glowing over it. At the far end an indigo curtain hangs in the kitchen doorway. At the back left is the sliding lattice front door with the blue night behind its paper and a small brass bell; beside it a row of coat hooks with three coats; at the near left a little table with somebody's bowl of soba still on it. Dark beams, warm plaster, a bare swept floor.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.soba` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
