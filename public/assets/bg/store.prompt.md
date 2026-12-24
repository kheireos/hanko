# bg.store

- **Kind:** bg
- **Status:** final
- **Current file:** bg/store.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Inside Kumo Mart, a small Tokyo convenience store of our own invention (light blue and white, a plain cloud for a badge), three o'clock on a wet afternoon in the June rains, closed for a police investigation. Grey-green daylight comes through the glass front; outside, rain falls on a shining street and hydrangeas in blue and violet press against the panes. The automatic doors are crossed with yellow and black tape. On the left, tall shelves of snacks and, facing us, a chilled case of rice balls: full on the top and bottom shelves, completely empty on the middle one, which has a yellow edge. On the right, the counter with the till, a small printer with a length of receipt paper hanging out of it, and a warm case of steamed buns; a cloud sign hangs over it and a camera dome sits in the ceiling. Clean pale tiles. Somebody's livelihood, interrupted.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.store` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
