# bg.cam_till

- **Kind:** bg
- **Status:** final
- **Current file:** bg/cam_till.webp
- **Final size / format:** 1080×1350 px, WebP

## Prompt (paste this whole block)

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

Security-camera view from high in a corner of a small Tokyo convenience store at night: the till counter below, rain streaking the front window, cold fluorescent light. At the register, seen from directly behind, a figure in a light-blue store uniform lifts a fold of banknotes out of the open cash drawer. Grainy, slightly fish-eyed CCTV look with a faint green tint and scan lines, but no on-screen text or timestamp.
```

## Acceptance checklist

- [ ] Exactly 1080×1350 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.cam_till` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
