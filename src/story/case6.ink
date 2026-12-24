// Case 7: Three Kinds of Hashi — prologue and investigation. (The file keeps its old number.)
// Haru is the defendant. Ollie reads alone (#solo): the court's interpreter translates only the
// defence's questions. He learns his first kanji by shape: はし written three ways.
// 橋 (tree radical: a wooden bridge), 端 (立, stand: the edge), 箸 (bamboo on top: chopsticks).
// Spoken, the pitch tells them apart; written in hiragana, nothing does.
// The truth: at 8:55 p.m. a masked man came in the back of Moriya Soba with a knife. He never
// spoke: Liam would have known his voice. Seven-year-old Hina took the shop's money (¥1,200,000) and hid it in the
// chopstick drawer, ran out of the back door and round past the bridge, and came in the front
// crying. Keeping her father's rule never to say aloud where money is, she wrote a note:
// 「おかね、はしに かくしたよ」, and was put to bed. The robber fled out of the back, ran round the
// block, pulled off his mask and windcheater and came in the front at 9:00 as Mr. Ōta, the
// regular who "scared him off". He had seen Hina run to the drawer. At 9:30 Haru read the note: there is a bridge outside, so
// "bridge". Everyone searched the canal; Ōta "minded the shop", took the envelope, and slipped
// ¥200,000 into Haru's bag on the coat hook. His own chopstick sleeve (regulars keep their
// chopsticks in the drawer; Liam writes a nickname on each) was caught in the bundle. It says
// 「はし」, and means 端, the end: Mr. End-seat. Kuze read it as 箸, a chopsticks label. (Not はしっこ:
// no Japanese reader takes that for chopsticks.) At the shop Liam interprets for Ollie (#via:liam). Haru searched the bridge alone
// until 1:20 a.m. In the morning an anonymous call: "the interpreter took a cut".

=== c6_start ===
~ case_n = 7
~ in_trial = false
~ checkpoint = -> c6_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg soba
@card 3 February, 8:55 p.m. / Moriya Soba, Fukagawa, Tokyo
A small soba shop by a canal. A man in a mask, a knife, and one hand held out. He doesn't say a word. #id:c6.open.001
Behind the counter, a little girl with an envelope she isn't supposed to touch. She runs. #id:c6.open.002
@day 2/3 2/4
@bg firm_day
@music haru
@card 4 February, 9:40 a.m. / Okada & Partners, Tokyo
@evidence badge quiet
@sfx phone
OKADA: They took her from her desk. The call came at eight. #id:c6.open.003
OKADA: Theft. They say she mistranslated a note on purpose, sent the police the wrong way, and took a cut. They found two hundred thousand yen in her bag. #id:c6.open.004
@sfx phone_off
OLLIE: ...Who's going to translate for me? #id:c6.open.005
OKADA: Nobody, Ollie. Not for the defence. You're going to have to read it yourself. #id:c6.open.006
@bg visiting
@card 4 February, 11:00 a.m. / Fukagawa Police Station
@show haru sad
@profile haru
HARU: You came. Don't make a face. They've been very polite. I've been very polite. Everyone's been so polite I could scream. #id:c6.open.007
HARU: If they'd offered me [bubuzuke], at least I'd know I was going home. #id:c6.open.090
HARU: Last night I was eating at Moriya Soba. I eat there every Wednesday. A man robbed it. Hina, the owner's daughter, hid the money and wrote a note, because her dad's rule is never say out loud where money is. #id:c6.open.008
@evidence hina_note
HARU: Liam gave it to me first. Her dad. He speaks Japanese, but he reads it like you, and his hands were shaking. 「おかね、はしに かくしたよ。」 "I hid the money..." #id:c6.open.009
OLLIE: Where? #id:c6.open.010
HARU: That's the thing. はし. There's a bridge right outside, and Hina came running in from the bridge side, crying, with no envelope. I said "bridge". Everyone went to the bridge. The money wasn't there. In the morning it wasn't anywhere. #id:c6.open.011
HARU: In hiragana, はし is three words. I chose one. That's all interpreting is, Ollie. You choose. Usually you choose right. #id:c6.open.012
@show haru dock
HARU: Last lesson, then. In court there's a screen, and they'll put the testimony on it, in kanji. You'll have to read it alone. Kanji are pictures, mostly. Look. #id:c6.open.013
@teach hashi_bridge
HARU: [hashi_bridge:橋]. Bridge. See the little tree on the left? 木. Bridges were wood. #id:c6.open.014
@teach hashi_edge
HARU: [hashi_edge:端]. The edge, the end. On the left, 立: a person standing. You stand at the edge. #id:c6.open.015
@teach hashi_chop
HARU: [hashi_chop:箸]. Chopsticks. On top, two little bamboo leaves: 竹. Chopsticks were bamboo. #id:c6.open.016
HARU: Spoken, chopsticks fall: HA-shi. Bridge and edge both rise, and only part company at the next word. In Osaka bridge and chopsticks swap over, which is why I trust nobody. Anyway: Hina didn't speak. She wrote. #id:c6.open.017
HARU: I'm a [tsuuyaku], an interpreter. I'm supposed to be glass. People look through me and see each other. Yesterday everyone looked through me at the wrong place. #id:c6.open.018
OLLIE: You made a guess. So did the detective, so did Liam. A bridge was outside. #id:c6.open.019
HARU: Then prove I guessed. Because the two hundred thousand yen in my bag didn't get there by guessing. #id:c6.open.020
@hide
-> c6_shop

