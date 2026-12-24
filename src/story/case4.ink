// Case 4: The Wrong Accent — prologue and investigation.
// Teaches Osaka dialect in "twins": ちゃう (ちがう), あかん (だめ), おおきに (ありがとう),
// ほんま (ほんとう), and the glue that ends a sentence: Tokyo だ, Osaka や. Plus なんでやねん,
// がくや, あいかた. Haru's translation flattens dialect, so the player hears the glue.
// The truth: the TV director Kanzaki, Tokyo-born, takes "fees" from young comedians for TV
// slots. Ryūji Mochizuki, the boke of the duo ひなたぼっこ, collected twelve of their transfer
// slips and hid them in the duo's harisen (their paper slapstick fan), meaning to give them to the
// network. At 7:33, during the rival duo's set, Kanzaki left the lighting booth (missing the
// 7:35 blackout cue), came down to the dressing room, and struck Ryūji with the duo's brass
// trophy. Seeing him fall, he blurted, in the fake Osaka he puts on to sound like one of the
// comics: 「ほんまだ、あかん！」. Osaka words, Tokyo glue. The stagehand passing heard "Osaka
// dialect" and the police arrested the duo's other half, Ade Okafor, who found Ryūji at 7:40.
// Red herring: Ms. Shiraishi, a rival manager from Yokohama, went into the dressing room at
// 7:20 to poach Ryūji, left a note, and lies about it; she was in the wings from 7:25.
// The fire stairs run from the booth to the backstage corridor; the roof has its own stairs.
// Kanzaki left a smudged partial print on the trophy, under Ade's. Nishi wrote down the words
// he heard at 7:36; his memo matches Kanzaki's own outburst in court.

=== c4_start ===
~ case_n = 4
~ in_trial = false
~ checkpoint = -> c4_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg gakuya_before
@card 2 August, 7:35 p.m. / Warai-za Theatre, Namba, Osaka
Through the wall, a full house is laughing at somebody else's act. #id:c4.open.001
In the dressing room, a heavy thunk, and a voice: 「ほんまだ、あかん！」 #id:c4.open.002 #en:A voice: "Really, this is bad!"
Then a door, and quick footsteps on the iron fire stairs. #id:c4.open.003
@bg flat_night
@card 2 August, 11:50 p.m. / Ollie's flat, Tokyo
@sfx phone
OKADA: A comedy theatre in Osaka. One half of a double act is in hospital, the other half is in a cell, and neither of them is laughing. First train. #id:c4.call.001
OLLIE: It isn't even on the news. The police can't have finished typing. Who's telling you? #id:c4.call.002
OKADA: Goodnight, Ollie. #id:c4.call.003
@sfx phone_off
@day 8/2 8/3
@bg visiting
@music osaka
@card 3 August, 10:00 a.m. / Naniwa Police Station, Osaka
@evidence badge quiet
@profile haru quiet
HARU: The Shinkansen does Tokyo to Osaka in two and a half hours. I ate three station lunches. One was a test. #id:c4.open.004
OLLIE: Haru. Client. #id:c4.open.005
@show ade grin
@profile ade quiet
@profile ryuji quiet
ADE: Ollie Grant! The verb man, the tuna man. I'm the Osaka man. Ade Okafor. Born in Lagos, raised in Namba from the age of eight. #id:c4.open.006
ADE: I'm half of ひなたぼっこ. "Sunbathing." We do manzai: stand-up for two. #id:c4.open.007
ADE: The other half is Ryūji Mochizuki. Ryū. He says stupid things, I hit him with a paper fan. Twelve years. #id:c4.open.801
@teach aikata
ADE: 「りゅうは ぼくの [aikata]です。」 #id:c4.open.008 #en:Ryū is my partner.
HARU: あいかた: your comedy partner. Closer than a spouse, they say. Comics see their partners more than their wives. #id:c4.open.009
@show ade worried
ADE: Last night, after our set, we argued. A TV director wants us for a special. I want it. Ryū said no. I shouted. Half the theatre heard. #id:c4.open.010
ADE: I went up the main stairs to the roof to cool off. Alone, at 7:18. At 7:40 I came down and found him on the floor, and our trophy beside him. I picked it up. Of course I picked it up. #id:c4.open.011
OLLIE: And the police? #id:c4.open.012
ADE: A stagehand heard a voice in our room at 7:35. In Osaka dialect. Apart from Ryū, I'm the only Osaka man back there. So. #id:c4.open.013
@teach chau
ADE: 「ぼく [chau]！」 #id:c4.open.014 #en:It wasn't me!
HARU: ちゃう: Osaka for ちがう, "wrong, not so". 「ぼく ちゃう」: not me. #id:c4.open.015
ADE: 「……ハルさん、おおさかの ひと？」 #id:c4.open.016 #en:...Haru-san, are you from Osaka?
HARU: Born there. Left for Leeds at three. Every summer at my grandmother's in Tsuruhashi. I can do it. I just don't, in Tokyo. People expect you to be funny. #id:c4.open.017
OLLIE: You told me Osaka-born. You never said Osaka-speaking. #id:c4.open.018
HARU: I've been holding out on everybody. #id:c4.open.019
OLLIE: I'll take the case, Ade. #id:c4.open.022
@teach ookini
ADE: 「[ookini]。」 #id:c4.open.023 #en:Thank you.
HARU: おおきに: Osaka for ありがとう, "thank you". The nicest word in the city. Nothing goes on the end of it. #id:c4.open.024
@show ade normal
ADE: One more thing. Ryū hides everything in our harisen, the big paper fan. Snacks. Love letters. #id:c4.open.020
ADE: I once hit him with his own tax return. If he had a secret, it's in there. #id:c4.open.802
@hide
-> c4_theatre

