# bg.firm_day

- **Kind:** bg
- **Status:** final
- **Current file:** bg/firm_day.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The small law office of Okada & Partners in Tokyo, twenty to ten on a clear winter morning. On the left an oak bookcase packed with case files in navy, grey, cream and green, cardboard archive boxes on top, and Haru's little pink and yellow sticky notes along the shelf edges; on the right a wooden desk with a cream-shaded lamp, a telephone, a mug and piles of paper under a window with a slatted blind half drawn, pale tower blocks beyond. Between them, plain warm wall. A block of low sun lies on a worn rug with a blue border. Tidy enough, busy, short of money; today somebody is missing from it.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.firm_day` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