// ------------------------------------------------------------------ the soba shop
=== c6_shop ===
@bg soba_day
@card 4 February, 2:00 p.m. / Moriya Soba
@show liam worried
@profile liam
LIAM: Liam Byrne. From Cork. Twelve years making soba. The money was the rent and the baby fund. My wife's due in a fortnight. #id:c6.sh.001
LIAM: Haru's a good kid. She ate here every Wednesday and corrected my menu for free. Find who did it. #id:c6.sh.002
LIAM: While you're here, I'll be your Haru. I speak it fine. It's the reading I'm slow at. #id:c6.sh.801
-> hub

= hub
@bg soba_day
~ objective = "Search the shop, the bridge, and talk to everyone."
+ [Look: The soba counter] -> counter
+ [Look: The chopstick drawer] -> drawer
+ [Look: The bridge] -> bridge
+ [Talk: Hina] -> hina
+ [Talk: Ban at the soba shop] -> ban
+ [Talk: Mr. Ōta] -> ota
+ {c6_ready()} [Move: Call it a day] -> c6_night

= counter
@look 82 47
{
- counter > 1:
  The counter. Eight stools. The end one has a cushion. #id:c6.sh.010
  -> hub
}
A long wooden counter with eight stools, and the kitchen behind it. By the front door, a row of coat hooks. #id:c6.sh.011
LIAM: Haru's bag was on that hook all evening. Everybody's was. #id:c6.sh.012
LIAM: The fellow came in the back, through the kitchen, mask and knife. Never said a word, just held out his hand. #id:c6.sh.013
LIAM: Hina grabbed the envelope off the counter and ran past him into the kitchen, and out of the back door. My heart stopped. #id:c6.sh.802
LIAM: Then he ran out the back too, the other way, and Mr. Ōta came in the front. A regular. He reckons the bell on the door scared the fellow off. #id:c6.sh.014
LIAM: A minute after that, Hina came in the front, from the bridge side, crying her eyes out, no envelope. We put her to bed. She wouldn't say a word. Only wrote that note. #id:c6.sh.015
LIAM: Mr. Ōta minded her while we searched. I came back at half past ten, and he went home. #id:c6.sh.807
LIAM: At eleven I locked up and took Haru her bag. She was still down by the canal, looking. She wouldn't come in. #id:c6.sh.808
-> hub

