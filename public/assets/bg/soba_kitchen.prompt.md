# bg.soba_kitchen

- **Kind:** bg
- **Status:** final
- **Current file:** bg/soba_kitchen.webp
- **Final size / format:** 1080×1350 px, WebP

## Prompt (paste this whole block)

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The cramped kitchen of a soba shop: a big noodle-cutting board, a rolling pin, steaming pots, and a long wooden drawer pulled open, full of disposable chopsticks and a few lacquered pairs in paper sleeves with names written on them (no legible text). A back door to an alley.
```

## Acceptance checklist

- [ ] Exactly 1080×1350 px
- [ ] Middle third calm (a character stands there); no legible text anywhere
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `bg.soba_kitchen` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
