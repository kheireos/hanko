# char.judge.normal

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/judge_normal.webp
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

Judge Hanamura, late 60s, who presides over a Tokyo court: a heavy, broad old man shaped like a mountain, with a big square face, long ear lobes, a small mole on one cheek, short swept-back white hair, and enormous bushy white eyebrows that do most of his talking. He wears a plain black Japanese judicial robe with very wide sleeves and a white inner collar. His one prop is a plain cream folding fan with gold outer ribs. Dominant colour black, supporting colour white, accent gold.
Pose and expression: seated upright and patient, seen from the waist up, the closed fan resting level across both hands at chest height. Calm, stern, listening; the eyebrows level and heavy.
Framing: the robe fills the bottom of the picture from side to side like the foot of a mountain. Both hands and the fan stay above y = 800 of 1200, in the upper two thirds of the picture, because the game draws his bench over the rest. Do not draw a chair, a bench or a desk.
Consistency: the attached image (the current judge_normal) is this picture already, right in everything but one thing. Change only the eyebrows: level and heavy, as bushy as before, lying straight across above the eyes and not slanting down towards the nose, so that he looks patient and serious and not angry. Keep everything else exactly as it is.
```

### Notes

Reference: chars/judge_normal.webp, the picture to retouch. The hands, the fan and the size of the figure do not change. Do this one before the other three judges, which copy this face.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.judge.normal` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
