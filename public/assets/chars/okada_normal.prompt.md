# char.okada.normal

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/okada_normal.webp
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

Ms. Okada, 62, who founded a two-room law firm in Tokyo and has lost one case she never got over: short, square-shouldered and very upright, silver-grey hair cropped close like a cap and flattened by rain, a broad lined face with heavy eyelids, strong straight eyebrows that are still black, a wide mouth that rarely gives anything away. A long bottle-green raincoat, dark with rain across the shoulders, open over a plain charcoal dress with a high collar. Dominant colour bottle green, supporting colour charcoal, one small accent: round amber reading glasses hanging on a cord at her chest. A closed charcoal umbrella hooked over her left forearm, a few drops falling from its tip.
Pose and expression: she has just come through a door late at night and stopped. Weight on her back foot, her right hand still holding the edge of the open coat, her head level and her eyes lowered to something small in the viewer's hands: a pen she gave away nine years ago. Caught out, tender and tired, all at once, and trying to show only the last of them. The mouth is closed, one corner pulled in.
Her outline is a plain wide triangle, shoulders to hem, with the umbrella as its one sharp line.
```

### Notes

Reference: none for the design; chars/okami_normal.webp for line weight and size of head only. She is the firm's head and has been a voice on the phone for seven cases: this is the first time anyone sees her (Case 8, 5 February, 10:30 p.m., rain). She must not look like Mrs. Fujimura (okami) or Mrs. Kitano: no kimono, no bun, no apron. No pen in the picture.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.okada.normal` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
