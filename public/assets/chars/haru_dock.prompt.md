# char.haru.dock

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/haru_dock.webp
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

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. No lanyard, no ID card, no pen, no sticky notes: they have been taken from her. The cardigan is buttoned all the way up, and the second button from the top is in the wrong hole, so the neckline sits crooked.
Pose and expression: standing in the dock, about to speak for herself. Very straight and very still, feet together, both empty hands held flat one over the other in front of her, above y = 750 of 1200, exactly where she would normally hold her notepad. Chin level, looking directly at the viewer, not smiling and not crying: frightened, honest, and going to say it anyway. Her outline is narrow and closed, the opposite of her usual open elbows.
Consistency: the attached image (haru_sad) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/haru_sad.webp (she has no lanyard there). No lanyard, pen, notes or phone. She is not smiling, and there are no tears. The crooked button near her collar can be seen at phone size. The rail of the dock covers everything below about y = 800. Head the same size as in haru_sad and haru_normal. The heights are what we asked for, not what a tool will hit: her hands came out about 100 px lower, so the game shows this pose a little smaller (`framing` in src/ui/faces.ts).

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.haru.dock` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
