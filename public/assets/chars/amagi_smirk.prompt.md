# char.amagi.smirk

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/amagi_smirk.webp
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
Pose and expression: privately amused. He has lifted the tied dictionary, spine up, and holds it in front of his mouth and chin like a hand over a laugh, so that only his eyes and the top of his nose show above it. The eyes are narrowed in enjoyment behind the glasses and one eyebrow is a few millimetres higher than the other. The other arm is still folded behind his back; the body is still perfectly straight.
Consistency: the attached image (the new amagi_normal) is Amagi. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: the new chars/amagi_normal. The mouth is fully hidden by the book, and you can still tell he is amused. The raised elbow makes a new outline. The book cover is blank.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.amagi.smirk` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
