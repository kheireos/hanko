# char.tsuji.sweat

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/tsuji_sweat.webp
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

Kohei Tsuji, 38, who runs a ski lodge's snowmobile tours and lives off his smile: a short, soft, round-shouldered man lost inside a padded bright-orange snowmobile suit two sizes too big and zipped to the chin, so that his outline is a bell with a head on top. An enormous brown fake-fur trapper hat with long ear flaps, a small weak chin, round cheeks, a wind-chapped pink nose, close-set anxious eyes, a thin hopeful moustache, a gap between his front teeth. Cream fleece lining shows at the collar and cuffs. His one prop is a smartphone in a plain black case. Dominant colour orange, supporting colour brown, accent cream. One ear flap has come untied and sticks straight up, like the ear of an alarmed dog; the other is still tied.
Pose and expression: both fat-sleeved arms are wrapped round the phone, muffling it against his chest, above y = 780 of 1200, as if it were a small animal trying to get out. The gap-toothed smile is still there but has gone square and stiff, sweat runs down his round cheeks, and his close-set eyes are looking down at the phone.
Consistency: the attached image (the new tsuji_normal) is Tsuji. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression. The one raised ear flap is deliberate.
```

### Notes

Reference: the new chars/tsuji_normal. One flap up, one tied. The phone is recognisable even though it is half hidden. Sweat drops lie on the skin, not in the air.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.tsuji.sweat` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
