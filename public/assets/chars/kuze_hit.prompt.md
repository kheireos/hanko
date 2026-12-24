# char.kuze.hit

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/kuze_hit.webp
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

Detective Kuze, 45, Tokyo police: lean, grey crew cut, narrow eyes, a plain grey suit with a dark tie, a battered notebook. Dominant colour grey, supporting colour black.
Pose and expression: certainty, leaking. His hands have come out from behind his back: one holds the battered notebook open in front of him, the other has stopped halfway with a pencil. His head is bent to the page and his eyes are on it, not on the viewer: he has just reread his own handwriting and found the mistake. One eyebrow is higher than the other. His mouth is closed, a small, sour, crooked line with no teeth showing. His ears are red. His feet have not moved, and that costs him.
Consistency: the attached image (the current kuze_hit) is this picture already, right in everything but one thing. Change only the face: the eyes look down at the notebook, the mouth is closed with no teeth showing, and the ears are red. Keep everything else exactly as it is.
```

### Notes

Reference: chars/kuze_hit.webp, the picture to retouch. The pages of the notebook face him, so no writing is visible. Embarrassed, not angry and not beaten: he is an honest man who misread a word. No sweat drops. Used in Three Kinds of Hashi: "Normally, it's bridge."

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.kuze.hit` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
