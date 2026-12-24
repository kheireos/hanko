// Case 6: The Sound of Snow — prologue and investigation. (The file keeps its old number.)
// Teaches sound words, which Japanese uses for nearly every noise there is, and which say what
// made the noise: カチャ (a key turning), ガシャン (glass breaking), ドサッ (something heavy and
// soft landing), and for snow underfoot, キュッキュッ (a squeak: only below about minus ten)
// and ザクザク (a crunch: milder). Plus ゆき and かぎ. In court Haru translates every sound
// word as "a sound", so the Japanese carries the evidence.
// The truth: Tsuji, the owner's son-in-law, runs the lodge's snowmobile tours and owes money to
// the wrong people. At 11:00 p.m., as the snow stopped, he opened the office with his own key
// (カチャ) and took the season's money, ¥3,000,000. He needed a thief from outside. At 0:20 the
// staff cabin's roof shed its snow (ドサッ) and buried Callum's door. At 0:40 (−12°C) Tsuji put
// on Callum's ski boots from the drying room (heater off since 11), broke the office window
// from the inside (ガシャン), climbed out and walked to the cabin to leave prints going in
// (キュッキュッ), found a wall of snow, climbed onto it, and came back by the packed path, which
// takes no prints. He put the boots back with the yard frozen in the treads. The novelist above
// the office heard every sound and wrote them into the wrong chapters.

=== c7_start ===
~ case_n = 6
~ in_trial = false
~ checkpoint = -> c7_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg none
@card 12 January, 11:00 p.m. / Shirakaba Lodge, Niseko, Hokkaido
@sfx kacha
カチャッ #id:c7.open.001 #sound
@card 13 January, 0:20 a.m. / Shirakaba Lodge
@sfx dosa
ドサッ #id:c7.open.002 #sound
@card 13 January, 0:40 a.m. / Shirakaba Lodge
@sfx gashan
ガシャン！ #id:c7.open.003 #sound
@sfx squeak
キュッ キュッ キュッ キュッ #id:c7.open.004 #sound
@bg visiting
@music snow
@card 13 January, 2:00 p.m. / Kutchan Police Station, Hokkaido
@evidence badge quiet
@profile haru quiet
HARU: Minus fourteen this morning. My eyelashes froze together. Okada said "ski lodge" and I packed for a hot spring. #id:c7.open.010
@teach tsuuyaku
HARU: Ono Haru, [tsuuyaku]. Okada had cards printed, with my own [hanko] on the back. #id:c7.open.090
HARU: つうやく: interpreting, or the interpreter. When a court says it, it means me. #id:c7.open.091
OLLIE: Haru. Client. #id:c7.open.011
@show callum worried
@profile callum quiet
CALLUM: You're the lawyer? The foreign one? Thank God. Callum Reid. Ski instructor at the Shirakaba Lodge, four seasons. From Wānaka, New Zealand. #id:c7.open.013
CALLUM: Somebody took the season's money out of the lodge office last night. Three million yen. And my boot prints go from the office window to my front door. #id:c7.open.014
OLLIE: Your boots? #id:c7.open.015
CALLUM: My ski boots. Fern on the heel; they're made at home, probably the only pair in Japan. I leave them in the lodge drying room every night at nine. House rule. Then I walk to my cabin in my snow boots. #id:c7.open.016
CALLUM: Last night I was in bed by half nine with a book. Something woke me after midnight: a great soft thump on the roof. Twenty past twelve on my watch. I thought, roof snow, and went back to sleep. #id:c7.open.017
CALLUM: At seven my door wouldn't open. I was buried in. I banged and yelled till somebody came with a shovel. #id:c7.open.801
HARU: And the police were waiting behind the shovel. #id:c7.open.018
CALLUM: Behind a little Tokyo detective on her ski holiday, in pink pyjamas. Then the police. #id:c7.open.019
OLLIE: ...Ban. #id:c7.open.020
@teach yuki
CALLUM: First word I learned in this country: 「[yuki]。」 #id:c7.open.021 #en:Snow.
HARU: ゆき: snow. Remember あめ, rain, from our first trial? Same sky, colder. #id:c7.open.022
CALLUM: And the office door was locked, and I haven't got a key to it. Ask anyone. #id:c7.open.023
@teach kagi
CALLUM: 「[kagi]は ふたつです。キャビンと、ロッカー。」 #id:c7.open.024 #en:I've got two keys. My cabin, and my locker.
HARU: かぎ: key. The same word does for the lock, too. #id:c7.open.025
OLLIE: I'll take the case, Callum. #id:c7.open.026
CALLUM: Sweet as. ...Sorry. That means thank you. Mostly. #id:c7.open.027
@hide
-> c7_lodge

