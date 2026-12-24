# char.ban.lab

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/ban_lab.webp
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
Pose and expression: awake. She has straightened up out of her slouch, and for once her heavy eyelids are fully open: clear, level, dangerous eyes looking straight at the viewer. One hand holds up a single folded sheet of report paper between two fingers, blank side out. The other hand has forgotten what it was doing: a half-eaten cracker, lowered to hip height. Mouth closed. She is about to end someone's day with one sentence.
Consistency: the attached image (ban_normal) is Detective Ban. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/ban_normal.webp. The eyes are clearly wide open compared with ban_normal. Taller and straighter than ban_normal. The paper is blank. The cracker is lowered and not being eaten.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.ban.lab` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