// ------------------------------------------------------------------ the theatre
=== c4_theatre ===
@bg theatre
@card 3 August, 1:00 p.m. / Warai-za Theatre, backstage
@show ban normal
BAN: Grant. Haru. I'm on loan to Osaka for a week. Takoyaki for breakfast, lunch and dinner. I'm not complaining. #id:c4.th.001 #via
BAN: 「たこやき、8[hiki]！」 #id:c4.th.090 #en:Eight takoyaki!
HARU: ひき is for animals, Detective. ...Each one has a bit of octopus in it. I'll allow it. #id:c4.th.091
-> hub

= hub
@bg theatre
~ objective = "Search the theatre and talk to everyone backstage."
+ [Look: The dressing room] -> room
+ {room > 0} [Look: The harisen] -> harisen
+ [Look: The stage] -> stage
+ [Talk: Ban and her takoyaki] -> ban
+ [Talk: The stagehand] -> nishi
+ [Talk: The director] -> kanzaki
+ [Talk: The woman with the clipboard] -> shiraishi
+ {c4_ready()} [Move: Call it a day] -> c4_night

= room
{
- room > 1:
  @bg gakuya
  @hide
  The dressing room. Two mirrors, two chairs, one chalk outline. #id:c4.th.010
  -> hub
}
@bg gakuya
@hide
@teach gakuya
HARU: The [gakuya]: dressing room. ひなたぼっこ share this one. #id:c4.th.011
A narrow room: two mirrors ringed with bulbs, two chairs, a rail of loud stage jackets, and a chalk outline on the floor. #id:c4.th.012
@evidence trophy
BAN: The weapon. Their own trophy, "Golden Laugh, 2019". Three kilos of brass. Prints: Ryū's, and Okafor's on top. And a smudged partial under his. The lab's working on it. #id:c4.th.013 #via
OLLIE: He says he picked it up when he found him. #id:c4.th.014
BAN: They all say that. Sometimes it's true. #id:c4.th.015 #via
@evidence note
HARU: Ollie, on the mirror. A sticky note, in neat Tokyo Japanese: 「あとで はなしましょう。S」. "Let's talk later. S." #id:c4.th.016
OLLIE: S. Not Ryū, not Ade. #id:c4.th.017
-> hub

= harisen
{
- harisen > 1:
  @bg gakuya
  @look 79 37
  The harisen, folded and empty now. #id:c4.th.020
  -> hub
}
@bg gakuya
@hide
@look 79 37
On the rail hangs a giant paper fan, the kind a straight man slaps his partner with. It's heavier than it should be. #id:c4.th.021
HARU: Ade said Ryū hides everything in it. #id:c4.th.022
@sfx crinkle
@evidence envelope
OLLIE: An envelope, folded into the pleats. Bank transfer slips. Twelve of them, ¥100,000 each, all to "S Planning". #id:c4.th.023
HARU: Each one from a different young comedian. And each one says the same thing in the memo line: "for consideration for television". #id:c4.th.024
HARU: One [fuutou], twelve slips. Flat things: 12[mai]. You know this. #id:c4.th.092
OLLIE: A hundred thousand yen to be considered. #id:c4.th.025
HARU: Ryū was collecting them. That's not snacks. #id:c4.th.026
-> hub

