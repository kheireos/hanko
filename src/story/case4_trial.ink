// Case 4: The Wrong Accent — the trial.
// Cross 1 (the stagehand): the voice said 「ほんまだ、あかん！」. Point at だ: Osaka words with
// Tokyo glue. Nobody raised in Osaka says ほんまだ; it was someone doing an accent. Cross 2
// (Shiraishi, from Yokohama; the red herring): "I never went into the dressing room" vs her
// note on the mirror. She went in at 7:20, and the stage video has her in the wings from
// 7:25. Kanzaki, in the gallery, says ほんまだ. Cross 3 (Kanzaki): "I didn't miss a single
// cue" vs the cue sheet: the 7:35 blackout was missed. Cross 4 (Kanzaki): his own
// 「ほんまだ！」 matches the stagehand's memo, word for word: stamp the memo. Last: why? The
// transfer slips in Ryū's harisen; and the lab matches the smudged print on the trophy.

=== c4_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@day 8/3 8/4
@bg lobby
@music lobby
@card 4 August, 9:45 a.m. / Osaka District Court, defendant lobby
@show ade worried
ADE: I've played to four people in a typhoon. One was asleep. I'd give anything for that crowd now. #id:c4.court.001
OLLIE: Same rules as a bad gig. Find the one thing that works, and do it again. #id:c4.court.002
ADE: That's terrible advice. ...おおきに. #id:c4.court.003
HARU: Listen to the end of every line. Words can be borrowed. The glue is where you grew up. #id:c4.court.004
@bg court
@music kaitei
@hide
@card 4 August, 10:00 a.m. / Osaka District Court, Courtroom 2
@show judge normal
JUDGE: 「だい5ごう じけん。」 #id:c4.court.701 #en:Case number five.
JUDGE: The experiment has come to Osaka, Mr. Grant, and so have I. #id:c4.court.005 #via
@pose judge proverb
JUDGE: "Kyoto ruins itself on clothes; Osaka ruins itself on food," they say. I had takoyaki for breakfast. The court is in session for the trial of Ade Okafor, for assault. #id:c4.court.006 #via
@pose judge normal
@show amagi normal
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c4.court.007 #en:The prosecution is ready.
AMAGI: At 7:15 the defendant quarrelled with his partner. At 7:35 a stagehand heard a blow, and a voice in Osaka dialect. At 7:40 the defendant was found with the victim, his prints on the weapon. #id:c4.court.008 #via
AMAGI: The witness: Mr. Nishi, stagehand at the Warai-za. #id:c4.court.009 #via
-> c4_x1

// ------------------------------------------------------------------ cross 1: the stagehand
=== c4_x1 ===
~ checkpoint = -> c4_x1
~ stmts = 5
~ stmt = 1
@show nishi nervous
NISHI: Nishi Kenta. Stagehand. I was born in this city and I've never been in a court. Sorry. #id:c4.x1.001 #via
@music jinmon restart
@cross What I heard (Mr. Nishi)
HARU: (Osaka comes out of me plain. I'm not doing an accent in a courtroom. The dialect's in the Japanese.) #id:c4.x1.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: NISHI: 7じ 35ふんに、[gakuya]の まえを とおりました。 #stmt #id:c4.x1.s1 #en:At 7:35, I walked past the dressing room.
- 2: NISHI: なかで、ゴンって おおきな おとが しました。 #stmt #id:c4.x1.s2 #en:Inside, there was a loud thunk.
- 3: NISHI: こえが しました。「[honma][da]、[akan]！」 #stmt #id:c4.x1.s3 #en:Then a voice: "Really, this is bad!"
- 4: NISHI: おおさかべんでした。 #stmt #id:c4.x1.s4 #en:It was Osaka dialect.
- 5: NISHI: げいにんさんで、りゅうさんの ほかに おおさかの ひとは アデさんだけです。 #stmt #id:c4.x1.s5 #en:Of the comics, apart from Ryū-san, the only Osaka one is Ade-san.
}
+ [@prev]
  ~ stmt = stmt - 1
  -> st