= drawer
{
- drawer > 1:
  @bg soba_kitchen
  @hide
  The drawer of chopsticks. Empty of money, full of chopsticks. #id:c6.sh.020
  -> hub
}
@bg soba_kitchen
@hide
In the kitchen, a long wooden [hikidashi] full of chopsticks: hundreds of disposable pairs, and a few lacquered ones in paper sleeves with names written on them. #id:c6.sh.021
LIAM: Regulars keep their own chopsticks here. I write a nickname on every sleeve. Haru's are the pink ones. "Ranking", because she ranks my soba every week. #id:c6.sh.022
LIAM: Hina put the envelope in under the chopsticks. In the morning she told me, and we looked. Gone. #id:c6.sh.023
-> hub

= bridge
{
- bridge > 1:
  @bg bridge_day
  @hide
  The bridge. Still no money in the canal. #id:c6.sh.030
  -> hub
}
@bg bridge_day
@hide
A short wooden bridge over the canal, twenty steps from the shop door. On its post, a name plate in kanji: 森谷橋. #id:c6.sh.031
OLLIE: The last one is the tree one. Bridge. Moriya Bridge. #id:c6.sh.032
OLLIE: And on the lamp-post: a small canal camera, pointing at the bridge. #id:c6.sh.033
@show ban normal
BAN: I pulled the footage. Everyone searches the bridge from 9:40. By eleven they've all gone home. Except one. #id:c6.sh.034 #via:liam
BAN: Ono Haru, alone, with a flashlight, on her knees on the bank, until 1:20 in the morning. Then a taxi home. #id:c6.sh.035 #via:liam
@evidence cctv
-> hub

= hina
{
- hina > 1:
  HINA: 「……おねえちゃん、だいじょうぶ？」 #id:c6.sh.040 #via:liam #en:...Is the big sister all right?
  -> hub
}
@show hina normal
@profile hina
HINA: …… #id:c6.sh.041
LIAM: Hina. This is Haru's friend. He's helping her. #id:c6.sh.042
HINA: 「おはしの [hikidashi]に [kakushita]の。」 #id:c6.sh.043 #via:liam #en:I hid it in the chopstick drawer.
OLLIE: (Ohashi. Polite chopsticks. And the drawer. And... she hid it.) #id:c6.sh.044
HINA: 「おとうさんが、おかねの ばしょは いっちゃ だめって。だから かいたの。」 #id:c6.sh.045 #via:liam #en:Daddy said never say where the money is. So I wrote it.
HINA: 「[okaasan]には ないしょね。」 #id:c6.sh.090 #via:liam #en:Don't tell Mummy.
HINA: 「おねえちゃん、はしって よんだの？ はしじゃなくて、おはし！」 #id:c6.sh.046 #via:liam #en:Big sister read "hashi"? Not bridge: chopsticks!
LIAM: Out of the mouths of babes. #id:c6.sh.047
-> hub

= ban
{
- ban > 1:
  BAN: I'm not on this case, Grant. Officially. I'm eating soba. #id:c6.sh.050 #via:liam
  -> hub
}
@show ban normal
BAN: Kuze's case, not mine. He's a good detective. He's also sure. #id:c6.sh.051 #via:liam
BAN: The anonymous call came at eight this morning: "The interpreter took a cut." Kuze searched her bag at your office. #id:c6.sh.052 #via:liam
BAN: Two hundred thousand, in the bank's paper band, from the same bundle as Liam's money. #id:c6.sh.053 #via:liam
Ban turns her phone so that only Ollie can see it: a photo of a paper chopstick sleeve from the shop, with one word on it in hiragana. #id:c6.sh.803
BAN: That was folded in with the notes. She eats here, so Kuze says it proves nothing. #id:c6.sh.804 #via:liam
BAN: Don't show Liam. He's a witness, and Kuze's told him not to discuss the evidence. #id:c6.sh.805 #via:liam
LIAM: She says I'm not to look. Fair enough. I'm only the interpreter. #id:c6.sh.806
@evidence cash
BAN: One more thing. Where the money was hidden, the drawer: we've kept that quiet. The family, Kuze, me. And now you. #id:c6.sh.054 #via:liam
-> hub