// ------------------------------------------------------------------ the lodge
=== c7_lodge ===
@bg lodge
@card 13 January, 4:00 p.m. / Shirakaba Lodge, Niseko
@show ban normal
BAN: Grant. Haru. I'm on holiday. I want that on the record. I came here to ski, eat ramen and not be a detective. #id:c7.lo.001 #via
BAN: I lasted four days. #id:c7.lo.002 #via
HARU: On holiday, in that coat? With your badge on? #id:c7.lo.801
BAN: Warmer than your cardigan. And the badge gets me extra noodles. #id:c7.lo.802 #via
-> hub

= hub
@bg lodge
@pose ban normal
~ objective = "Search the lodge and talk to everyone who was here last night."
+ [Look: The lodge office] -> office
+ [Look: Outside, in the snow] -> yard
+ [Look: The drying room] -> drying
+ [Talk: Mrs. Kitano] -> kitano
+ [Talk: The novelist] -> arai
+ [Talk: The snowmobile man] -> tsuji
+ [Talk: Ban, on holiday] -> ban
+ {c7_ready()} [Move: Call it a day] -> c7_night

= office
{
- office > 1:
  @bg lodge_office
  @hide
  The office. An empty cash box, a broken window, and a draught with opinions. #id:c7.lo.010
  -> hub
}
@bg lodge_office
@hide
A small office behind the front desk: a desk with its drawer pulled out, and an empty cash box on the floor. The window over the desk is smashed, and the cold comes straight in. #id:c7.lo.011
@teach hikidashi
HARU: A [hikidashi], pulled right out. ひきだし: a drawer. The first place a thief looks, and the last place to hide anything. #id:c7.lo.090
@show kitano normal
KITANO: The season's money. Three million yen. I was taking it to the bank on Monday. #id:c7.lo.012 #via
OLLIE: Was the door locked this morning? #id:c7.lo.013
KITANO: Locked, the way I left it. It's an old lock. Try it. Mind the cord; the key stays on me. #id:c7.lo.014 #via
@sfx kacha
@teach kacha
HARU: Hear that? [kacha]. Not "click": カチャ. A small, neat, metal sound. A key, a latch, a door handle. Never glass. #id:c7.lo.015
HARU: Japanese has a word for nearly every sound there is. A key, a door, glass, snow. Translated, it's all "a noise", and you guess which. #id:c7.lo.016
OLLIE: The glass. Where's the glass? #id:c7.lo.017
HARU: Not in here. Hardly a sliver on the desk. It's all gone outside. #id:c7.lo.018
-> hub

= yard
{
- yard > 1:
  @bg snow_yard
  @hide
  The yard. The snow squeaks. Haru refuses to walk on it any more. #id:c7.lo.020
  -> hub
}
@bg snow_yard
@hide
Outside, the snow is knee-deep either side of a packed path. The main lodge, the broken office window, and fifty metres off, a little staff cabin with half a roof of snow slumped against its door, and a trench dug through the middle. #id:c7.lo.021
@sfx squeak
@pose haru outrage
HARU: ...It squeaks. Ollie. The snow SQUEAKS. #id:c7.lo.022
@pose haru normal
@show kitano smile
KITANO: 「きょうは さむいからね。」 #id:c7.lo.023 #en:It's because it's so cold today.
@teach kyukkyu
KITANO: 「[yuki]が [kyukkyu]って なるのは、マイナス10どより さむい ときだけ。」 #id:c7.lo.024 #en:Snow only makes that sound when it's colder than minus ten.
@teach zakuzaku
KITANO: 「あたたかい ひは、[zakuzaku]。」 #id:c7.lo.025 #en:On a warm day, it makes this one.
HARU: キュッキュッ: very cold snow, squeaking. ザクザク: soft snow, crunching. Children up here can tell you the temperature with their feet. #id:c7.lo.026
@show ban normal
BAN: Grant. Over here. I took photographs at seven, before the local police trampled everything. Holiday or not. #id:c7.lo.027 #via
@evidence glass_photo
BAN: The office window. All the glass is out here, lying on top of last night's fresh snow. Not a piece underneath. #id:c7.lo.028 #via
OLLIE: Broken from the inside. After the snow stopped. #id:c7.lo.029
BAN: Snow stopped at eleven. It's in Mrs. Kitano's weather log. #id:c7.lo.030 #via
@evidence drift_photo
BAN: And the footprints. Ski boots, a fern on the heel, from under the office window to the cabin. Nothing coming back; that packed path's like concrete, it takes no prints. #id:c7.lo.031 #via
BAN: They stop at the drift against his door. The last two are on the drift itself, going up it. I dug him out of there. Forty minutes with a shovel, before breakfast, on my holiday. #id:c7.lo.032 #via
@sfx dosa
@pose ban snow
The roof above Ban lets go. A sofa's worth of snow lands on her. #id:c7.lo.033
@teach dosa
HARU: [dosa]! That's ドサッ: something heavy and soft, landing. A sack of rice. A body, in a mystery novel. A roof's worth of snow on a detective. #id:c7.lo.034
BAN: ...I'm still eating, if anyone was worried. #id:c7.lo.035 #via
@pose ban normal
@teach kakushita
BAN: 「[onigiri]は [kakushita]。」 #id:c7.lo.091 #en:I hid the onigiri.
HARU: かくした: hid. It was in her hand a second ago. I was watching. #id:c7.lo.092
-> hub

