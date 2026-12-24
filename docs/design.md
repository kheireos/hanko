# HANKO! — design

A comic courtroom mystery for phones held upright. You are Ollie Grant, an English barrister three weeks into Tokyo's (fictional) foreign-counsel pilot scheme. The testimony comes in Japanese. Your interpreter, Haru, gives you her English underneath. Cases turn on what the Japanese actually says, and over the game you learn to read more of it yourself.

The formula is the classic one of the genre: investigate, collect evidence, then cross-examine witnesses and catch the contradiction with the right piece of evidence. Cast, setting, look, UI and rules are original.

## The core idea: the translation is a hypothesis

Japanese often leaves out the subject, has no plurals, and uses one word where English needs two (or two where English uses one). An interpreter has to fill those gaps to make English. HANKO! puts the gaps on screen.

Four rules, never broken (from the advisor's first review):

1. **Neither the Japanese nor Haru is ever wrong.** Every gap is one English forced her to fill, and every fill is one a real interpreter would choose. The lie or the false assumption belongs to a witness or the prosecution.
2. **Show what she supplied.** A word English required but the Japanese doesn't contain is written in Haru's pink (`^He^` in a `#en:` tag). Players learn that pink words are guesses, and they can point at them.
3. **Teach before you test.** Every word a solution turns on is one of Haru's sticky notes, earned during the investigation and seen once in a harmless context. The test suite checks this for solo reads.
4. **Ambiguity is not a contradiction.** Pointing at a gap opens a line of questioning; only evidence closes it.

## Learning model

- Words are tagged in the script as `[reji]`. They are drawn as Japanese with a tiny gloss the first time, unless Haru is already translating the line.
- `@teach id` hands the player one of Haru's sticky notes (a word card in her handwriting, with audio). Taught words are highlighted wherever they appear. Tap any word for its note.
- Haru's translation under a line fades once every word in it is known and nothing else in it is untaught. Particles, です/でした, people's names, numbers and English don't count against a line. In court, statements always keep it.
- **Read it yourself** (`#read`): once per case from Case 2, at the case's emotional beat, one line is built only from earlier words. It fades once each of its words has had a single right answer, and the peek says "You read that yourself.". The night review is seeded so those words come up (`@review 4 okane`); a player who misses one simply keeps the translation. The lines are Kōta's 「おかねが ありませんでした。」, Haru's 「おきゃくさまは オリーさん！」, 「ほんまや。」, 「ぶぶづけは ありません。」, 「……おおきに、ひなちゃん。」 and 「つうやくは ありません。」. The test suite checks each one fades on the careful player's path.
- Spaced repetition (Leitner boxes) runs under the hood. A word is **known** at box 2: two right answers at least a minute apart. Only then does it lose its reading aid, and only then can Haru's translation fade from a line it's in. When it does fade she leaves "Tap to check".
- Three things answer a word:
  - **The night pop quiz** (`@mark id 1/0`) for this case's key words.
  - **The winning point in court** the next morning, on that same word. That's the second spaced answer, so each case's key word becomes known in its own case. It doesn't count if Haru's hint was used in that cross, and a wrong point never demotes a word.
  - **Haru's review** (`@review 4`), every night from Case 2 on, before the pop quiz. Four due words from earlier cases' notes, nearest to known first. Names and this case's own words are skipped, and the two wrong answers come from the same case, so they're plausible. A miss shows the right meaning and costs nothing. In Case 6, Hina runs it from Haru's pad.
- **Reuse.** Earlier words come back in later cases' scenes (never in statements, so puzzles don't move): Ban's onigiri, the まいりました bow, Hina's おかあさん.
- The end card shows **words known** out of words on notes.
- Measured on a full autoplay before the reviews and reuse: 0 of 63 words known at the end, and 45 of 56 words taught in Cases 1–6 never seen again after their case.
- **Solo reads** (`#solo`): Haru is away, so there is no translation, only the words on your notes. The line under the Japanese is Ollie's own guess, in his pencil blue. Each case builds towards one.

Case 1 teaches shapes and nouns: 12 words (レジ おかね セーフ レオ おにぎり かさ きんこ かんだ いえ ずっと あめ 矛盾). Later cases add verbs, politeness levels and then kanji.

