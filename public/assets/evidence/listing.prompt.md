# ev.listing

- **Kind:** evidence
- **Status:** final
- **Current file:** evidence/listing.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A smartphone showing an antiques dealer's web page: a photo of a rough tea bowl with a thin gold repair line running down from the rim, and a red SOLD banner across one corner. No other legible text and no price.
```

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] Reads clearly at 56 px; one object, centred
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `ev.listing` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