+ [@next] -> next
+ [@press] -> press
+ [@present] -> present
+ [@point] -> point
+ [@hint] -> hint

= next
{
- stmt < stmts:
  ~ stmt = stmt + 1
  -> st
}
HARU: (Osaka dialect, he says. Osaka words, certainly. Listen to all of it, though.) #id:c4.x1.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: You're sure of the time? #id:c4.x1.010
  NISHI: Double Pocket's blackout was due at 7:35. I was hurrying to the wings to watch it. #id:c4.x1.011 #via
- 2:
  OLLIE: What kind of noise? And you didn't look in? #id:c4.x1.012
  NISHI: Heavy. But comics rehearse in there. Somebody gets hit with a fan every five minutes. I kept walking to the wings. I'll never forgive myself. #id:c4.x1.013 #via
- 3:
  OLLIE: Those exact words? #id:c4.x1.014
  NISHI: 「はい。ほんまだ、あかん。すぐ メモしました。」 #id:c4.x1.015 #en:Yes. "Really, this is bad." I wrote it down straight away.
- 4:
  OLLIE: Could it have been Ryū-san himself? #id:c4.x1.016
  NISHI: After a noise like that? He couldn't have said anything. #id:c4.x1.017 #via
- 5:
  OLLIE: You're from Osaka yourself. #id:c4.x1.018
  NISHI: Yes, sir, but I was the one walking past! The other acts are Tokyo people this month. And the TV people, and Shiraishi-san. #id:c4.x1.019 #via
}
-> st