## Courtroom rules (pilot court)

- **Credibility seals.** Five red 判 seals. A wrong stamp, point or presentation costs one. At zero the judge rules guilty, Haru says "That's not how this ends", and you go back to the start of that cross-examination with five seals.
- **Near misses are free.** If the player picks the right evidence on the wrong line, or the right line with the wrong evidence, the game nudges instead of penalising.
- **Cross-examination controls** (portrait, thumb zone): swipe or ‹ › between statements; **Ask** presses the witness; **Stamp** opens the evidence sheet with the statement pinned above it and needs a press-and-hold (a stray thumb never costs a seal); tap a word or one of Haru's pink words to **point** at it (the confirm box gives the meaning of a word already on the notes); **✎ Hint** is Haru's free sticky-note nudge. The Menu has **How to play**, which recaps all of this.
- A contradiction is shown with a big vermilion 矛盾 seal, not a shouted word bubble.

## Characters

- **Ollie Grant** (29): Manchester barrister. Earnest, quick, linguistically helpless at first. Never takes the stage: his face sits in the name plate.
- **Koharu "Haru" Ono** (19): student interpreter raised between Osaka and Leeds. Competent and proud of the interpreter's oath: in court she is "glass", literal and exact; outside she translates with flair. Ranks everything (onigiri, courtrooms, ties, Ollie). Carries a pad of neon sticky notes; the game's word cards are her notes. She has never been inside a courtroom before, so legal Japanese is as new to her as basic Japanese is to Ollie.
- **Prosecutor Seiji Amagi**: understands English perfectly and will not speak a word of it in a Japanese court. Will translate Ollie's question to a witness, with distaste, when justice needs it.
- **Judge Hanamura**: fond of proverbs, fonder of order. Japanese courts have no gavel.
- **Detective Mitsuko Ban**: always eating, unimpressed, honest.
- **Ms. Okada**: Ollie's boss, by phone. Seen for the first time in Case 8.

## Case 1: The Night Shift

Night clerk Leo Santos is charged with robbing Kumo Mart and striking the manager. The till's ¥280,000 is missing.

