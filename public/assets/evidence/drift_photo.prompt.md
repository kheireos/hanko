# ev.drift_photo

- **Kind:** evidence
- **Status:** final
- **Current file:** evidence/drift_photo.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed photograph with a white border: a line of ski-boot prints crossing deep snow to a small wooden cabin, the last two prints pressed into the slope of a big drift of fallen roof snow that completely buries the cabin's door; an inset close-up of one print shows a small fern-leaf mark in the heel.
```

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] Reads clearly at 56 px; one object, centred
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `ev.drift_photo` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
