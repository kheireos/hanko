# face.haru.sheet

- **Kind:** face
- **Status:** final
- **Current file:** faces/haru_sheet.webp
- **Final size / format:** 1536×1024 px, WebP

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, flat cel shading with exactly one soft shadow tone, one soft neutral-warm key light from the upper left.
An expression sheet: a landscape 3:2 canvas divided evenly into three columns and two rows, giving six equal square cells. Each cell holds the same person's head and the tops of the shoulders, facing the viewer, the same size and in the same position in every cell, centred, with clear space above the hair, so that each cell can be cropped to a circle. One flat washi-cream background #f4ecdc across the whole sheet, with no lines, borders, captions or numbers between the cells.
These faces are shown very small, about the size of a fingernail: push each expression until it can be told apart at 44 pixels, using big clear shapes for the eyebrows, eyes and mouth. Same hair, same clothes, same line weight in all six.
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card. The six expressions, left to right, top row then bottom row:
1. Mid-sentence grin, one eyebrow up, sure of herself: her everyday face.
2. Whispering a secret: one hand cupped beside her mouth, eyes slid towards the viewer, eyebrows raised.
3. "Glass": the working interpreter. All personality switched off: eyes half lowered and looking at nothing, eyebrows flat, mouth small and just open.
4. Outrage: eyebrows crushed together, mouth a wide open square, eyes blazing.
5. Delight: eyes squeezed into two happy arcs, huge open smile, shoulders up.
6. Soft: a small, real, unguarded smile, eyebrows relaxed, eyes warm.
Consistency: the attached image is Haru; all six heads are the same girl in the same clothes.
```

### Notes

Reference: chars/haru_normal.webp (design), faces/haru.webp (the first cell). Six cells of 512x512; each head is the same size and in the same place in its cell. Shrink the sheet until each cell is 44 px: all six can still be told apart. Cell 3 has no emotion at all, and cell 6 is clearly quieter than cell 5. Yellow clip on the same side in all six; no pink anywhere.

## Acceptance checklist

- [ ] Exactly 1536×1024 px
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `face.haru.sheet` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
