# Working on HANKO!

How the project is built, checked and put online. To translate the game, start with [lang/README.md](../lang/README.md).

**Spoilers:** the story files, `design.md`, `voice-lines.md` and `asset-prompts.md` give away the cases. Play first.

The story files keep the numbers they were written under: `case7.ink` plays sixth and `case6.ink` plays seventh. `src/cases.ts` holds the order.

## Run it

You need [Node.js](https://nodejs.org) 22.18 or newer, 24, or 26.

```
npm install
npm run dev
```

Then open the address it prints (port 5174) on your phone or in a browser's mobile view. Add `?dev` to the URL for the dev helpers (`hankoDev.solve()` in the console plays the case through the real UI; the menu gains a "run knot" box).

**Notes while playing:** with `npm run dev`, a yellow tab sits on the edge of every screen. Tap it to write a note about that moment (slide it if it's in the way). Notes are filed in `feedback/notes.md`, each with its line and screen, and `feedback/places/` keeps the whole game as it stood. A phone that loses the connection keeps its notes and sends them later. The folder is not in git, and a build has none of this.

## Check it

```
npm test            # compiles and lints the story, plays all eight cases to the verdict, loses a
                    # trial and retries, and checks that every near miss costs nothing
npm run typecheck
npm run lint:story
npm run placeholders  # regenerate placeholder assets and prompt files
npm run prompts       # collect every asset prompt into docs/asset-prompts.md
npm run webp          # convert PNG art in the manifest to WebP (needs ffmpeg)
npm run licences      # write public/licences.txt: LICENSE and the notices of the voices, fonts and libraries
npm run site          # build site/: only the finished game, for a static host. Uploads nothing.
npm run seal-ids      # after adding a word, a clue, a person, a knot, a variable or a picture: number it for the save seals
npm run lang          # languages: how far along each is; `-- new es "Español"` starts one (lang/README.md)
node scripts/add-assets.mjs new.json   # add manifest entries (one asset per line)
node scripts/art/render.mjs bg.lobby   # redraw a background (--draft for a quick look; needs ffmpeg)
```

## Put it online

The game is a set of plain files: any static host will do. On GitHub Pages it puts itself online:

1. Fork this repository, or push it to one of your own.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. In **Actions**, open **Put the game online** and choose **Run workflow**. After that it runs by itself whenever `main` changes.

The workflow is `.github/workflows/pages.yml`. It checks the game first, so a broken script never goes online. For another host, run `npm run site` and upload the `site/` folder. Read the [licence](../LICENSE) first: the voices have terms of their own.

## Where things are

- `src/story/*.ink` — the script (Ink). Conventions at the top of `story.ink`.
- `src/cases.ts` — cases, evidence and people for the case file.
- `src/learn/vocab.ts` — every word the script can tag.
- `src/speakers.ts` — everyone who speaks: name, seal, portrait.
- `src/lang/` — the player's language; `lang/` — the translations and the guide for translators. In the code, every text the player reads goes through `t('…')`.
- `src/ui/` — dialogue box, court controls, case file, sticky notes, panels.
- `docs/design.md` — the design: rules, characters, Case 1's solution.
- `scripts/art/` — the renderer and the scene files behind the drawn backgrounds.
- `scripts/audio/` — the music, sound effects and voice generators (Python).

## Pictures

The courtroom, the lobby, the visiting room, the law office, the soba shop and its bridge, the snow yard, Kumo Mart, the Kiri room and the Kamo riverbank are built as small 3D sets and drawn by `scripts/art/trace.mjs`, a path tracer written for this game. It finishes each picture like a painted background: soft light, thin warm lines, a quiet area behind the character's head.

- `scripts/art/places/*.mjs`: one file per set. Several make more than one picture (`TIME=am|pm`, `VIEW=bench|witness|…`).
- `scripts/art/kit.mjs`: shared materials and furniture.
- `scripts/art/places.json`: every picture's id, settings and prompt.
- Court and the visiting room also have a foreground layer (`fg.*`), drawn over the character: the desks, the glass.

A picture takes one to three minutes. In the story, `@look x y` leans in towards a clue at that point of the picture, in per cent, and `@look face` moves in on whoever is on stage for one line. `#face:soft` at the end of a line of Haru's or Ollie's picks the photo on the slip. `@pose haru grade B+` is what Haru writes on the note she holds up. A pose that needs moving or scaling on a phone has a line in `src/ui/faces.ts`.

## Audio

Everything under `public/assets/music`, `sfx` and `voice` comes from four scripts:

- `scripts/audio/score/`: the 16 tracks, composed in code. `synth.py` is the instruments (our own synthesiser, plus orchestral notes from the soundfont), `band.py` the players, `courtroom.py`, `places.py` and `pursuit.py` the cues, `render.py` the mix. The score is one story: A4-C5-G4 is the seal's question, and only the last cross-examination of a case plays its answer in full. `loopStart`/`loopEnd` in the manifest mark the loop, which `src/audio.ts` uses, so the seam is sample-exact. Levelled to about -16 LUFS. The brief for each cue is in `prompts.json`.
- `scripts/audio/sfx.py`: the 24 effects are synthesised (modal impacts, filtered noise, a few soundfont notes). The gallery murmur is layered VOICEVOX whispers.
- `scripts/audio/voice.py`: the word recordings are VOICEVOX's 満別花丸 voice, as are Haru's lines, which `haru.py` directs one by one (`ban.py` does the same for Detective Ban, and `acting.py` for everyone else). The はしが trio and the Osaka and Kyoto words have their pitch set by hand, and every clip's pitch is measured afterwards (`voice-report.txt`).
- `scripts/audio/lines.py`: the spoken lines. The cast, each line's words as given to the engine, and the pitch of dialect words and of はし are all in it; `docs/voice-lines.md` lists the result. It compares what the engine is about to say with the kana on screen, records only what has changed, and `check_lines.py` measures the recordings. Run it after changing any Japanese line: a test fails until the recording matches.

To re-run them you need Python 3 with `numpy scipy mido praat-parselmouth`, ffmpeg, FluidSynth, `GeneralUser-GS.sf2` and the VOICEVOX engine (running on port 50021 for the voice and gallery). The scripts look for them in a `tools` folder beside the project, or wherever `HANKO_TOOLS` points.

## State of the assets

| Kind | State |
| --- | --- |
| Backgrounds | 22 pictures and layers drawn by our own renderer (see "Pictures"), 18 painted by an image model. All final. |
| Characters | 97 pictures, and 17 faces and cut-ins. All final. |
| Evidence | 46, final. |
| Music, sound, voice | 16 tracks, 24 effects, 68 words, 330 spoken lines. All final, all made on this computer. |

Every asset has its prompt next to it (`public/assets/**/*.prompt.md`), indexed in `public/assets/ASSETS.md` and collected in `docs/asset-prompts.md`.
