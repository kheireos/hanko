# ev.constable

- **Kind:** evidence
- **Status:** final
- **Current file:** evidence/constable.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A policeman's dark blue spiral notebook, open at a lined page, with a yellow pencil lying across it. A small time note, 8/20 21:10, and under it five words of handwritten katakana, one to a line: アイム, ソーリー, アバウト, ユア, グランマ, and a small question mark.
```

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] Reads clearly at 56 px; one object, centred
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `ev.constable` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
