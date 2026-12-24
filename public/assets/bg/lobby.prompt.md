# bg.lobby

- **Kind:** bg
- **Status:** final
- **Current file:** bg/lobby.webp
- **Final size / format:** 1080×1760 px, WebP

## Prompt (also the description the scene file was built to)

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The defendants' lobby of a district court, 9:45 on a clear morning, any season: nerves. A corner of a plain modern hall seen at a slight angle. On the left a wall of tall oak-framed windows with pale office blocks across the street, and a long navy bench beneath them; in the corner a green pot plant; along the back wall oak panelling to waist height with bare plaster above, a second bench, a round clock at a quarter to ten, the oak door to the courtroom with a small blank sign over it, and at the right a white drinks machine lit from inside with rows of cans. Cool white sun comes in low from the left and lies across a polished stone floor in window-shaped bars. The middle of the wall is bare behind a head.
```

## Acceptance checklist

- [ ] Exactly 1080×1760 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.lobby` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
