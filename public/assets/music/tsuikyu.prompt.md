# music.tsuikyu

- **Kind:** music
- **Status:** final
- **Current file:** music/tsuikyu.mp3
- **Final size / format:** about 53.333 s placeholder (see the prompt for the real length), MP3 with loop points

## Prompt (paste this whole block)

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Closing in, 144 BPM, A minor with a menacing B flat, 32 bars after a 1-bar sting that lands on the wrong note (A, C, G sharp). A two-bar shamisen and guitar riff climbs one step every time it repeats; the lead joins over it; then a quiet, creeping passage; then a chromatic climb with taiko and ever-denser wooden clacks, and a dead stop with one clack. For the moment a witness's story starts to come apart.
```

## Acceptance checklist

- [ ] Loops without a click or gap; quotes the A-C-G motif
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `music.tsuikyu` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
