# bg.bridge

- **Kind:** bg
- **Status:** final
- **Current file:** bg/bridge.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Moriya Bridge in Fukagawa, Tokyo, five o'clock on a clear, very cold February evening: small, plain and loyal. A little humped wooden footbridge leads straight away from us between simple rails; its four posts have round bronze caps and the near right one carries a small name plate. Under it black canal water between stone walls, with a slope of dead winter grass at the near left where a person could kneel. At the right stands one street lamp, just lit, with a small white camera on an arm pointing at the bridge. Twenty steps beyond, on the left, is a low tiled soba shop with its lattice window and doorway glowing, an indigo half-curtain and a round paper lantern; dark houses, a bare willow and telegraph wires on the right. The sky is deep blue going to dusty pink. The lamp warms the planks and nothing else.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.bridge` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
