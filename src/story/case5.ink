// Case 5: The Last Guest — prologue and investigation.
// Teaches Kyoto's indirect speech: things said kindly that mean "go home". ぶぶづけ (rice in tea:
// offered, it means "it's late"), ええ とけい (admiring your watch: "look at the time"), けっこう
// ("fine", which is "no thanks"), the Kyoto glue どす, いけず, おかあさん, おちゃや, おこしやす.
// Haru's translation gives the words faithfully, and so misses the meaning.
// The truth: Sakaki, a Tokyo developer, wants to buy the Yūzuki tea house and its lane for a
// hotel. Every refusal the owner (Okaasan) gave him in Kyoto speech, he heard as a yes.
// At 9:00 she offered ぶぶづけ to the room: Sophie bowed and left at 9:05, forgetting her fan;
// Sakaki walked out with her on his phone, then went back at 9:20 and said yes please. Mio had
// washed up at 9:10 and gone to the bathhouse at 9:15. Okaasan served him, impeccably. He paid
// cash under the bowl (tea houses bill monthly). He pressed his contract; she called it
// 「けっこうな おはなし」, admired his watch, then burned the contract in her brazier and told
// him plainly to go. He grabbed her wrist; his watch strap broke; she fell against the brazier
// at 9:45. He put Sophie's fan by her hand and left by the front. Taxi from Shijō at 10:02.

=== c5_start ===
~ case_n = 5
~ in_trial = false
~ checkpoint = -> c5_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg gion
@card 14 November, 9:45 p.m. / Gion, Kyoto
A lane of wooden tea houses, lanterns lit. Behind one lattice, someone is practising the shamisen. #id:c5.open.001
A heavy sound through the wall. The shamisen stops in the middle of a note. #id:c5.open.002
A sliding door. Leather shoes on stone, hurrying towards the lights of Shijō. #id:c5.open.003
@day 11/14 11/15
@bg flat_morning
@card 15 November, 6:30 a.m. / Ollie's flat, Tokyo
@sfx phone
OKADA: Kyoto. An old tea house. The owner's in hospital, and the last guest of the night is in a cell, because of a fan. #id:c5.call.001
@sfx phone_off
@bg visiting
@music omotenashi
@card 15 November, 10:00 a.m. / Higashiyama Police Station, Kyoto
@evidence badge quiet
@profile haru quiet
HARU: Kyoto. I have packed my best manners. They're in a separate bag. #id:c5.open.004
@show sophie worried
OLLIE: Haru. #id:c5.open.090
HARU: Client. I know. Four cases, Ollie. I learn. #id:c5.open.091
@profile sophie quiet
@profile kiyo quiet
SOPHIE: Maître Grant. Sophie Laurent. From Lyon. Three years in Kyoto, studying tea. #id:c5.open.005
SOPHIE: My teacher runs a tea house in Gion. Every Saturday, a lesson at seven. Last night someone hurt her, and they say it was me. #id:c5.open.006
@teach okaasan
SOPHIE: 「[okaasan]は だいじょうぶですか。」 #id:c5.open.007 #en:Is Okaasan all right?
HARU: おかあさん: mother. In Gion it's what everyone calls the woman who runs a tea house. She isn't Sophie's mother. She isn't anyone's mother, officially. #id:c5.open.008
OLLIE: She's in hospital. Not awake yet. What happened? #id:c5.open.009
@teach ochaya
SOPHIE: The [ochaya], the tea house, is called Yūzuki. At half past eight, a man from Tokyo came without an appointment. Mr. Sakaki. He wants to buy the house, and the whole lane, for a hotel. #id:c5.open.010
HARU: おちゃや: a tea house. Not a café. A place where you can't get in unless someone who's already in introduces you. #id:c5.open.011
SOPHIE: At nine, I went home. It was time. #id:c5.open.012
OLLIE: How did you know it was time? #id:c5.open.013
SOPHIE: Okaasan let me know. In Kyoto, they let you know. You'll see. #id:c5.open.014
@show sophie normal
SOPHIE: I forgot my fan. In tea, you set your fan before your knees to bow. I bowed, I stood, I left it there. They found it beside her hand. #id:c5.open.015
SOPHIE: At eleven, the police were at my door. #id:c5.open.016
OLLIE: Haru? #id:c5.open.017
HARU: Kyoto. Where "what a lovely kimono" can mean six different things, and five of them are rude. I'll do my best. #id:c5.open.018
@hide
-> c5_ochaya

// ------------------------------------------------------------------ the tea house
=== c5_ochaya ===
@bg ochaya
@card 15 November, 1:00 p.m. / The Yūzuki tea house, Gion
@show mio normal
@profile mio
@teach okoshiyasu
MIO: 「[okoshiyasu]。」 #id:c5.och.001 #en:Welcome.
HARU: おこしやす: "welcome", Kyoto style. Softer than Tokyo's いらっしゃいませ. #id:c5.och.002
MIO: I'm Mio. I'm a shikomi: I'll be a maiko in a year, if I learn everything. #id:c5.och.003 #via
@show mio nervous
MIO: I found Okaasan. #id:c5.och.004 #via
-> hub

