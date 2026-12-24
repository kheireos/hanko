# fg.visiting

- **Kind:** fg
- **Status:** final
- **Current file:** fg/visiting.webp
- **Final size / format:** 1080×1760 px, WebP with transparency

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Foreground layer for the visiting room, everything else transparent: the glass itself, as a wall between us and the person. Steel posts at both edges and a steel rail along the top; faint slanting reflections and the ghost of our own ceiling light across the pane, mostly see-through so the person shows behind it; a round steel plate of small speaking holes at chest height; and along the bottom our half of the pale counter.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `fg.visiting` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
