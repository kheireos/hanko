# char.amagi.slam

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/amagi_slam.webp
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

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, tied shut crosswise with vermilion cord, like a parcel; the cord ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
Pose and expression: driving a point home. He leans in from the hips with his back still as straight as a ruler. One hand has just brought the tied dictionary down on its spine; the other palm is pressed flat beside it. Both rest on the same invisible level surface, three quarters of the way down the picture. The loose ends of the red cord are still in the air. His mouth is open in the middle of a word, his eyebrows are level and hard, his eyes are fixed on the viewer. Not smiling.
Framing: the bottom of the book and the bottom of the palm lie on one straight horizontal line at y = 885 of 1200, both between x = 290 and x = 620 of 900. Only his jacket is below that line. Do not draw the desk: the game puts it there.
Consistency: the attached image (the new amagi_normal) is Amagi. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: the new chars/amagi_normal. No desk painted. The bottom of the book and the bottom of the palm are on the same line, at y = 885, between x = 290 and x = 620, because files and a bundle cover both sides of his desk. Not smiling. Head no more than 10% larger than in amagi_normal. The heights are what we asked for, not what a tool will hit: the book came out about 100 px lower, so the game shows this pose a little smaller (`framing` in src/ui/faces.ts).

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.amagi.slam` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
