# char.joy.normal

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/joy_normal.webp
- **Final size / format:** 900×1200 px, WebP with transparency

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Joy Ramos, 26, a Filipina sushi apprentice from Cebu: short black hair tied back under a white cotton head-wrap, warm brown skin, bright stubborn eyes, a white chef's jacket with the sleeves rolled up, a dark blue apron, a small old scar on one thumb. Pose and expression: standing straight, hands folded over her apron, a small determined smile.
```

### Notes

All poses of joy must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.joy.normal` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
