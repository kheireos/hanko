# char.kota.breakdown

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/kota_breakdown.webp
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

Kota Fujimura, 36, a Tokyo ramen chef and an innkeeper's son: tousled dyed-brown hair, a little stubble on his chin, a black T-shirt under an open short-sleeved shirt patterned in navy, red and cream, a navy half-apron tied with a red cloth belt, a white cotton towel round the back of his neck, a cheap black digital watch.
Pose and expression: the first proper bow of his life, seen from the front. He is bent forward from the hips at exactly the correct formal angle, back flat, both hands sliding down to rest flat on the fronts of his thighs, elbows in. We see the crown of his tousled hair, the line of his shoulders and, below the hair, his face tipped down: eyes shut, jaw clenched, the charming grin gone. The white towel hangs straight down from the back of his neck on both sides, like two plumb lines. A formal, painful, perfectly symmetrical shape, from a man who has always slouched.
Framing: because he is bowing, the top of his hair is about a quarter of the way down the picture. The size of the head is unchanged.
Consistency: the attached image (kota_normal) is Kota. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/kota_normal.webp and the current chars/kota_breakdown.webp. No hands in the hair. Symmetrical, and clearly a correct formal bow rather than a collapse. Top of the hair at y = 260 to 340. He is not smiling.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.kota.breakdown` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
