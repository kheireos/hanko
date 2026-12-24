# char.haru.grade

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/haru_grade.webp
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

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card.
Pose and expression: giving a mark out of ten. One arm is stretched straight out towards the viewer, holding up a single large square neon-pink sticky note, flat and square to the camera, like a judge holding up a score card. The note is completely blank, unwrinkled and evenly lit; only her thumb and one fingertip touch its bottom corner. Her other hand rests on her hip with a pen between the fingers. Head tilted a little, one eye closed as if measuring the viewer, mouth pressed into a line that is trying not to be a smile.
The note is the biggest shape in the upper right quarter of the picture and does not cover her face. It is the only pink thing in the picture.
Consistency: the attached image (haru_normal) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/haru_normal.webp. The note is blank, almost square to the camera (under 8 degrees of tilt), and at least 200 px wide. No finger crosses the middle of the note. Face fully visible. Report the four corner positions of the note in pixels, so the game can write on it.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.haru.grade` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
