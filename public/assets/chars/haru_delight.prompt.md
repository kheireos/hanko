# char.haru.delight

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/haru_delight.webp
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
Pose and expression: pure delight, for somebody else. She has just announced her friend's name to a whole room. One arm is thrown out to the side, open palm up, presenting him; her other fist is raised beside her cheek, squeezing a neon-pink sticky-note pad. She is up on her toes, so the lanyard has swung out to one side and the bob has flown back from her face. Eyes squeezed into happy curves, cheeks high, mouth wide open in the middle of a shout. No tears: this is triumph, not relief.
Consistency: the attached image (haru_normal) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

### Notes

Reference: chars/haru_normal.webp. The outstretched arm makes a wide sideways shape that no other Haru pose has; her whole hand stays inside the picture. The pad is blank. It must not look like haru_smile, where her hands are clasped and her eyes are wet. Used once, for the last line of the season: "Our interpreter is Ollie!"

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.haru.delight` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
