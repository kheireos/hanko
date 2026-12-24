# face.haru

- **Kind:** face
- **Status:** final
- **Current file:** faces/haru.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds, exactly as in her full portraits (chars/haru_normal.webp is the reference): a chin-length black bob held back on one side by a yellow hair clip, bright alert eyes, a grin mid-sentence, a cream cardigan over a navy-and-white striped top, the lanyard of an interpreter's ID card. Not a shrine maiden, no kimono: a modern student.
```

### Notes

Haru is the face of the game; she appears in the name plate whenever she speaks. A full-body portrait for the title screen would be a welcome extra.

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `face.haru` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
