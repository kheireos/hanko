# ev.hina_note

- **Kind:** evidence
- **Status:** final
- **Current file:** evidence/hina_note.webp
- **Final size / format:** 512×512 px, WebP

## Prompt (paste this whole block)

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A page torn from a restaurant order pad, slightly crumpled, with a seven-year-old's large, careful hiragana in pencil on two lines: 「おかね、」 on the first line and 「はしに かくしたよ。」 on the second, with はし underlined. It must read exactly that, clearly, in hiragana only (no kanji): this note is the clue of the case, so it is the one exception to the no-text rule. A tiny drawing of a smiling face in the corner. No other writing.
```

## Acceptance checklist

- [ ] Exactly 512×512 px
- [ ] Reads clearly at 56 px; one object, centred
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `ev.hina_note` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
