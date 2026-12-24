# char.ota.breakdown

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/ota_breakdown.webp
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

Mr. Ota, 55, a neighbourhood regular at a soba shop: stocky and pot-bellied, balding with a comb-over, thick dark eyebrows, ruddy cheeks, a brown zip-up golf jacket with cream stripes down the sleeves over a cream polo shirt, beige trousers with a brown belt.
Pose and expression: he has shrunk to the very end of the picture. He is squeezed against the right-hand edge, turned three-quarters towards the viewer, with about a third of his body cut off by that edge, as if he were trying to leave through it. His shoulders are rounded and his knees are together; both hands hold a rolled-up racing newspaper in front of his stomach, the way a scolded schoolboy holds his cap. The comb-over has fallen forward over his eyes, his jacket is zipped to the top, his eyes are down and his mouth is small. All the loudness has gone.
Framing: this one picture breaks the centring rule on purpose. The left half of the canvas is completely empty and transparent. The top of his head is about a third of the way down. The right-hand edge cuts him off in a clean straight line.
Consistency: the attached image (ota_normal) is Mr. Ota. Keep the same face, hair, clothes, line weight, shading and size of head.
```

### Notes

Reference: chars/ota_normal.webp and the current chars/ota_breakdown.webp. The left half of the canvas is empty. Cut off by the right edge only. No witness stand and no chair. No readable text on the newspaper.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.ota.breakdown` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
