# char.kanzaki.breakdown

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/kanzaki_breakdown.webp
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

Sho Kanzaki, 50, a Tokyo TV director: tanned, lean, greying hair normally slicked back, a short grey goatee, a crisp white shirt with the sleeves rolled up, navy trousers with a brown belt, a pastel-pink cardigan, sunglasses with a gold frame and wine-red lenses.
Pose and expression: the show is over. The arms that were always flung wide for applause are wrapped tightly round himself, and the pink cardigan is pulled round his shoulders like a blanket in a waiting room. The sunglasses dangle, folded, from two fingers. His slicked hair has fallen flat over his forehead and he looks ten years older. He faces the viewer, chin down, and for the first time his face does nothing at all: tired eyes, a plain, closed, ordinary mouth. No tears, no grimace.
His wrists are hidden inside the cardigan. Outline: one narrow closed column, the opposite of his open-armed greeting.
Consistency: the attached image (kanzaki_normal) is Kanzaki. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/kanzaki_beam.webp and chars/kanzaki_normal.webp. No hands in the hair and no gritted teeth. No wristwatch visible. Next to kanzaki_beam, the contrast between wide and narrow is obvious at a glance.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.kanzaki.breakdown` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
