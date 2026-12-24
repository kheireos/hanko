# voice.word.kyukkyu

- **Kind:** voice
- **Status:** final
- **Current file:** voice/word.kyukkyu.mp3
- **Final size / format:** one clip, MP3
- **Spoken text:** キュッキュッ

## Prompt (paste this whole block)

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the sound word clearly once, in two crisp beats, the way a Japanese speaker imitates very cold snow squeaking underfoot: キュッキュッ.
```

## Acceptance checklist

- [ ] Pronunciation checked by a native speaker
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `voice.word.kyukkyu` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
