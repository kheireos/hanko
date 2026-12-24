# char.kirishima.bare

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/kirishima_bare.webp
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

Mr. Kirishima, 50, a court interpreter: tall and thin, silver hair parted precisely, a long lined face, an immaculate charcoal suit with a white shirt and a dark tie, a small court interpreter's badge on the lapel. Dominant colour charcoal, supporting colour silver.
Pose and expression: he has taken off his glasses. The frameless spectacles hang folded from the fingertips of one hand, raised to mid-chest against the dark jacket, the whole pair above y = 800 of 1200; the other hand holds his empty notepad against his chest, no longer at an exact angle, a little crooked. Without the lenses his face is suddenly a person's: deep-set tired eyes, red marks on both sides of his nose where the glasses sat, crow's feet, eyebrows drawn up in the middle. He looks straight at the viewer for the first time. His lips are parted, as if for once the sentence were his own.
Consistency: the attached image (the current kirishima_bare) is this picture already, right in everything but one thing. Change only the lowered arm: raise it so that the glasses hang in front of his chest, beside the notepad and not over it. Keep everything else exactly as it is.
```

### Notes

Reference: chars/kirishima_bare.webp, the picture to retouch. Transparent background: the grey vignette behind him in the reference is a fault, do not copy it. The eyes are the point: clearly larger, softer and older than in kirishima_normal. The glasses in his hand can be seen at phone size. No tears. Used in The First Word, from the line "Without them he looks like somebody."

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.kirishima.bare` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
