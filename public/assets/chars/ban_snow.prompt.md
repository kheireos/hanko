# char.ban.snow

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/ban_snow.webp
- **Final size / format:** 900×1200 px, WebP with transparency

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Detective Mitsuko Ban, mid-40s, Tokyo police: a messy low black ponytail with grey strands, a rumpled beige trench coat with snack packets sticking out of the big pockets, sleeves pushed up, a creased white shirt, a loosened red tie, dark trousers, a police ID card on a navy lanyard (no legible text). Dominant colour beige, supporting colour navy.
Pose and expression: a roof has just emptied itself on her. A thick, soft slab of snow sits on her head like a badly fitted hat, with a second heap on each shoulder, more in the open collar and in the coat pockets, and a few clumps stuck to her fringe. She has not moved. Her arms hang at her sides under the weight, except for one hand held up at chest height, carefully keeping a half-eaten rice ball clear of the snow. Heavy eyelids exactly half shut, flat mouth, one cheek full: she is still chewing.
Consistency: the attached image (ban_normal) is Detective Ban. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/ban_normal.webp. The snow is clean white with one pale blue-grey shadow tone and a readable outline, heaped, not sprinkled. The rice ball is untouched by it. Deadpan: no shivering, no steam, no comic veins. Her face is fully visible. Used once, in The Sound of Snow, just after ドサッ.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.ban.snow` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