= stage
{
- stage > 1:
  @bg stage
  @hide
  The empty stage. One microphone, waiting for two people. #id:c4.th.030
  -> hub
}
@bg stage
@hide
The stage: a red curtain, a gold backdrop, and one stand microphone in the middle. In manzai, two people share one mic. #id:c4.th.031
HARU: Lesson. I'm the boke: I say something stupid. You're the tsukkomi: you hit me with the harisen and say なんでやねん. "Why on earth!" Ready? #id:c4.th.032
HARU: 「きのう、[maguro]を [hon:いっぽん] かいました。ポケットに いれました。」 #id:c4.th.033 #en:Yesterday I bought a whole tuna. I put it in my pocket.
-> manzai
= manzai
* [Haru, that's not possible.]
  @pose haru outrage
  HARU: Too polite! You're killing the joke. Again. #id:c4.th.034
  @pose haru normal
  -> manzai
* [なんでやねん！]
  @teach nandeyanen
  HARU: Yes! なんでやねん: "why on earth!" The tsukkomi's line. Every comic in Osaka has said it ten thousand times. #id:c4.th.035
- HARU: You'd make a terrible tsukkomi, but a lovely boke. #id:c4.th.036
In the stage-left wings, a sheet of paper is taped to the wall: last night's cues. #id:c4.th.037
@evidence cue_sheet
OLLIE: "7:35: BLACKOUT." And somebody's crossed it out in red: "MISSED!" #id:c4.th.038
-> hub

= ban
{
- ban > 1:
  BAN: Still eating. Still listening. #id:c4.th.040 #via
  -> hub
}
@show ban normal
BAN: Ryū's in hospital. Skull fracture, stable, not awake. Okafor found him at 7:40 and screamed the place down. #id:c4.th.041 #via
BAN: I've learned one word of Osaka. Say it to anything and they love you. #id:c4.th.042 #via
@teach honma
@teach ya
BAN: 「[honma][ya]。」 #id:c4.th.043 #en:Really!
HARU: ほんまや: "really!", "that's true!" ほんま is Osaka for ほんとう, and や is the little word on the end. Osaka's way of saying "it is". #id:c4.th.044
BAN: I've said it to a takoyaki man eleven times. He gave me free octopus. #id:c4.th.045 #via
-> hub

= nishi
{
- nishi > 1:
  NISHI: 「がんばって ください。」 #id:c4.th.050 #en:Good luck.
  -> hub
}
@show nishi nervous
@profile nishi
NISHI: Nishi. Stagehand. Nineteen. I heard it, sir. I'm the one who told the police. #id:c4.th.051 #via
@teach akan
NISHI: 「いまは [gakuya]は [akan]です。……あ、ばん けいじが いいなら いいです。」 #id:c4.th.052 #en:The dressing room's not allowed right now. ...Oh, if the detective says so, it's fine.
HARU: あかん: Osaka for だめ, "no good, not allowed". You'll hear it every five minutes here. #id:c4.th.053
OLLIE: What did you hear last night? #id:c4.th.054
NISHI: A thunk, and somebody shouting. In Osaka dialect. I wrote the words down straight away. I want to be a comic, sir. I write down everything that sounds funny. #id:c4.th.055 #via
@evidence memo
OLLIE: "7:36. がくや. ゴン." And the words, in quotation marks. He's underlined them twice. #id:c4.th.057
NISHI: It sounded like somebody rehearsing a bit. So I kept walking. #id:c4.th.801 #via
NISHI: Then at 7:40 there was screaming, and I ran back, and Ade-san was in there with him. #id:c4.th.056 #via
-> hub

= kanzaki
{
- kanzaki > 1:
  KANZAKI: 「がんばって なー！」 #id:c4.th.060 #en:Good luck, eh!
  -> hub
}
@show kanzaki beam
@profile kanzaki
KANZAKI: Kanzaki! Director, "Laugh Osaka!", Channel 8. You're Ade's lawyer? I was up in the lighting booth all evening. #id:c4.th.061 #via
KANZAKI: Ade and Ryū were going to be my special. Real Osaka comedy, for the whole country. #id:c4.th.062 #via
OLLIE: What's that smell? #id:c4.th.802
KANZAKI: 「たこやき？ これ、めっちゃ うまいんだ！」 #id:c4.th.063 #en:Takoyaki? This stuff is seriously good!
HARU: めっちゃ: Osaka for "really, very". #id:c4.th.066
-> hub

= shiraishi
{
- shiraishi > 1:
  SHIRAISHI: Still here? #id:c4.th.070 #via
  -> hub
}
@show shiraishi normal
@profile shiraishi
SHIRAISHI: Shiraishi. I manage Double Pocket. We were on from 7:30 to 7:45, and some genius in the booth missed our blackout cue at 7:35. The best bit of the set. Ruined. #id:c4.th.071 #via
OLLIE: Did you see Ryū last night? #id:c4.th.072
SHIRAISHI: I don't go near other people's dressing rooms. Bad luck. And I'm from Yokohama. I don't do Osaka. I'd rather die. #id:c4.th.073 #via
{
- evidence ? "note":
  HARU: (Her Japanese is very Tokyo. Very sharp. Very S.) #id:c4.th.074
- else:
  HARU: (Her Japanese is very Tokyo. Very sharp.) #id:c4.th.075
}
-> hub

=== function c4_ready() ===
~ return (evidence ? "trophy") && (evidence ? "note") && (evidence ? "envelope") && (evidence ? "cue_sheet") && (c4_theatre.ban > 0) && (c4_theatre.nishi > 0) && (c4_theatre.kanzaki > 0) && (c4_theatre.shiraishi > 0)

// ------------------------------------------------------------------ evening
=== c4_night ===
@bg takoyaki_stall
@hide
@music night
@card 3 August, 10:00 p.m. / A takoyaki stand in Dōtonbori
~ objective = ""
HARU: Takoyaki take ten minutes to stop being molten. Old notes while we wait. #id:c4.night.090
@review 4
HARU: Something from this afternoon's been bothering me. Like a stone in my shoe. #id:c4.night.801
OLLIE: What is it? #id:c4.night.802
HARU: If I knew, I'd have taken the shoe off. Anyway. #id:c4.night.803
HARU: Tokyo and Osaka glue their sentences together differently. #id:c4.night.001
@teach da
HARU: In Tokyo, "it's true" is ほんとう[da]. In Osaka it's ほんま[ya]. Tokyo glue: だ. Osaka glue: や. #id:c4.night.002
HARU: Detective Ban says ほんまや and gets free octopus. If she said ほんまだ, they'd charge her double. #id:c4.night.003
OLLIE: Is that bad? #id:c4.night.004
HARU: It's like a tourist in a kilt saying "och aye, mate". Pop quiz. In Osaka, "Really!" is: #id:c4.night.005
-> quiz
= quiz
* [ほんまだ]
  @mark da 0
  HARU: Osaka word, Tokyo glue. Kilt and "mate". Try again. #id:c4.night.006
  -> quiz
* [ほんまや]
  @mark ya 1
  @mark honma 1
  HARU: Yes. Osaka word, Osaka glue. #id:c4.night.007
* [ほんとうや]
  @mark ya 0
  HARU: Tokyo word, Osaka glue. A confused tourist the other way round. Try again. #id:c4.night.008
  -> quiz
- HARU: And "not me!", in Osaka? #id:c4.night.009
-> quiz2
= quiz2
* [だめ！]
  @mark akan 0
  HARU: That's "no good", and it's Tokyo. Try again. #id:c4.night.010
  -> quiz2
* [ぼく ちゃう！]
  @mark chau 1
  HARU: Yes. Ade's line. #id:c4.night.011
- HARU: Takoyaki: A. Ban was right about one thing. めっちゃ うまいんや. Glue included. #id:c4.night.020
OLLIE: Words and glue. #id:c4.night.012
OLLIE: Why don't you speak it in Tokyo? Really. #id:c4.night.701
@pose haru sad
HARU: Grandma had a tenant. Mr. Marsh, from Hull. He taught me rummy, I taught him Osaka. When I was ten she fell down the stairs, and the week after, his room was empty. #id:c4.night.702
HARU: 「もう くにに かえらはったんよ。」 #id:c4.night.703 #en:^He^'s gone home now.
@pose haru normal
HARU: That's all she said. Eat your takoyaki. #face:soft #id:c4.night.704
HARU: Anybody can learn the words. The glue is what you grew up with. Goodnight, Orī-san. おおきに, for coming. #face:soft #id:c4.night.013
-> c4_trial