= drying
{
- drying > 1:
  @bg drying_room
  @hide
  The drying room. Forty pairs of boots, and one pair with a story. #id:c7.lo.040
  -> hub
}
@bg drying_room
@hide
A narrow room off the lodge's back corridor, smelling of wet wool. Racks of ski boots, each pair under a paper name label. The heater runs on a timer, off at eleven at night, and the police have kept it off since. The room is nearly as cold as the yard. #id:c7.lo.041
HARU: The labels are in katakana. Go on, read me the pair with the fern on the heel. #id:c7.lo.042
OLLIE: カ... ラ... ム. Karamu. ...Callum. #id:c7.lo.043
HARU: Gold star. #id:c7.lo.044
@evidence boots
OLLIE: There's snow in the treads. Packed hard and frozen solid. In a drying room. #id:c7.lo.045
@show kitano normal
KITANO: Callum put those boots in at nine; I saw him. Dry as a bone, with the heater still on. #id:c7.lo.046 #via
HARU: Then somebody wore them outside after eleven, and put them back here with the snow still in them. #id:c7.lo.047
-> hub

= kitano
{
- kitano > 1:
  KITANO: 「さむいでしょう。おちゃ、どうぞ。」 #id:c7.lo.050 #en:You must be cold. Have some tea.
  -> hub
}
@show kitano normal
@profile kitano
KITANO: Kitano Yukiko. I've run this lodge for forty years. Callum is the best instructor I've ever had, and he did not take my money. #id:c7.lo.051 #via
OLLIE: I should say I'm sorry about all this. #id:c7.lo.701
@teach gomennasai
HARU: Not [gomennasai]! That's "I'm sorry, I did it". You'd be confessing to a burglary. #id:c7.lo.702
@teach taihen
HARU: Say [taihen]でしたね: "it's been hard for you." Nobody's to blame in that one. #id:c7.lo.703
OLLIE: 「[taihen]でしたね。」 #id:c7.lo.704 #en:^You^'ve had a hard time.
KITANO: 「ええ。……ありがとう。」 #id:c7.lo.705 #en:Yes. ...Thank you.
HARU: That's the other sorry. English uses one word for both. How does anyone get out of England alive? #id:c7.lo.706
OLLIE: Who has a key to the office? #id:c7.lo.052
@evidence key_list
KITANO: It's all on the board. I'm strict about keys. #id:c7.lo.053 #via
HARU: The key list by the front desk. Office: two keys, carried by their holders. The names are in hiragana: good practice. Callum: cabin, ski locker. #id:c7.lo.054
KITANO: Mine never leaves my neck. At eleven I was in the kitchen, making ramen for the detective. She eats a great deal for a small woman. #id:c7.lo.055 #via
@evidence weather_log
KITANO: And this is the ski school's weather log. The station prints it every ten minutes, all night. Avalanches don't sleep, so neither does the printer. #id:c7.lo.056 #via
OLLIE: Snow until eleven. Minus four at eleven. Minus ten at half past twelve. Minus twelve at twenty to one. #id:c7.lo.057
-> hub