= hub
@bg ochaya
~ objective = "Search the tea house and talk to everyone."
+ [Look: The tea room] -> room
+ [Look: The tea-house kitchen] -> kitchen
+ [Talk: Mio] -> mio
+ [Talk: Ban, still on loan] -> ban
+ [Talk: The guest from Tokyo] -> sakaki
+ {c5_ready()} [Move: Call it a day] -> c5_night

= room
{
- room > 1:
  @hide
  The tea room. Tatami, the brazier, the alcove with its single flower. #id:c5.och.010
  -> hub
}
@hide
A tea room of eight tatami mats. An alcove with a scroll and one white camellia. In the middle, a square wooden brazier, an iron kettle on its coals. #id:c5.och.011
@show ban normal
BAN: She fell against the brazier. The iron rim. Fall or push, the doctors can't say. #id:c5.och.012 #via
@evidence fan
BAN: The French woman's fan was on the mat by her hand. That's most of the prosecution's case, and Amagi knows it. #id:c5.och.013 #via
HARU: Ollie. In the ash in the brazier. Paper. #id:c5.och.014
@sfx crinkle
@evidence contract
OLLIE: Half a contract. "Sakaki Development, Tokyo. Purchase of the Yūzuki tea house and the lane." It's not signed. #id:c5.och.015
HARU: Something glinting in the tatami, by the brazier. Down in the weave. #id:c5.och.016
@evidence link
OLLIE: A tiny gold link. Bent open, like it was pulled. #id:c5.och.017
BAN: Bracelet, maybe. I'll bag it. #id:c5.och.018 #via
-> hub

= kitchen
{
- kitchen > 1:
  @bg ochaya_kitchen
  @hide
  The kitchen. Spotless, except for one bowl. #id:c5.och.020
  -> hub
}
@bg ochaya_kitchen
@hide
A narrow kitchen with a stone floor and a back door to the alley. Every surface scrubbed. In the sink, one bowl, not washed. #id:c5.och.021
OLLIE: A rice bowl. A few grains, some cold tea, half a pickle. And under it, a crisp ten-thousand-yen note. #id:c5.och.022
HARU: The [chawan]. Same word as the inn's treasure. This one's ordinary. #id:c5.och.023
HARU: The money's strange, though. Tea houses never take cash on the night. They send a bill at the end of the month. #id:c5.och.024
OLLIE: So whoever left it didn't know that. #id:c5.och.025
{
- mio == 0:
  @show mio nervous
  MIO: I washed everything at ten past nine. That bowl wasn't there. #id:c5.och.027 #via
}
@evidence bowl
-> hub

= mio
{
- mio > 1:
  MIO: 「[okoshiyasu]……ちゃう、もう きはった……。」 #id:c5.och.030 #en:Welcome... no, you're already here...
  -> hub
}
@show mio nervous
MIO: Last night, at nine, I took tea in to Okaasan and her two guests. Sophie-san and the man from Tokyo. #id:c5.och.031 #via
MIO: At ten past nine I washed every dish. Okaasan checks the sink. At a quarter past I went out the back to the bathhouse. When I came back at half past ten... #id:c5.och.032 #via
MIO: Her hand was so cold. #id:c5.och.701 #via
@show mio normal
MIO: Would you like a sweet, Mr. Grant? 「おかし、いかがですか。」 #id:c5.och.033 #via
@teach kekkou
OLLIE: 「[kekkou]です！」 #id:c5.och.034 #en:No, thank you.
MIO: Oh. All right. #id:c5.och.035 #via
OLLIE: ...I said "great". #id:c5.och.036
HARU: You said "I'm fine without". けっこう: fine. Fine as in "splendid", and fine as in "no, thanks". Offered something, it's no. You've just turned down a chestnut sweet. #id:c5.och.037
@teach dosu
MIO: 「そう[dosu]。……そう です。……そう[dosu]。」 #id:c5.och.038 #en:That's right. ...That's right. ...That's right.
HARU: She's practising. どす: Kyoto's polite "is". Tokyo says です, Osaka や, Kyoto どす. #id:c5.och.039
MIO: Maiko have to speak Kyoto. I'm from Kagoshima. I've had three months. #id:c5.och.040 #via
OLLIE: I've had four cases. #id:c5.och.041
MIO: 「なかま[dosu]。」 #id:c5.och.042 #en:Then we're comrades.
MIO: Okaasan never wears jewellery, by the way. Not with kimono. If you're wondering. #id:c5.och.043 #via
-> hub

