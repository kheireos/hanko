# HANKO! in another language

The player is Ollie, an English lawyer who can't read Japanese. Everything he hears and thinks is
shown in the player's language; the Japanese stays Japanese, and so do its recordings, which work
with any language as they are.

## How to

You need [Node.js](https://nodejs.org) 22.18 or newer, 24, or 26. You don't need to know the code.

1. Fork the project on GitHub, clone your fork, and run `npm install` in its folder.
2. Start your language, with its code and its own name: `npm run lang -- new es "Español"`.
   That makes `lang/es/`, with every text of the game and an empty `"to"` for yours.
3. Translate, and look at it in the game as you go: `npm run dev`.
4. Run `npm run lang -- check es` until it finds nothing, and play the game through once.
5. Set `"ready": true` in `lang/es/about.json` and run `npm test`.
6. Commit `lang/es/` and publish your fork: see "Put it online" in
   [docs/development.md](../docs/development.md). Keep the credits and `licences.txt` as they
   are: the voices and fonts ask for them. This project doesn't take pull requests, so your
   version lives in your fork.

Only the files in your language's folder change. In the examples, put your own code for `es`.

```
npm run lang                        how far along each language is
npm run lang -- new es "Español"    starts a language
npm run lang -- check es            what is missing, out of date, too long, or would break the game
npm run lang -- update es           after the English changed: adds new texts, keeps yours
```

### The files

Fill in the `"to"` of each entry and leave the rest alone:

```json
"c1.x2.s3/en": {
 "en": "^He^ was taking money out of the register.",
 "who": "Mrs. Sakai",
 "ja": "レジから おかねを とって いました。",
 "note": "The answer to a puzzle. Needs a pink word: …",
 "to": "^Él^ estaba sacando dinero de la caja."
}
```

When the English of a line changes later, `update` keeps your translation and shows the old English
as `was`. Look at the line again, then delete `was`.

Start with `ui.json` and `words.json`, then the cases in the order they are played: 1, 2, 3, 4, 5,
7 (the snow), 6 (the three hashi), 8. Write your choices down in `lang/es/notes.md`.

With `npm run dev`, choose the language in Settings or add `?lang=es` to the address. Unfinished
languages show there, with English in the gaps, but never in the published game. Once a language is
`"ready"`, players find it in Settings, and a new player whose device uses it gets it by itself.

Some notes say "at most 9 letters": that label sits in a box that can't grow. `check` counts them.

`Test (Áççéñts)`, in the same list, is English with accents, a third longer. Plain English on a
screen there is a text the tool can't collect; text that spills is a box too small for a longer
language.

## Marks

| Mark | Meaning |
|---|---|
| `[okane]` | A Japanese word the player can tap. Keep it as it is; place it where your sentence needs it. |
| `^He^` | A pink word: one the translation had to add. Some are answers. Where the note says "needs a pink word", there must be exactly one; elsewhere leave the marks out if your sentence has no such word. |
| `「…」` | Japanese that is spoken aloud. Never change it. |
| `(…)` around a line | Whispered or thought. Keep the brackets. |
| `{n}`, `<b>` | Filled in or drawn by the game. Keep them. |
| `‹…›` | Yours to use: small text beside something in English, to say what it means (Case 8). |

## The rules of the puzzles

Haru may say what Japanese *has*. She never says what another language *lacks*: only what she can't
carry across.

- **Every case.** Grammatical gender must never reveal, or give away, a person the Japanese leaves
  open. "Someone", "thing" and "a sound" are vague on purpose: never more exact than the English.
- **Case 1.** One pink word gives the sentence a person. The Japanese never says who.
- **Case 2.** Three verbs, for guests and for one's own, all come out as the same plain "came".
  Nothing like "humbly" is ever added.
- **Case 3.** "Things" says nothing about shape. The Japanese does, and that is the answer.
- **Case 4.** Osaka dialect comes out in standard speech, with no accent of your own.
- **Case 5.** Kyoto politeness is translated word for word and never explained.
- **The three hashi** (`case6.json`). Ollie is alone. The small text is what he sees, hears and
  guesses, never a translation.
- **The snow** (`case7.json`). In court every sound word becomes "a sound".
- **Case 8.** The English words are the evidence, so they stay in English, with what they mean small
  beside them: `"I'm sorry about your grandma." ‹Siento lo de tu abuela.›` The page the court reads
  gets no translation. The word cards for ソーリー and ユア show both languages: that is where the
  player learns the answer.

**Don't touch:** the Japanese, the marks, Haru's letter grades, the first and last jokes about
"sorry" (`c1.open.004`–`005`, `c8.epi.020`–`022`), and anything that is a fact of the story: Ollie is
from Manchester, Mr. Marsh from Hull, Haru grew up in Leeds, Prosecutor Amagi understands English,
Nadia's notebook is in English, and Haru told Liam "bridge" in English.

**Do replace:** English sound words ("click", "bang", "thunk"), English proverbs that stand in for
Japanese ones, and puns on English words.

## Letters

The game's fonts have every letter of the languages of western and northern Europe, and Russian except
in the big titles. They lack some letters of Polish, Czech, Croatian, Hungarian, Romanian, Turkish and
Vietnamese, and all of Greek and other scripts. A missing letter comes from the device's own font:
everything can be read, but one word may mix two fonts. To avoid that, give your language other fonts
at the end of `src/styles.css`, keeping the game's own for the Japanese:

```css
:root:lang(pl) { --gothic: 'Segoe UI', Roboto, 'Helvetica Neue', 'Zen Kaku Gothic New', sans-serif; --mincho: Georgia, 'Shippori Mincho', serif; --pen: var(--gothic); }
```

A language written from right to left would need the screens mirrored, which nobody has done.

## Which languages

The eight cases work as they are where a plain "came", a plain "things" and a plain "a sound" are
natural. **French and German** are the easiest, because their sentences need a subject, so the pink
words come by themselves. **Spanish, Portuguese and Italian** work too, but the pink words must earn
their place: "estaba" could be I, he or she, so "él" adds something.

**Korean and Chinese need new puzzles, not a translation.** Both count with counting words (Case 3) and can
leave out the subject (Case 1). Korean verbs also show respect (Case 2) and Korean has as many sound
words as Japanese (the snow). Chinese readers know 橋, 端 and 箸 at sight (the three hashi). New puzzles
mean changing the story itself, in `src/story/`: `npm test` plays it through and says what broke, and
any new Japanese line needs a recording (see Audio in docs/development.md).