= arai
{
- arai > 1:
  ARAI: 「ゴゴゴゴ……」 #id:c7.lo.060 #en:(A menacing rumble. It's for the novel.)
  -> hub
}
@show arai excited
@profile arai
ARAI: Arai! Arai Shinpei! "The Footprints in the Snow Murders", volumes one to nine! I write mysteries, and I write them in sound! #id:c7.lo.061 #via
ARAI: A good mystery is all sound. Listen. #id:c7.lo.062 #via
@teach gashan
@sfx gashan
ARAI: 「よる。[yuki]。そして……[gashan]！ まどが われる！」 #id:c7.lo.063 #en:Night. Snow. And then... a window breaks!
HARU: ガシャン: glass smashing, anything crashing to pieces. He did the hand gesture as well. #id:c7.lo.064
HARU: (Holding up a paperback from the lodge shelf) Volume four. "The window was broken from the inside. The footprints went in, and never came out." #id:c7.lo.711
OLLIE: (And his room is right over the office.) #id:c7.lo.712
OLLIE: Did you hear anything last night, Mr. Arai? #id:c7.lo.065
ARAI: At eleven exactly! I was at my desk; my room is right over the office. A sound from below. The window, breaking! I'll say so in court. I have never been in a court. I'm taking notes. #id:c7.lo.066 #via
HARU: (He didn't tell us which sound he heard. Only what he decided it was.) #id:c7.lo.067
-> hub

= tsuji
{
- tsuji > 1:
  TSUJI: Snowmobile tour? Half price for lawyers! #id:c7.lo.070 #via
  -> hub
}
@show tsuji normal
@profile tsuji
TSUJI: Tsuji. I run the snowmobile tours. Married to Mrs. Kitano's daughter. I heard it all. #id:c7.lo.071 #via
TSUJI: Eleven o'clock, the window went, and I saw somebody running off towards the staff cabin. Well. There's only one person in the staff cabin. #id:c7.lo.072 #via
TSUJI: Then I went back to bed. Asleep by twelve. Slept like a stone. #id:c7.lo.074 #via
-> hub

= ban
{
- ban > 1:
  BAN: Holiday. Holiday. Holiday. #id:c7.lo.080 #via
  -> hub
}
@show ban normal
BAN: At seven I heard banging from under the snow at the cabin. Mr. Reid, shouting. So I dug. #id:c7.lo.081 #via
BAN: The door was under a metre of roof snow, packed and frozen. Nobody had opened that door since the roof came down. #id:c7.lo.082 #via
OLLIE: Mr. Reid heard it come down at twenty past twelve. Did you? #id:c7.lo.083
BAN: I sleep like the dead on holiday. The novelist will have heard it. He hears everything, and he tells you about it. #id:c7.lo.084 #via
-> hub

=== function c7_ready() ===
~ return (evidence ? "key_list") && (evidence ? "glass_photo") && (evidence ? "drift_photo") && (evidence ? "weather_log") && (evidence ? "boots") && (c7_lodge.office > 0) && (c7_lodge.arai > 0) && (c7_lodge.tsuji > 0) && (c7_lodge.ban > 0)

// ------------------------------------------------------------------ evening
=== c7_night ===
@bg lodge_night
@hide
@music night
@card 13 January, 10:00 p.m. / Shirakaba Lodge, by the stove
~ objective = ""
HARU: Old notes first, by the fire. If you've forgotten the Osaka ones, blame the cold. It's a good excuse. Use it. #id:c7.night.090
@review 4 tsuuyaku
HARU: Pop quiz, in front of a real fire. Japanese has thousands of sound words; manga is made of them. Translators get "bang" and cry. #id:c7.night.001
HARU: A key turns in a lock. Japanese hears: #id:c7.night.002
-> quiz
= quiz
* [ガシャン]
  @mark gashan 0
  HARU: That's the window, not the key. Try again. #id:c7.night.003
  -> quiz
* [カチャ]
  @mark kacha 1
  HARU: Yes. Small, neat, metal. #id:c7.night.004
* [ドサッ]
  @mark dosa 0
  HARU: That's the roof landing on Ban. Try again. #id:c7.night.005
  -> quiz
- HARU: Minus twelve, and someone walks across the yard. Their feet go: #id:c7.night.006
-> quiz2
= quiz2
* [ザクザク]
  @mark zakuzaku 0
  HARU: That's a mild day. Think colder. Think frozen eyelashes. #id:c7.night.007
  -> quiz2
* [キュッキュッ]
  @mark kyukkyu 1
  HARU: Yes. Squeaking snow. Under minus ten, and not before. #id:c7.night.008
- OLLIE: So a sound word is a witness. It tells you what made it. #id:c7.night.009
HARU: And sometimes when. Tomorrow, in court, I'll translate every one of them as "a sound". I'm not allowed to invent words for them. The Japanese is yours, Ollie. #id:c7.night.010
-> c7_trial
