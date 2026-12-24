# ev.camera_front

- **Kind:** evidence
- **Status:** final
- **Current file:** evidence/camera_front.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed security-camera still with a white border: a front view through a shop door of a young man with curly black hair at a till, holding a thick fold of banknotes, face clearly visible.
```

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] Reads clearly at 56 px; one object, centred
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `ev.camera_front` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