= ban
{
- ban > 1:
  BAN: Kyoto. Everybody's polite and I've no idea if anyone likes me. #id:c5.och.050 #via
  -> hub
}
@show ban normal
BAN: The loan got extended. Kyoto asked for me. I think because nobody else would come. #id:c5.och.051 #via
BAN: The geiko next door was practising her shamisen. Geiko, not geisha. I've been told. Twice. #id:c5.och.052 #via
BAN: She heard a thud through the wall at 9:45 exactly. Her lesson clock was right in front of her. #id:c5.och.801 #via
BAN: Kyoto's strange. First night in my lodgings, the landlady said: #id:c5.och.053 #via
@teach bubuzuke
BAN: 「[bubuzuke]でも どうどす？」 #id:c5.och.054 #en:Won't you have some rice in tea?
HARU: ぶぶづけ: Kyoto for rice with hot tea poured over it. A simple supper. #id:c5.och.055
BAN: So I said yes please. Best rice I ever had. The next morning she admired my watch. That afternoon she changed the locks. #id:c5.och.056 #via
OLLIE: [nandeyanen]. #id:c5.och.090
HARU: Detective. When a Kyoto host offers you ぶぶづけ, she means "it's late, you should go home". #id:c5.och.057
BAN: ...And the watch? #id:c5.och.058 #via
HARU: Tonight. I'll explain tonight. #id:c5.och.059
BAN: And at breakfast I said 「[honma][ya]」 to her. Maybe that didn't help. #id:c5.och.091 #via
-> hub

= sakaki
{
- sakaki > 1:
  SAKAKI: Still here? I'd have closed three deals by now. #id:c5.och.060 #via
  -> hub
}
@show sakaki beam
@profile sakaki
SAKAKI: Sakaki! Sakaki Development. I was here last night: I left at nine with the French girl. The old lady was fine. #id:c5.och.061 #via
@teach tokei
SAKAKI: 「この [tokei]、500まんえん！」 #id:c5.och.062 #en:This watch: five million yen!
HARU: とけい: a watch, or a clock. #id:c5.och.063
SAKAKI: The old lady loved it. 「ええ とけい してはりますなあ」, she said. "What a nice watch you're wearing." #id:c5.och.064 #via
HARU: …… #id:c5.och.065
SAKAKI: And my proposal? 「けっこうな おはなし」, she called it. A splendid proposal! We were practically family. #id:c5.och.066 #via
HARU: (Oh no.) #id:c5.och.067
SAKAKI: Here, for the young lady. For your trouble. #id:c5.och.068 #via
OLLIE: He's given you a ten-thousand-yen note. So new it squeaks. #id:c5.och.069
HARU: I'm going to frame it, and then I'm going to set fire to the frame. #id:c5.och.070
@evidence tip
-> hub

=== function c5_ready() ===
~ return (evidence ? "fan") && (evidence ? "contract") && (evidence ? "link") && (evidence ? "bowl") && (c5_ochaya.mio > 0) && (c5_ochaya.ban > 0) && (c5_ochaya.sakaki > 0)

// ------------------------------------------------------------------ evening
=== c5_night ===
@bg kamo
@hide
@music night
@card 15 November, 9:00 p.m. / The Kamo riverbank
~ objective = ""
HARU: In Kyoto I'd ask if you might possibly care for a little revision. I'm not from Kyoto. Old notes. #id:c5.night.090
@review 4
HARU: The watch. In Kyoto, nobody compliments your watch. They're telling you what time it is. #id:c5.night.001
@teach ikezu
HARU: Kyoto has a word for it: [ikezu]. Saying a nice thing that means a sharp one. #id:c5.night.002
HARU: Detective Ban's landlady went in steps. First the rice in tea. When she didn't take the hint, the watch. Then the locks. #id:c5.night.003
OLLIE: In Osaka she'd have just said [akan]. #id:c5.night.091
HARU: And Detective Ban would still have a key. Kyoto makes you work for it. #id:c5.night.092
OLLIE: And Sakaki thinks she loved his watch. #id:c5.night.004
HARU: And nobody says "look at the time" to a guest who's already on his way out. Pop quiz. A Kyoto host says 「ぶぶづけでも どうどす？」. You say: #id:c5.night.005
-> quiz
= quiz
* [はい、いただきます！]
  @mark bubuzuke 0
  HARU: "Yes please!" That's Detective Ban's answer. Detective Ban has moved twice. Try again. #id:c5.night.006
  -> quiz
* [おおきに。そろそろ しつれいします。]
  @mark bubuzuke 1
  HARU: "Thank you. I'll be on my way." Perfect. #id:c5.night.007
- HARU: She says 「ええ とけい してはりますなあ」. You say: #id:c5.night.008
-> quiz2
= quiz2
* [スイスせいです！]
  @mark tokei 0
  HARU: "It's Swiss!" She'll change the locks. Try again. #id:c5.night.009
  -> quiz2
* [もう こんな じかん！]
  @mark tokei 1
  HARU: "Goodness, look at the time!" And then you go. #id:c5.night.010
- OLLIE: What does a Kyoto person say when they actually want you to stay? #id:c5.night.011
HARU: Nobody knows. Scientists are working on it. ぶぶづけ as a supper: B. As a way of saying go home: A-plus. Goodnight, Orī-san. #id:c5.night.012
-> c5_trial
