# face.haru.whisper

- **Kind:** face
- **Status:** final
- **Current file:** faces/haru_whisper.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Whispering a secret: one hand cupped beside her mouth, eyes slid towards the viewer, eyebrows raised. Cropped from cell 2 of face.haru.sheet.
```

### Notes

512×512 crop from the corresponding face.haru.sheet cell.

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `face.haru.whisper` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
