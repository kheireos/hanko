# face.ollie.sheet

- **Kind:** face
- **Status:** final
- **Current file:** faces/ollie_sheet.webp
- **Final size / format:** 1536×1024 px, WebP

## Prompt (paste this whole block)

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, flat cel shading with exactly one soft shadow tone, one soft neutral-warm key light from the upper left.
An expression sheet: a landscape 3:2 canvas divided evenly into three columns and two rows, giving six equal square cells. Each cell holds the same person's head and the tops of the shoulders, facing the viewer, the same size and in the same position in every cell, centred, with clear space above the hair, so that each cell can be cropped to a circle. One flat washi-cream background #f4ecdc across the whole sheet, with no lines, borders, captions or numbers between the cells.
These faces are shown very small, about the size of a fingernail: push each expression until it can be told apart at 44 pixels, using big clear shapes for the eyebrows, eyes and mouth. Same hair, same clothes, same line weight in all six.
No text, no logos, no watermark. Original character design.

Ollie Grant, 29, an English defence barrister from Manchester, three weeks into working in Tokyo: a long, bony, open face, fair freckled skin that blushes easily, clean-shaven, green eyes, short auburn hair pushed back off the forehead with one tuft that will not lie flat, ears that stick out slightly. A crumpled mid-blue suit, a white shirt with one collar point bent up, a loosened vermilion tie, a small round vermilion enamel lapel pin. The six expressions, left to right, top row then bottom row:
1. Earnest and alert, eyebrows slightly raised, a hopeful half-smile: his everyday face.
2. Certain: eyebrows down, eyes bright and fixed, the start of a grin. He has got it.
3. A wince: one eye screwed shut, teeth gritted, shoulders up round his ears.
4. Reading: squinting hard at something just below the viewer, a pencil behind one ear, lips pushed out as he sounds out a word.
5. Baffled: eyebrows at two different heights, mouth slightly open, blushing.
6. Quietly touched: a small, crooked, genuine smile, eyes down.
All six heads are the same man in the same clothes.
```

### Notes

Reference: none for the face; faces/haru.webp for line weight and scale. Six cells of 512x512; each head is the same size and in the same place in its cell. All six can be told apart at 44 px. Clean-shaven, fair and freckled, hair pushed back: cannot be mistaken for Leo. The pencil is in cell 4 only.

## Acceptance checklist

- [ ] Exactly 1536×1024 px
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `face.ollie.sheet` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
