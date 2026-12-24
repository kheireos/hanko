# char.kitano.normal

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/kitano_normal.webp
- **Final size / format:** 900×1200 px, WebP with transparency

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Setsuko Kitano, 68, owner of a family ski lodge in Hokkaido: small and sturdy, short permed grey hair, rosy wind-burnt cheeks, reading glasses on a chain, a hand-knitted Nordic-pattern cardigan over a turtleneck, an apron, and a single brass office key on a red cord round her neck. Pose and expression: arms folded, firm and kind; the face of someone who has run a lodge for forty years.
```

### Notes

All poses of kitano must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.kitano.normal` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
