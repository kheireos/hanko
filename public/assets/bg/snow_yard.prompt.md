# bg.snow_yard

- **Kind:** bg
- **Status:** final
- **Current file:** bg/snow_yard.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The yard of a small ski lodge in Hokkaido, half past three on a still January afternoon at twelve below, drawn so that it reads as a map of the crime. Left: the log end wall of the lodge, its eaves thick with snow and hung with icicles, one window lit and the next one, the office, smashed to a black hole with splinters round the frame, and the broken glass lying on top of the snow beneath it. Middle: a trench of a path shovelled through knee-deep powder, packed hard and blue with shadow. Right: a small staff cabin whose tin roof has let go of its snow, all of it heaped against the door. One line of boot prints leaves the office window, crosses the path and ends on the heap. Two birches, snow-loaded firs, a pale volcano far off. Low peach sun grazes the crests; everything else is blue and silent.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.snow_yard` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