- **Truth:** the manager, Tanabe, came in at midnight to do the books. At 2:50 Leo did the routine till drop into the safe's slot (no code needed) and at 2:56 went into the walk-in cooler. Kanda, the assistant manager, who knows the safe code, had come in by the staff door out of the rain, taken one onigiri from the 2:00 delivery crate and waited in the stockroom. When Tanabe stepped out for a cigarette, Kanda emptied the safe; Tanabe came back and sat down (his last ledger entry is 3:00), and Kanda struck him from behind to get out and ran, leaving his umbrella. He told the police the safe only holds the float and offered to open it "after the trial".
- **Investigation:** police visiting room (Leo, the セーフ/"safe" mix-up), Kumo Mart (the player's first stamp, a free one: Ban says nobody has touched the till since three, and the end of the till roll is her own crisps at 10:14; a wrong pick teaches that in court a wrong stamp costs a seal. Her receipt reveals the till journal; the empty onigiri shelf teaches ありません), back corridor (wet umbrella, its name label under the police tag, the wrapper rolled up inside it; the delivery crate marked "5?"; the scanner log), back office (Haru labels the safe きんこ; the shift schedule; the ledger). Ollie and Haru agree to keep the safe secret: whoever took the money knows it was there.
- **Trial:**
  1. Ban: "At three, Leo was in the back office." Stamp: the scanner log (cooler, 2:56–3:07).
  2. Mrs. Sakai: 「レジから おかねを とって いました」, which Haru renders "^He^ was taking money out of the till". Point at the pink "He": she only saw a back. The defence presses its luck with the camera still, and the prosecution answers with the door camera: it *was* Leo.
  3. The judge asks who else could have been there: the umbrella. Haru runs for the weather report.
  4. Kanda, solo read: 「きんこに おかねは ありません」, "there's no money in the safe". Nobody has opened it since the robbery. Point at ありません. The court has the safe opened: empty. Then the journal (レジ → きんこ: the money went into the safe, and only the opening shift has the code) and the weather report (no rain for eight days, rain from 0:30), and in his revised testimony "at one I left my umbrella" or "home before two" against the wrapper printed 02:00, rolled up in his umbrella.

## Case 2: The Humble Verb (まいりました)

Nadia Haddad, a ceramics restorer from Kyoto, is accused of stealing the 200-year-old tea bowl of Kasumi-an, a ryokan in Hakone, the night before she was due to appraise it.

- **Language idea:** English has one "came". Japanese has three, and they say whose side the person is on: いらっしゃいました raises a guest up, まいりました lowers yourself and your own people, きました is plain. In court Haru can only say "came"; the player has to read the verb.
- **Truth:** in March the landlady's son Kōta sold the real bowl (gold repair line, as in a 1958 photograph) to a Tokyo dealer for ¥28,600,000 and put a copy (made at a Mashiko kiln, whose mark he smeared over with clay) in the box. His mother booked an appraisal to update the 1998 insurance (¥5,000,000). The night before, Kōta came up from Tokyo, laid Nadia's futon at 10 while she was in the outdoor bath (stamping the slip with his square seal, out of habit), and at 11 took the copy and threw it in the river. His mother saw him go in. She never lies outright; she lets people assume.
- **Investigation:** Nadia's notebook ("Crackle too even. No gold repair? Copy?"); arrival at the inn, where Haru introduces Ollie with 「べんごしの オリーが まいりました」 and Mr. Hoshi, a retired teacher, applauds; talking to him in the hub (required) teaches plain きました and that まいります serves for trains, the weather and one's own people, but never a guest; the front desk (はんこ, the square-seal slip); the landlady (insurance; 「むすこは とうきょうから まいりました」); Kōta, charming and broke; Haru's matcha parfait and a phone call to the dealer; the Kiri room (「おきゃくさまが この へやに いらっしゃいました」).
- **Trial:**
  1. The landlady: 「11じに へやに まいりました」, which Haru renders "At eleven, ^someone^ went into the room". Point at まいりました. Amagi objects that まいる serves for trains too; Ollie claims only what is airtight: never for a guest, least of all the one she called おきゃくさま. 「むすこが まいりました。」
  2. Kōta: "I came the next morning." Stamp the service slip: a square ふじむら seal at 10 p.m.
  3. Kōta: "It was the real thing, worth thirty million." Stamp Nadia's notebook (on that statement or on "the guest knew it was real"). He blurts 「2860まんえん」, then "thirty, at least". Recess: divers bring up the copy's shards (no gold line, a Mashiko kiln mark).
  4. Kōta: "She swapped it at nine; until that day the real one was always at the inn." Stamp the dealer's listing: sold in March.
  5. What links him to the sale? The insurance (only ever valued at five million) or the listing (no price shown; the dealer told only Haru). Kōta named the exact price; Amagi telephones the dealer and confirms it. He gives up: 「まいりました。」

## Case 3: One Long Thing (いっぽん)

Joy Ramos, a Filipina apprentice at Sushi Hamada, a ten-seat bar near Toyosu Market, is accused of striking her master and taking his two best knives.

- **Language idea:** Japanese counts things by shape: まい for flat things, ほん for long ones, ひき for small animals. English has no counting words, so Haru's court English says "two things", and the player reads the shape. At the market a whole tuna is counted like a log: いっぽん.
- **Truth:** the master owed the tuna middleman Kuroda ¥3,000,000 and was moving to a new supplier. At 11:00 he sent Joy over the bridge with two envelopes of payment; Marusan stamped her receipt at 11:35, and she walked back the long way. At midnight Kuroda carried a whole tuna in by the back door to shame him into paying. The master weighed it: ten kilos under the auction tag. Kuroda tore off the tag, struck him with his hand-hook (branded クロ), which skidded under the counter in the dark, and took the knives in his towel. A corner of the tag caught in the knife roll's ties.
- **Investigation:** Joy (envelopes, the master's bad back, knives counted ちょう in the kitchen), the shop (knife roll with a scrap of yellow plastic, the flounder tank, the hook, the tuna whose tag is torn off, the clinic card), the flower stall (Ollie buys 2ほん of roses wrapped in 2まい of paper), and Toyosu Market (Kuroda: 「まぐろ いっぽん 2おくえん」, one hook on his belt marked クロ).
- **Trial:**
  1. The florist: 「なにかを 2まい もって いました」, "She was carrying two ^things^"; Amagi says two knives. Point at まい. Then the receipt.
  2. The florist, midnight: someone carried いっぽん in, heavy, on a shoulder, and left with にほん. Stamp the tuna.
  3. Kuroda: "I left it outside the back door." Stamp the tuna (it was in the fridge), then the clinic card (the master can't lift ten kilos; Joy was at Marusan).
  4. Kuroda: "The two long things were my two hooks." Stamp the hook.
  5. What puts him beside the knives? The knife roll: the scrap matches the torn tag. 「……まいった。」

## Case 4: The Wrong Accent (ほんまや)

Ade Okafor, Lagos-born and Osaka-raised, the straight man of the manzai duo ひなたぼっこ, is accused of striking his partner Ryū with their own trophy in the dressing room of the Warai-za, Namba.

- **Language idea:** Osaka dialect comes in twins: ちゃう for ちがう, あかん for だめ, おおきに for ありがとう, ほんま for ほんとう. Anybody can learn the words. What gives an outsider away is the glue at the end of a sentence: Tokyo だ, Osaka や. Haru's court English flattens dialect, so the player has to listen to the Japanese. Haru turns out to be Osaka-born, and can do it; she just doesn't, in Tokyo.
- **Truth:** the Tokyo TV director Kanzaki takes ¥100,000 "fees" from young comics for TV slots. Ryū had collected twelve of the transfer slips in the duo's harisen and was going to the network. At 7:33, during the rival duo's set, Kanzaki left the lighting booth by the fire stairs, missing the 7:35 blackout cue, and struck Ryū. Seeing him fall he blurted, in the fake Osaka he puts on to be liked, 「ほんまだ、あかん！」. The stagehand Nishi, walking past, wrote the words down at 7:36. Ade came down the roof stairs at 7:40 and picked up the trophy.
- **Red herring:** Shiraishi, a sharp Yokohama manager, went into the dressing room at 7:20 to poach Ryū, left a note signed S, and lies about it. The stage video has her in the wings from 7:25.
- **Investigation:** Ade (あいかた, ちゃう, おおきに; the duo's harisen, where Ryū hides everything), the dressing room (trophy with a smudged third print, the S note), the harisen (the envelope), the stage (a manzai lesson: Haru plays the fool, the player answers なんでやねん; the missed cue on the cue sheet), Ban (on loan, living on takoyaki: ほんまや), Nishi (あかん; his memo), Kanzaki (「これ、めっちゃ うまいんだ！」: Osaka word, Tokyo glue) and Shiraishi. At night Haru teaches だ and や.
- **Trial:**
  1. Nishi heard 「ほんまだ、あかん！」 and calls it Osaka dialect. Point at だ: nobody raised in Osaka says ほんまだ.
  2. Shiraishi: "I never went into the dressing room." Stamp the S note. She is cleared by the video; from the gallery Kanzaki shouts 「あかんだろ！」.
  3. Kanzaki: "I didn't miss a single cue." Stamp the cue sheet. Pointing at his Tokyo glue here is a free nudge: glue proves an accent, not a blow.
  4. Kanzaki: 「ほんまだ！ うそ ちゃう！」. Pointing at だ alone is a free nudge ("half of Tokyo says it"); stamp Nishi's memo: the same words, the same voice.
  5. Why? The envelope. The lab matches his print on the trophy. 「……あかん。」「……いや。だめだ。」: the accent drops when the mask does.

## Case 5: The Last Guest (ぶぶづけ)

Sophie Laurent, a tea student from Lyon, is accused of striking her teacher, the proprietor ("Okaasan") of the Yūzuki tea house in Gion. Her fan was found by Okaasan's hand.

- **Language idea:** in Kyoto, kind words carry the meaning "go home". Offered ぶぶづけ (rice in tea) late in the evening, a guest thanks the host and leaves. Admired for his watch, he looks at the time. けっこう is "fine", which, offered something, means "no thanks". Haru's court English translates every word faithfully and so misses every meaning. Also: Kyoto glue どす, おこしやす, おかあさん, おちゃや, いけず.
- **Truth:** the Tokyo developer Sakaki heard every refusal as a yes. At 9:00 Okaasan offered ぶぶづけ to the room; Sophie bowed out at 9:05 and forgot her fan. Sakaki walked out with her on his phone, turned back, said yes please, and was served, impeccably. He left a new ¥10,000 note under his bowl; she carried bowl and money to the sink on a tray without touching either. She called his contract 「けっこうな おはなし」, admired his watch, and finally burned the contract and told him plainly to go. He grabbed her wrist; his watch strap broke; she fell against the brazier at 9:45. He moved Sophie's fan to her hand. Taxi from Shijō at 10:02.
- **Investigation:** Sophie (おかあさん, おちゃや), the tea room (fan, half-burnt contract, a gold link in the tatami), the kitchen (the unwashed bowl and the note, serial 0347), Mio, a Kagoshima apprentice learning Kyoto speech like Ollie learns Japanese (おこしやす; Ollie turns down a sweet with けっこうです; どす; "Okaasan never wears jewellery"), Ban (her landlady offered ぶぶづけ, she said yes, the landlady admired her watch, then changed the locks), and Sakaki (とけい; he tips Haru a new note, serial 0346). At night Haru teaches いけず.
- **Trial:**
  1. Mio: Okaasan offered Sophie ぶぶづけ, "so Sophie stayed". Point at ぶぶづけ. Amagi objects that it's a rakugo joke; Sophie: Okaasan did it to her in her first month, and explained.
  2. Who ate? (a single question). Mio is from Kagoshima, where offered food is eaten, and 「ぶぶづけは……だいすきどす」. Nobody accuses her (Amagi: 「こどもを せめる つもりは ありません」), but the court must ask who paid in cash. Stamp Haru's tip: 0346 and 0347, one bank pack, out of Sakaki's wallet. The bowl is a free nudge.
  3. Sakaki: "I gave Okaasan the money at 8:30. I left at nine. As I left, she admired my watch." He has an answer for the note, so only the watch breaks him. Point at とけい: nobody tells a man already in the doorway that it's late (Sophie, on a press: at 9:05 Okaasan said おおきに, nothing about watches).
  4. Did she agree to sell? (a single question, after Sakaki's 「けっこうな おはなしどすなあ」). Stamp the burnt contract.
  5. Sakaki: "My watch never leaves my wrist; I never touched her." Stamp the gold link: Sakaki boasted the jeweller counted twenty-two links for the insurance; Ban counts twenty-one. 長居は無用.
- **Revised from the review:** Mio is a short red herring that pays off Haru's tip, and the contract cross became a single question: three cross-examinations and two questions, not four cross-examinations.

## Case 7 on screen, `case6.ink`: Three Kinds of Hashi (はし)

Haru is the defendant. She read a seven-year-old's hiragana note, 「おかね、はしに かくしたよ」, as "bridge"; the police searched a canal; the money vanished; ¥200,000 turned up in her bag. The one case where Haru's reading is wrong, and the case asks whether a wrong reading is a lie (principle 1 still holds: "bridge" is the reading any interpreter would choose, and so did the detective).

- **Language idea:** Ollie's first kanji, learned by shape: 橋 (the tree 木: a wooden bridge), 端 (立, a person standing: the edge), 箸 (bamboo ⺮: chopsticks). Spoken, chopsticks fall (HA-shi) while bridge and edge both rise and part only at the next word; written in hiragana, nothing tells them apart. Ollie reads every testimony alone (#solo, "Your guess"); the court interpreter Kirishima translates only the defence's questions, and the answers to them, and adds words of his own that Haru notices from the dock.
- **Truth:** the masked robber was Mr. Ōta, a regular. Hina hid the takings in the chopstick drawer, ran out of the back and round past the bridge, came in the front crying, and wrote the note. Ōta came in the front as the "hero", minded the shop while everyone searched the canal, took the envelope, and planted ¥200,000 in Haru's bag, with his own chopstick sleeve caught in the bundle: Liam writes nicknames on regulars' sleeves, and his says 「はし」, for 端, the end seat. Haru searched the bridge alone until 1:20 a.m.
- **Investigation:** the visiting room (Haru's last lesson: the three kanji), Liam, the counter, the drawer (nicknamed sleeves), the bridge (canal camera), Hina (「おはしの ひきだしに かくしたの」), Ban (the cash and its sleeve; the hiding place was kept quiet), Ōta (「わたしは いつも カウンターの 端です」). Hina's napkin quiz.
- **Trial:**
  1. Kuze: the screen shows 「おかね、橋に かくしたよ」. Stamp Hina's note: it's hiragana, and the detective made Haru's guess. ("Normally? In a soba shop?")
  2. Ōta: four statements; press "the whole time at the end seat" and he adds 「お箸の ひきだしなんか、さわって いません」. Point at 箸: the kanji is the clerk's, but he said おはし, and nobody has said where it was hidden. (Kanda's きんこ, again.)
  3. Haru speaks for herself, in Japanese: 「まちがえました。でも、うそは ついて いません。」 Stamp the canal camera.
  4. Ōta: "I never touched the money." Stamp the cash. The sleeve says 「はし」: which はし? Ollie chooses 端, with a reason, and is right. 弘法にも筆の誤り.
- **Epilogue:** Amagi's first English of the season ("I would have said 'bridge' too"); Haru grades Ollie's きんこ an A; "We'll choose. That's what a partner's for."

## Story file conventions

See the header of `src/story/story.ink`. In short:

```
SPEAKER: text #id:c1.scene.001          every line has a unique id (lint)
SAKAI: [reji]から… #stmt #en:^He^ was…   a statement, with Haru's translation
KANDA: ぼくは [kinko]に… #stmt #solo #en:…  a solo read; #en is Ollie's guess
BAN: … #via                             spoken in Japanese, shown in English
+ [@next] / [@press] / [@present] / [@point] / [@hint]   cross-examination controls
+ Look: … / Talk: … / Move: …           investigation actions (drawn as a grid)
@teach kinko   @evidence journal   @cross Title   @stamp   @verdict notguilty   @end c1
```

The Ink variables `presented` and `pointed` are set by the UI before the matching choice is taken. `cred`, `stmt`, `stmts` and `checkpoint` drive the court. The case file lives in `evidence` and `profiles` (comma lists).

## Assets

Every asset is listed in `public/assets/manifest.json` with its prompt. `status` is `final`, `redo` (a file exists; `next` holds the prompt for its replacement) or `planned` (no file yet; the game shows `standIn`). Backgrounds are drawn by `scripts/art/` or painted by an image model, characters and evidence are from an image model, and all audio is made by `scripts/audio/`. The README describes each.

Backgrounds follow four rules: the month, the weather and the hour are decided before anything is drawn; the area behind the character's head stays quiet; what tells you where you are sits in the outer thirds; and two styles are never mixed within one scene.

## Case 6 on screen, `case7.ink`: The Sound of Snow (キュッキュッ)

Callum Reid, a New Zealand ski instructor, is accused of taking a Niseko lodge's season takings, ¥3,000,000. His boot prints run from the broken office window to his cabin door.

- **Language idea:** sound words (擬音語). Japanese has one for nearly every noise, and each says what made it: カチャ is a key turning, ガシャン is glass, ドサッ is something heavy and soft landing. Snow underfoot says the temperature: キュッキュッ (a squeak) only below about minus ten, ザクザク (a crunch) when it's milder. Also ゆき, かぎ. Haru is now on the official register, and in court she translates every sound word as "a sound", so the Japanese carries the evidence.
- **Truth:** at 11:00 p.m., as the snow stopped, Tsuji (the owner's son-in-law, in debt from his snowmobile tours) opened the office with his own key and took the money. At 0:20 the cabin roof shed its snow and buried Callum's door. At 0:40, at −12°C, Tsuji put on Callum's ski boots from the drying room (heater off since eleven), broke the office window from the inside, climbed out, and walked to the cabin to leave prints going in. He found a wall of snow, climbed onto it, and went back by the packed path, which takes no prints. He put the boots back with the yard frozen in the treads. The novelist above the office heard every sound and filed them in the wrong chapters.
- **Cold open:** a black screen and four sound words, in the true order: カチャ, ドサッ, ガシャン, キュッキュッ. The whole case, before the player can read it.
- **Investigation:** the office (Ollie turns the lock: カチャ), the yard (Haru discovers squeaking snow; Mrs. Kitano: キュッキュッ below minus ten, ザクザク when it's warm; Ban's photos of the glass and the prints; the roof drops on Ban: ドサッ), the drying room (Ollie reads カラム on the label; frozen snow in the treads), Mrs. Kitano (key list, weather log), Arai (writes in sound; ガシャン), Tsuji (his phone won't stop buzzing), Ban (on holiday; dug Callum out). Haru's sound-word quiz by the stove.
- **Trial:**
  1. Arai: "At eleven, a sound: the window broke!" Point at カチャ: small and metal (a latch, a key), never glass; the office door was found locked, so someone let themselves in. He heard ドサッ at 0:20 and ガシャン at 0:40, in other chapters.
  2. Who holds an office key? (a single question) Stamp the key list: Mrs. Kitano (making Ban ramen at eleven) and Tsuji.
  3. Tsuji: "Everything at eleven; I heard him run off, キュッキュッ." Point at キュッキュッ.
  4. Prove it (a single question): stamp the weather log. −4°C at eleven; −12°C at 0:40, when Tsuji says he was asleep.
  5. Tsuji: "At twenty to one, I saw him go into his cabin." Stamp Ban's photo: the last prints climb the drift that buried the door at 0:20.
  6. Who wore the boots? (a single question) Stamp the boots: frozen snow in the treads, put back indoors, where Callum never went again.
- **Epilogue:** なまら ありがとう; Arai's volume ten; Amagi will listen to every sound word from now on; Haru ranks the snow: "S. It squeaks."

## Case 8: The First Word (ごめんなさい), the finale

The pilot court's case number one, which Case 1 let slip in its first minute ("Case number *two*?").

- **Language idea:** English has one "sorry" for "I did it" and "how sad for you"; Japanese has two. All season Ollie has read Japanese that English lost. Here the court must read English that Japanese lost, written in katakana, and the player reads it for them. It turns on one small word, "your". Nobody was wrong: not the child, and not the constable.
- **The fall.** Nine years ago, on 20 August in Tsuruhashi, Osaka, Haru's grandmother fell down the stairs. Her lodger, Mr. Marsh from Hull, said to ten-year-old Haru: "I'm sorry about your grandma, love." A constable asked her what he was saying. She answered 「ごめんなさいって いうてはるよ」, and the record took it down as a confession. The constable had also written the English in katakana in his notebook.
- **The trial.** Okada defended Marsh, Hanamura sat on the bench and Kirishima interpreted. It was Amagi's first case. Marsh was convicted and deported. Grandma said from the start that she fell.
- **The page.** Anyone could read the constable's katakana. Everyone stopped at ソーリー, which in Japanese is only a word for apologising. Ollie reads it as English, which is why it has to be him.
- **Amagi.** At 26 he read the whole page, twice, and sent it to Kirishima, hoping to be told it was nothing. Kirishima answered with a written query: "The defendant's English says more than the Japanese in the statement. Please advise." He took it upstairs once, to the Chief Prosecutor of Osaka, Furuya, who sealed it "no action" the same afternoon. Amagi did not go up a second time.
- **Since then** he has not spoken English in a courtroom. He pressed for the pilot scheme, registered the Marsh case as its number one, and sends Okada every case whose Japanese troubles him. He is the "somebody who reads the files before I do".
- **Why now.** When the committee "stops calling it a pilot" at the end of the hashi case, the court gains the power to open another court's archive. Ollie's seven wins are what reopen case number one.
- **Not the judge, and not nobody.** Hanamura was on the bench and said nothing either.
- **Planted earlier:** the pen with the pink ink that a crying lady gave Haru (Case 2), Amagi's sorry that was "a lot older" than two days (Case 3), Grandma's lodger who "went back to his own country" (Case 4), the docket numbers in every trial.
