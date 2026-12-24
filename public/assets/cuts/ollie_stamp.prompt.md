# cut.ollie.stamp

- **Kind:** portrait
- **Status:** final
- **Current file:** cuts/ollie_stamp.webp
- **Final size / format:** 1200×675 px, WebP with transparency

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Hands: visible, complete, five fingers each, and doing something specific.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

The right forearm and fist of Ollie Grant, a young English barrister, driving a seal stamp down onto the page: a close-up action picture with no face in it. The arm comes in from the upper right corner and punches down towards the lower left. The fist grips a stout round wooden seal, as thick as a broom handle, with wet vermilion ink shining on its lower rim. The sleeve of a crumpled mid-blue suit has ridden up over a white shirt cuff; stuck to the cuff is one small, blank, neon-pink sticky note, its loose corner lifted by the wind. The end of a vermilion tie whips across behind the wrist. Fair, freckled skin; white knuckles; strong foreshortening, with the fist and the seal the largest things in the picture.
Framing: a wide 16:9 picture on a transparent background. The arm fills the picture from corner to corner and is cut off by the right-hand edge. This is the one picture in the set drawn from a dramatic angle.
Paint only the arm, the seal, the note and the tie end: no paper, no desk, no impact lines. The face of the seal is not visible and there is no writing anywhere.
```

### Notes

Reference: the new faces/ollie_sheet for the suit, cuff and tie. One arm and one hand with five fingers. No face, no text. Reads in under half a second at 375 px wide. The pink note is on the cuff (in case 1 Haru says "Hold out your sleeve").

## Acceptance checklist

- [ ] Exactly 1200×675 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `cut.ollie.stamp` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
