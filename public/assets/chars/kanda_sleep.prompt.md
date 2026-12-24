# char.kanda.sleep

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/kanda_sleep.webp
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

Kanda, 34, assistant manager of a convenience store: side-parted black hair, a friendly forgettable face, a light-blue polo shirt with a navy collar, red-and-white trim on the sleeves, a small white cloud emblem on the chest, a blank staff badge, dark trousers with a brown belt, a black watch.
Pose and expression: miming "I was asleep". His palms are pressed together and laid against one cheek like a pillow, and his head is tilted onto them. He has a sweet, sleepy smile, one eye peacefully closed, and the other eye half open, with the whole iris showing, checking whether you believe him.
Consistency: the attached image (the current kanda_sleep) is this picture already, right in everything but one thing. Change only the half-shut eye: open it until the whole iris shows. Keep everything else exactly as it is.
```

### Notes

Reference: chars/kanda_sleep.webp, the picture to retouch. The mime can be read without any words. The one open eye can be seen at phone size: it is the tell. No "Z" symbols or other marks.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.kanda.sleep` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