= ota
{
- ota > 1:
  OTA: Give my best to the young lady. #id:c6.sh.060 #via:liam
  -> hub
}
@show ota normal
@profile ota
OTA: Ōta! Twenty years a regular. I came in the front last night, ding-ding, and the fellow bolted out the back. Not that I'm a hero. People say I'm a hero. #id:c6.sh.061 #via:liam
OTA: 「わたしは いつも カウンターの [hashi_edge:端]です。」 #id:c6.sh.062 #via:liam #en:I always sit at the end of the counter.
OLLIE: (The edge one. The one standing. The end seat.) #id:c6.sh.063
OTA: While they all ran off to the bridge, I stayed and minded the shop and the little one. Then I went home. Shocking, about the interpreter. You can't trust anybody these days. #id:c6.sh.064 #via:liam
OLLIE: (Every word of it kind. Haru would call that [ikezu].) #id:c6.sh.091
-> hub

=== function c6_ready() ===
~ return (evidence ? "hina_note") && (evidence ? "cctv") && (evidence ? "cash") && (c6_shop.hina > 0) && (c6_shop.ota > 0) && (c6_shop.drawer > 0) && (c6_shop.counter > 0)

// ------------------------------------------------------------------ evening
=== c6_night ===
@bg soba_shut
@hide
@music night
@card 4 February, 9:00 p.m. / Moriya Soba, closed
~ objective = ""
@show hina normal
LIAM: Haru left a pad of her notes on the counter last night. Hina's been guarding it. #id:c6.night.090
HINA: 「おねえちゃんの メモで クイズ！」 #id:c6.night.091 #via:liam #en:A quiz with big sister's notes!
@review 4 ookini
HINA: 「クイズ！」 #id:c6.night.001 #via:liam #en:Quiz!
Hina has found a pencil and is writing kanji on a paper napkin, very slowly and very confidently. #id:c6.night.002
HINA: 「おはしは どれ？」 #id:c6.night.003 #via:liam #en:Which one is chopsticks?
-> quiz
= quiz
* [橋]
  @mark hashi_chop 0
  HINA: 「ぶー！ それは き！ はしの はし！」 #id:c6.night.004 #via:liam #en:Wrong! That's the tree! The bridge one!
  -> quiz
* [端]
  @mark hashi_chop 0
  HINA: 「ぶー！ たってる ひと！」 #id:c6.night.005 #via:liam #en:Wrong! That's the standing person!
  -> quiz
* [箸]
  @mark hashi_chop 1
  @show hina smile
  HINA: 「せいかい！ たけ！」 #id:c6.night.006 #via:liam #en:Right! Bamboo!
- HINA: 「じゃあ、はしの はしは？」 #id:c6.night.007 #via:liam #en:Then, which is the bridge one?
-> quiz2
= quiz2
* [端]
  @mark hashi_bridge 0
  HINA: 「ぶー！」 #id:c6.night.008 #via:liam #en:Wrong!
  -> quiz2
* [橋]
  @mark hashi_bridge 1
  HINA: 「せいかい！」 #id:c6.night.009 #via:liam #en:Right!
- LIAM: She'll be teaching you the whole dictionary by spring. #id:c6.night.010
LIAM: Soba before you go? #id:c6.night.092
OLLIE: [kekkou]... No. I mean yes. Yes, please. #id:c6.night.093
OLLIE: Tomorrow nobody will translate for me. Just me, the screen, and three kinds of はし. #id:c6.night.011
LIAM: And Haru, watching. #id:c6.night.012
OLLIE: And Haru, watching. #id:c6.night.013
-> c6_trial