= present
{
- stmt == 3 && presented == "cue_sheet":
  HARU: (That's about where somebody wasn't at 7:35. First: who was talking in that room? Listen to the words.) #id:c4.x1.020
  -> st
- stmt == 3 && presented == "memo":
  HARU: (That's his memo of these very words. Don't stamp them: read them.) #id:c4.x1.025
  -> st
- stmt == 4 && presented == "memo":
  HARU: (Close. But don't stamp his memo. Read the words he wrote down, on the line where he says them.) #id:c4.x1.026
  -> st
- stmt == 5 && presented == "note":
  HARU: (S, in Tokyo Japanese. Interesting, but it isn't a voice. What did the voice actually say?) #id:c4.x1.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c4.x1.022 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "da":
  {
  - hint == 0:
    @mark da 1
  }
  -> win
- stmt == 3 && (pointed == "honma" || pointed == "akan"):
  HARU: (ほんま, あかん: proper Osaka words. Anybody can learn the words. It's the glue between them that gives you away.) #id:c4.x1.023
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c4.x1.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (Detective Ban's one Osaka word: ほんまや. What did this voice put after ほんま?) #id:c4.x1.030
- else:
  HARU: (He says it was Osaka dialect. Find the words he heard, and check every bit of them, not just the Osaka ones.) #id:c4.x1.031
}
-> st

= win
@stamp
OLLIE: Mr. Nishi heard 「ほんまだ」. ほんま is Osaka. But だ is Tokyo. #id:c4.x1.040
OLLIE: Somebody raised in Osaka says ほんまや. Osaka words with Tokyo glue: that's not a man speaking his own dialect. That's somebody doing an accent. #id:c4.x1.041
@show ade grin
ADE: 「[honma][ya]。」 #id:c4.x1.042 #en:Really.
GALLERY: Ha! #id:c4.x1.043
@show nishi nervous
NISHI: 「……[honma][ya]。ほんまだ なんて、だれも いわへん。」 #id:c4.x1.044 #en:...It's true. Nobody here says ほんまだ.
HARU: (...So that was my stone.) #id:c4.x1.801
@show amagi hit
AMAGI: 「では、かんさいの ひとでは ない。」 #id:c4.x1.045 #en:Then it was not someone from Kansai.
AMAGI: Then someone from outside Kansai, putting the dialect on. Ms. Shiraishi of Yokohama was backstage, and the police are told she wanted Mr. Mochizuki for her own agency. The prosecution calls her. #id:c4.x1.046 #via
@endcross
-> c4_x2

// ------------------------------------------------------------------ cross 2: Shiraishi
=== c4_x2 ===
~ checkpoint = -> c4_x2
~ stmts = 5
~ stmt = 1
@show shiraishi normal
SHIRAISHI: Shiraishi Reika. I manage Double Pocket. I'm from Yokohama, and I'd like that on the record. #id:c4.x2.001 #via
@music jinmon restart
@cross Where I was (Ms. Shiraishi)
HARU: (Pure Tokyo Japanese. Sharp as a paper cut.) #id:c4.x2.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: SHIRAISHI: わたしは よこはま うまれです。 #stmt #id:c4.x2.s1 #en:I was born in Yokohama.
- 2: SHIRAISHI: おおさかべんは つかいません。 #stmt #id:c4.x2.s2 #en:I don't use Osaka dialect.
- 3: SHIRAISHI: 7じ 25ふんから [zutto] ぶたいの そでに いました。 #stmt #id:c4.x2.s3 #en:From 7:25 I was in the wings the whole time.
- 4: SHIRAISHI: [gakuya]には いって いません。 #stmt #id:c4.x2.s4 #en:I did not go into the dressing room.
- 5: SHIRAISHI: もちづきさんとは はなして いません。 #stmt #id:c4.x2.s5 #en:I did not speak to Mr. Mochizuki.
}
+ [@prev]
  ~ stmt = stmt - 1
  -> st
+ [@next] -> next
+ [@press] -> press
+ [@present] -> present
+ [@point] -> point
+ [@hint] -> hint

= next
{
- stmt < stmts:
  ~ stmt = stmt + 1
  -> st
}
HARU: (She's very sure of herself. "Bad luck," she told us, about other people's dressing rooms. Was she ever in that one?) #id:c4.x2.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Why does that matter? #id:c4.x2.010
  SHIRAISHI: Because you're looking for somebody faking Osaka, and I wouldn't be caught dead. #id:c4.x2.011 #via
- 2:
  OLLIE: Not even a word? #id:c4.x2.012
  SHIRAISHI: I work with Osaka comics every night, Mr. Grant. I know exactly how it's done. That's why I don't do it badly. #id:c4.x2.013 #via
- 3:
  OLLIE: Can anyone confirm that? #id:c4.x2.014
  SHIRAISHI: The theatre films every set. I'm in the wings with a clipboard, glaring at the booth. #id:c4.x2.015 #via
- 4:
  OLLIE: Not even before your set? #id:c4.x2.016
  SHIRAISHI: I told you. Bad luck. #id:c4.x2.017 #via
- 5:
  OLLIE: You knew him well? #id:c4.x2.018
  SHIRAISHI: Everyone knows Ryū. The best boke in Osaka, wasted on a two-man act. #id:c4.x2.019 #via
}
-> st

= present
{
- (stmt == 4 || stmt == 5) && presented == "note": -> win
- stmt == 3 && presented == "note":
  HARU: (The note was on the mirror, so S went into the room. But she only says where she was from 7:25. Where does she say she never went?) #id:c4.x2.020
  -> st
- stmt == 3 && presented == "cue_sheet":
  HARU: (The missed blackout is the booth's problem, not hers. She was complaining about it.) #id:c4.x2.021
  -> st
- presented == "envelope":
  HARU: (S Planning. S. But a letter isn't a person. First: was she ever in that room?) #id:c4.x2.701
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c4.x2.022 #via
}
-> penalty ->
-> st

= point
{
- stmt == 4 && pointed == "gakuya":
  HARU: (That's the lie. I'd bet my sticky notes on it. But a word won't prove it. Something from inside that room will.) #id:c4.x2.024
  -> st
}
JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c4.x2.023 #via
-> penalty ->
-> st

= hint
{
- stmt >= 4:
  HARU: (S, on the mirror, in neat Tokyo Japanese: "Let's talk later." Somebody signed S went into that room and wrote to Ryū.) #id:c4.x2.030
- else:
  HARU: (She says she never went near the dressing room. Do we have anything from inside it?) #id:c4.x2.031
}
-> st

= win
@stamp
OLLIE: A note on the dressing-room mirror, Ms. Shiraishi, in very neat Tokyo Japanese. 「あとで はなしましょう。S」. "Let's talk later." #id:c4.x2.040
@show shiraishi angry
SHIRAISHI: ...Fine. I went in at 7:20 and offered Ryū a solo contract. He laughed so hard he couldn't answer. #id:c4.x2.041 #via
SHIRAISHI: So I stuck a note on his mirror and went to the wings at 7:25. He was perfectly well. #id:c4.x2.801 #via
SHIRAISHI: Check the video. I'm in the wings from 7:25 until the lights came up, glaring at the booth. #id:c4.x2.042 #via
@show amagi normal
Detective Ban passes Amagi a phone. He watches, skipping forward. Nobody speaks. #id:c4.x2.048
@show amagi hit
AMAGI: 「……ビデオを みました。7じ 25ふんから、そでに います。」 #id:c4.x2.043 #en:...I have watched the video. From 7:25 she is in the wings.
@show kanzaki beam
KANZAKI: 「そんなの、あかんだろ！」 #id:c4.x2.044 #en:(From the gallery) That's no good!
HARU: (...Ollie. The gallery. あかん, with Tokyo glue on it. An Osakan says あかんやろ.) #id:c4.x2.045
@show shiraishi smirk
SHIRAISHI: Don't you dare do Osaka at me, Kanzaki. If I did Osaka, I'd do it properly. 「ほんまや。」 #id:c4.x2.046 #via
@show judge normal
JUDGE: Mr. Kanzaki. As you are so keen to contribute, you will take the stand. #id:c4.x2.047 #via
@endcross
-> c4_x3

// ------------------------------------------------------------------ cross 3: Kanzaki in the booth
=== c4_x3 ===
~ checkpoint = -> c4_x3
~ stmts = 5
~ stmt = 1
@show kanzaki beam
KANZAKI: Kanzaki Shō! Channel 8, "Laugh Osaka!". Born in Tokyo, Osaka at heart! #id:c4.x3.001 #via
@music jinmon restart
@cross In the booth (Mr. Kanzaki)
HARU: (He's going to do the accent. わし? He sounds like a grandad in a samurai drama. And every line ends in Tokyo glue.) #id:c4.x3.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KANZAKI: わしは 7じ 20ぷんから ブースに おったんだ。 #stmt #id:c4.x3.s1 #en:From 7:20 I was in the lighting booth.
- 2: KANZAKI: ダブルポケットの ステージを [zutto] みとったんだ。 #stmt #id:c4.x3.s2 #en:I watched Double Pocket's whole set.
- 3: KANZAKI: ライトも おとも、ぜんぶ わしが やったんだ。 #stmt #id:c4.x3.s3 #en:I ran all the lights and sound myself.
- 4: KANZAKI: きっかけは ひとつも まちがえて ないんだ。 #stmt #id:c4.x3.s4 #en:I didn't miss a single cue.
- 5: KANZAKI: [gakuya]なんか いって ないんだ。 #stmt #id:c4.x3.s5 #en:I never went near the dressing room.
}
+ [@prev]
  ~ stmt = stmt - 1
  -> st
+ [@next] -> next
+ [@press] -> press
+ [@present] -> present
+ [@point] -> point
+ [@hint] -> hint

= next
{
- stmt < stmts:
  ~ stmt = stmt + 1
  -> st
}
HARU: (A man alone in a booth, with nobody to vouch for him. But a booth leaves a record of what it did.) #id:c4.x3.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Alone? #id:c4.x3.010
  KANZAKI: A director is always alone, Mr. Grant. That's the job. #id:c4.x3.011 #via
- 2:
  OLLIE: Good set? #id:c4.x3.012
  KANZAKI: Marvellous! Every gag landed! The blackout gag, the whole house screamed! #id:c4.x3.013 #via
  HARU: (The blackout Ms. Shiraishi told us was ruined?) #id:c4.x3.026
- 3:
  OLLIE: Isn't that a technician's job? #id:c4.x3.014
  KANZAKI: Not on my special. I like my hands on everything. #id:c4.x3.015 #via
- 4:
  OLLIE: Not one? #id:c4.x3.016
  KANZAKI: Twenty years of cues. I could do them asleep. #id:c4.x3.017 #via
- 5:
  OLLIE: Not even to see Ryū about your special? #id:c4.x3.018
  KANZAKI: What for? Ryū and I were the best of friends. #id:c4.x3.019 #via
}
-> st

= present
{
- (stmt == 3 || stmt == 4) && presented == "cue_sheet": -> win
- stmt == 1 && presented == "cue_sheet":
  HARU: (That booth missed a cue, yes. But first let him say how well he ran it.) #id:c4.x3.027
  -> st
- stmt == 2 && presented == "cue_sheet":
  HARU: (The blackout, yes. But anybody can be wrong about a gag. What does he say he did in that booth?) #id:c4.x3.020
  -> st
- stmt == 5 && (presented == "envelope" || presented == "trophy"):
  HARU: (Not yet. First, show he wasn't where he says he was at 7:35.) #id:c4.x3.021
  -> st
- presented == "memo":
  HARU: (Tokyo glue, same as his. But an accent doesn't put anybody in a room. First get him out of that booth at 7:35.) #id:c4.x3.025
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c4.x3.022 #via
}
-> penalty ->
-> st

= point
HARU: (Tokyo glue all over, yes. But glue proves an accent, not a blow. Where was he at 7:35?) #id:c4.x3.024
-> st

= hint
{
- stmt == 3 || stmt == 4:
  HARU: (Remember Ms. Shiraishi's complaint about the booth? And what was taped up in the wings?) #id:c4.x3.030
- else:
  HARU: (He says he ran every light himself, perfectly. Did every light go perfectly?) #id:c4.x3.031
}
-> st

= win
@stamp tsuikyu
OLLIE: The cue sheet from the stage-left wings, Mr. Kanzaki. "7:35: BLACKOUT." Crossed out in red: "MISSED!" #id:c4.x3.040
OLLIE: The one cue of the night that never happened, at the exact moment a stagehand heard a blow in the dressing room. #id:c4.x3.041
@show kanzaki sweat
KANZAKI: I... stepped out! For a cigarette! A man can smoke! #id:c4.x3.042 #via
@show judge normal
JUDGE: The witness will testify again, and tell us about this cigarette. #id:c4.x3.043 #via
@endcross
-> c4_x4

// ------------------------------------------------------------------ cross 4: Kanzaki's cigarette
=== c4_x4 ===
~ checkpoint = -> c4_x4
~ stmts = 5
~ stmt = 1
@show kanzaki sweat
@music saigo restart
@cross A cigarette (Mr. Kanzaki)
HARU: (Listen to him this time. Not to what he says. To how he says it.) #id:c4.x4.001
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KANZAKI: 7じ 33ぷんに、たばこを すいに でたんだ。 #stmt #id:c4.x4.s1 #en:At 7:33 I went out for a cigarette.
- 2: KANZAKI: ひじょうかいだんに おったんだ。 #stmt #id:c4.x4.s2 #en:I was on the fire stairs.
- 3: KANZAKI: [gakuya]には ちかづいて ない。 #stmt #id:c4.x4.s3 #en:I didn't go near the dressing room.
- 4: KANZAKI: 「[honma][da]！ うそ [chau]！」 #stmt #id:c4.x4.s4 #en:Really! It's no lie!
- 5: KANZAKI: アデくんが やったんだ。 #stmt #id:c4.x4.s5 #en:Ade did it.
}
+ [@prev]
  ~ stmt = stmt - 1
  -> st
+ [@next] -> next
+ [@press] -> press
+ [@present] -> present
+ [@point] -> point
+ [@hint] -> hint

= next
{
- stmt < stmts:
  ~ stmt = stmt + 1
  -> st
}
HARU: (Twenty years in Osaka and he still glues it on wrong. Have we heard that exact glue before?) #id:c4.x4.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Anyone see you? #id:c4.x4.012
  KANZAKI: It's a fire escape, not a fan club. #id:c4.x4.013 #via
- 2:
  OLLIE: The fire stairs go where? #id:c4.x4.010
  KANZAKI: Up to the booth, down to... the backstage corridor. But I didn't go down! #id:c4.x4.011 #via
- 3:
  OLLIE: Did you hear anything from down there? #id:c4.x4.014
  KANZAKI: Nothing! Laughter. The audience. #id:c4.x4.015 #via
- 4:
  OLLIE: You're very emphatic. #id:c4.x4.016
  KANZAKI: Because it's true! Ask anyone! #id:c4.x4.017 #via
- 5:
  OLLIE: Why would Ade hurt his own partner? #id:c4.x4.018
  KANZAKI: They fought about my special! The whole theatre heard! #id:c4.x4.019 #via
}
-> st

= present
{
- stmt == 4 && presented == "memo": -> win
- stmt == 5 && presented == "envelope":
  HARU: (That's why, and we'll need it. But first: whose voice was in that room?) #id:c4.x4.020
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c4.x4.021 #via
}
-> penalty ->
-> st

= point
{
- stmt == 4 && pointed == "da":
  HARU: (Tokyo glue again, yes. But on its own that only proves an accent, and he'll say half of Tokyo has one. Do we have the exact words from 7:35, written down?) #id:c4.x4.024
  -> st
- stmt == 4 && (pointed == "honma" || pointed == "chau"):
  HARU: (Osaka words again, used correctly enough. Words can be learned. Have we heard this exact line before, somewhere it was written down?) #id:c4.x4.022
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c4.x4.023 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 4:
  HARU: (We've seen that word glued on wrong before. Who wrote it down?) #id:c4.x4.030
- else:
  HARU: (He's getting excited. When he gets excited he does the accent. Find the line where he does it.) #id:c4.x4.031
}
-> st

= win
@stamp
OLLIE: Mr. Nishi's memo, written at 7:36, underlined twice: 「ほんまだ、あかん！」 #id:c4.x4.040
OLLIE: And you, just now: 「ほんまだ！」 Same word, same glue, same voice. And from the gallery, あかんだろ: the other half of the same sentence. #id:c4.x4.041
OLLIE: Nobody raised here talks like that. Ms. Shiraishi wouldn't be caught dead doing it. The only man in this building who glues Tokyo onto Osaka is you. #id:c4.x4.042
@show kanzaki sweat
KANZAKI: So I say ほんまだ! Half of Tokyo says it after one weekend here! That's not evidence! #id:c4.x4.043 #via
KANZAKI: And why would I hurt Ryū? I was going to make him a star! #id:c4.x4.044 #via
@endcross
-> c4_why

// ------------------------------------------------------------------ why?
=== c4_why ===
~ checkpoint = -> c4_why
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Mr. Grant. A turn of phrase is not a motive. Why would this man strike Mr. Mochizuki? #id:c4.why.001 #via
+ [@present]
  {
  - presented == "envelope": -> right
  - presented == "note":
    HARU: (That was Ms. Shiraishi's offer. She wanted Ryū. What did Ryū have on Kanzaki?) #id:c4.why.002
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see the connection. #id:c4.why.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: An envelope, Your Honour, folded into the pleats of the duo's harisen. His partner says Mr. Mochizuki hid everything that mattered in there. #id:c4.why.010
OLLIE: Twelve bank transfer slips from twelve young comedians. A hundred thousand yen each, to "S Planning". The memo line on every one: "for consideration for television". #id:c4.why.011
@show amagi hit
AMAGI: 「エス・プランニング。だいひょうは、かんざき しょう。」 #id:c4.why.701 #en:S Planning. The head of the company: Kanzaki Shō.
HARU: (S for Shō. We had the wrong S.) #id:c4.why.702
OLLIE: Ryū was collecting them. He wasn't refusing your special because he was proud, Mr. Kanzaki. He was refusing because he knew what it cost the kids who weren't in it. #id:c4.why.012
@show kanzaki breakdown
@music none cut
@sfx shock
@show amagi normal
AMAGI: 「……ばん けいじ。」 #id:c4.why.021 #en:...Detective Ban.
@show ban lab
BAN: The lab's back on the smudged print on the trophy, under Okafor's. It's Mr. Kanzaki's. #id:c4.why.022 #via
@show kanzaki breakdown
KANZAKI: 「……[akan]。」 #id:c4.why.013 #en:...It's no good.
KANZAKI: 「……いや。だめだ。」 #id:c4.why.014 #en:...No. It's over.
@music jihaku
HARU: (Finally. Proper Tokyo.) #id:c4.why.015
KANZAKI: He said he'd take them to the network after the show. I went down to talk him out of it. He laughed, and said なんでやねん, like it was a bit, and turned back to his mirror. #id:c4.why.016 #via
KANZAKI: The trophy was right there. When he fell, I heard myself say it. ほんまだ, あかん. I always talk like that here. I thought it made them like me. #id:c4.why.017 #via
KANZAKI: I went back up the fire stairs. I missed the blackout. Twenty years, and I missed a cue. #id:c4.why.018 #via
@show judge normal
JUDGE: Bailiff. #id:c4.why.019 #via
@pose judge proverb
JUDGE: "When you enter a village, follow its ways," Mr. Grant. Mr. Kanzaki learned the words of this one, and never its ways. The court is ready to give its verdict. #id:c4.why.020 #via
@pose judge normal
@music none
@verdict notguilty
-> c4_epilogue

=== c4_epilogue ===
~ in_trial = false
~ checkpoint = -> c4_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show ade grin
ADE: Not guilty! I'm going to cry, and then I'm going to write five minutes about it. #id:c4.epi.001
@sfx phone
ADE: A message. From Ryū. He's awake. #id:c4.epi.002
@sfx phone_off
ADE: 「[nandeyanen]。」 That's all it says. #id:c4.epi.003 #en:Why on earth.
OLLIE: Is that good? #id:c4.epi.004
ADE: From Ryū? That's a love letter. #id:c4.epi.005
HARU: (Two in a row now who wake up right after our verdict. I'm putting that on my CV.) #id:c4.epi.801
ADE: 「ハリセン [motte]、びょういん いってくる！」 #id:c4.epi.090 #en:I'm taking the harisen to the hospital!
@show shiraishi smirk
SHIRAISHI: Congratulations, Mr. Okafor. When the network calls, they'll want you both. I'll still be trying to steal him. #id:c4.epi.006 #via
@show amagi normal
AMAGI: 「オカフォーさん。[ookini]。」 #id:c4.epi.007 #en:Mr. Okafor. Thank you.
HARU: (He did it properly. Osaka word, nothing glued on. He's been practising.) #id:c4.epi.008
@hide
HARU: Ollie. Thank you. For listening to the glue. #id:c4.epi.009
OLLIE: You taught me the glue. #id:c4.epi.010
HARU: 「[honma][ya]。」 #id:c4.epi.011 #en:That's true. #read
@sfx phone
OKADA: Ollie! Four for four. The committee wants to know if you'll stay another year. #id:c4.epi.012
@sfx phone_off
@end c4
-> END
