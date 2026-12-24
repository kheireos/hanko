# char.hina.smile

- **Kind:** portrait
- **Status:** final
- **Current file:** chars/hina_smile.webp
- **Final size / format:** 900×1200 px, WebP with transparency

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Hina Byrne, 7, half-Irish half-Japanese: round face, reddish-brown hair in two short bunches, freckles, a too-big shop apron. Pose and expression: holding up a paper napkin with the single kanji 箸 drawn on it in huge, wobbly, child's strokes, gap-toothed grin, very proud. The kanji must be 箸 and clearly readable: it is the one exception to the no-text rule.
```

### Notes

All poses of hina must share the same design, scale and framing so swapping between them doesn't jump. A small child: her head sits lower in the frame than the adults'.

## Acceptance checklist

- [ ] Exactly 900×1200 px
- [ ] Transparent background; the same person, clothes and line work as in the character's other poses
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `char.hina.smile` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
