# music.investigation

- **Kind:** music
- **Status:** final
- **Current file:** music/investigation.mp3
- **Final size / format:** about 92.308 s placeholder (see the prompt for the real length), MP3 with loop points

## Prompt (paste this whole block)

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Investigation theme, 104 BPM swung, A Dorian, 40 bars after a 1-bar brush-and-shamisen pickup. A shamisen (the heroine's small agency) and a muted trumpet (the city) trade a curious tune built on the motif, over a walking double bass, brushed drums and electric piano. The last 8 bars drop both leads and leave bass, brushes and off-beat piano, so an hour of looking around never nags.
```

## Acceptance checklist

- [ ] Loops without a click or gap; quotes the A-C-G motif
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `music.investigation` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
