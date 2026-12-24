# music.title

- **Kind:** music
- **Status:** final
- **Current file:** music/title.mp3
- **Final size / format:** about 55.652 s placeholder (see the prompt for the real length), MP3 with loop points

## Prompt (paste this whole block)

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Title theme, 138 BPM, C major with an A minor verse and a D major lift, 32 bars after a 2-bar intro. Intro: solo shamisen and koto ask the motif (A4 C5 G4), three office-stamp thumps answer, tom roll. Then straight into the chorus: a bright, slightly comic synth-lead hook over slap bass, four-on-the-floor kick, brass stabs, clean funk guitar and strings. Verse: shamisen with koto an octave down, thinner drums. Second chorus up a tone with a harmony lead. A call-and-answer turn between shamisen and koto brings it round. Proud, busy, a little ridiculous.
```

## Acceptance checklist

- [ ] Loops without a click or gap; quotes the A-C-G motif
- [ ] No watermark
- [ ] Licence recorded in the manifest `source` field

## When it is done

Save the file next to this one (replacing the current file), change `file` for `music.title` in `public/assets/manifest.json`, set `status` to `final`, delete any `redo`, `next` and `standIn` fields and fill in `source`. Then run `npm run webp` to convert PNGs.
