# bg.court

- **Kind:** bg
- **Status:** final
- **Current file:** bg/court.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Tokyo District Court, Pilot Courtroom 2, ten in the morning, seen whole from the public seats. A plain modern Japanese courtroom in pale oak: at the far end a long raised bench with three tall navy chairs, the wall behind it all narrow upright boards with a small door for the judges; the clerk's desk below; the prosecution's table on the left and the defence's on the right, facing each other; the witness stand in the middle, facing the bench; a low rail with a gate, then rows of navy seats at our feet. High windows on the left throw slanting morning sun across a blue-grey carpet. Flat ceiling panels of light. No flags, no gavel, no ornament: the room's only drama is how high the bench is. Small, orderly, watched.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.court` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
