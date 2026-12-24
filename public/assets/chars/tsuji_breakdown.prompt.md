# char.tsuji.breakdown

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/tsuji_breakdown.webp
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

Kohei Tsuji, 38, who runs a ski lodge's snowmobile tours and lives off his smile: a short, soft, round-shouldered man lost inside a padded bright-orange snowmobile suit two sizes too big and zipped to the chin, so that his outline is a bell with a head on top. An enormous brown fake-fur trapper hat with long ear flaps, a small weak chin, round cheeks, a wind-chapped pink nose, close-set anxious eyes, a thin hopeful moustache, a gap between his front teeth. Cream fleece lining shows at the collar and cuffs. His one prop is a smartphone in a plain black case. Dominant colour orange, supporting colour brown, accent cream. The ear flaps have come untied.
Pose and expression: he can still hear his own footsteps. With both fists he has yanked the long ear flaps down and clamps them over his ears, dragging the hat down to his eyebrows. His shoulders are hunched up to meet his fists, his elbows stick straight out to the sides, his eyes are screwed shut and his mouth is a small, trembling, crooked line. He is listening, not shouting. The big orange suit has sagged round him as if someone had let the air out.
The phone is gone.
Consistency: the attached image (the current tsuji_breakdown) is this picture already, right in everything but one thing. Change only the top of the hat: take away the bow and the two folded-up flaps beside it, so that the crown is one plain, round dome of fur. The only flaps are the two he is holding down over his ears. Keep everything else exactly as it is.
```

### Notes

Reference: chars/tsuji_breakdown.webp, the picture to retouch. The flaps that were tied up in tsuji_normal are the ones in his hands now, so nothing is left on top. The face, the fists and the outline of the body do not change.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.tsuji.breakdown` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
