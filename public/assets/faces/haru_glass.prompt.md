# face.haru.glass

- **Kind:** face
- **Status:** final
- **Current file:** faces/haru_glass.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Glass, the working interpreter: eyes half lowered and looking at nothing, eyebrows flat, mouth small and just open. Cropped from cell 3 of face.haru.sheet.
```

### Notes

512×512 crop from the corresponding face.haru.sheet cell.

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `face.haru.glass` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
