// Case 7: The Sound of Snow — the trial. Haru's translation turns every sound word into
// "a sound"; the Japanese says which.
// Cross 1 (Arai): "At eleven, a sound: the window broke!" The sound was カチャ: point at it. A key,
// not glass. He heard ガシャン at 0:40 and ドサッ at 0:20, and filed them in other chapters.
// Question: who holds an office key? Stamp the key list: Mrs. Kitano (at the ramen pot with Ban)
// and Tsuji. Cross 2 (Tsuji): "everything at eleven; I heard him run off, キュッキュッ". Point at
// キュッキュッ: snow only squeaks below minus ten. Question: prove it. Stamp the weather log:
// −4°C at eleven, −12°C at twenty to one. Cross 3 (Tsuji): "at twenty to one I saw him go into
// his cabin". Stamp Ban's drift photo: the last prints climb the roof snow that buried the door
// at 0:20. Question: who wore the boots? Stamp the boots: frozen snow in the treads, put back
// in the lodge's drying room, where Callum, sealed in his cabin, never went again.

=== c7_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@day 1/13 1/14
@bg lobby
@music lobby
@card 14 January, 9:45 a.m. / Sapporo District Court, defendant lobby
@show callum worried
CALLUM: I've skied off a cornice in a whiteout. My knees didn't do this. #id:c7.court.001
OLLIE: Knees are allowed. #id:c7.court.002
HARU: The novelist's going to do the noises. When he does, don't look at me. Look at the Japanese. #id:c7.court.003
@bg court
@music kaitei
@hide
@card 14 January, 10:00 a.m. / Sapporo District Court, Courtroom 2
@show judge normal
JUDGE: 「だい7ごう じけん。」 #id:c7.court.701 #en:Case number seven.
JUDGE: Sapporo, Mr. Grant. I have brought a scarf. #id:c7.court.004 #via
JUDGE: The court is in session for the trial of Callum Reid, for theft. #id:c7.court.005 #via
@show amagi normal
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c7.court.006 #en:The prosecution is ready.
AMAGI: At eleven o'clock a witness heard the office window break. Three million yen were taken. The defendant's boot prints lead from that window to his door. #id:c7.court.007 #via
AMAGI: Then he took the boots back to the lodge by the packed path, which takes no prints, and went home the same way. #id:c7.court.009 #via
AMAGI: The witness: Mr. Shinpei Arai, novelist, a guest at the lodge. #id:c7.court.008 #via
-> c7_x1

// ------------------------------------------------------------------ cross 1: the novelist
=== c7_x1 ===
~ checkpoint = -> c7_x1
~ stmts = 5
~ stmt = 1
@show arai excited
ARAI: Arai Shinpei! Mystery writer! Nine volumes! I have never been in a court, and I am taking notes! #id:c7.x1.001 #via
@music jinmon restart
@cross What I heard (Mr. Arai)
HARU: (He'll tell it all in sounds, and I'll say "a sound". Listen to which one.) #id:c7.x1.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: ARAI: 11じ、わたしは へやで しょうせつを かいて いました。 #stmt #id:c7.x1.s1 #en:At eleven, I was in my room, writing my novel.
- 2: ARAI: じむしつは わたしの へやの したです。 #stmt #id:c7.x1.s2 #en:The office is right under my room.
- 3: ARAI: 11じに、[kacha]ッと おとが しました。まどが われたんです！ #stmt #id:c7.x1.s3 #en:At eleven, there was a sound. The window broke!
- 4: ARAI: はんにんは [yuki]の なかを にげて いきました。 #stmt #id:c7.x1.s4 #en:The culprit fled into the snow.
- 5: ARAI: その あとは、あさまで しずかでした。 #stmt #id:c7.x1.s5 #en:After that, all was quiet until morning.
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
HARU: (He heard something at eleven and decided it was the window. Which sound did he actually say?) #id:c7.x1.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Eleven exactly? #id:c7.x1.010
  ARAI: I had just finished chapter four. I always look at the clock when I finish a chapter. Eleven! #id:c7.x1.011 #via
- 2:
  OLLIE: Directly under? #id:c7.x1.012
  ARAI: Directly! I hear everything in that office. Mrs. Kitano counting money. Mr. Tsuji on the telephone, very worried, every night. #id:c7.x1.013 #via
- 3:
  OLLIE: What exactly did you hear? #id:c7.x1.014
  ARAI: 「[kacha]ッ！ です！ まどです！」 #id:c7.x1.015 #en:That sound! The window!
- 4:
  OLLIE: You saw the culprit? #id:c7.x1.016
  ARAI: I deduced the culprit. It's what I do. #id:c7.x1.017 #via
- 5:
  OLLIE: Nothing at all, all night? #id:c7.x1.018
  ARAI: Nothing to do with the robbery. A novelist saves the other sounds for his books. #id:c7.x1.019 #via
}
-> st

= present
{
- stmt == 3 && presented == "glass_photo":
  HARU: (The glass, broken from the inside, after the snow stopped. We'll want that. But first: what did he actually hear at eleven? Listen to the word.) #id:c7.x1.020
  -> st
- stmt == 4 && presented == "drift_photo":
  HARU: (The prints, yes. We'll need them later. First, what happened at eleven?) #id:c7.x1.021
  -> st
- stmt == 5 && (presented == "glass_photo" || presented == "drift_photo"):
  HARU: (Yes, there were more sounds that night. First, the one at eleven.) #id:c7.x1.025
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c7.x1.022 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "kacha":
  {
  - hint == 0:
    @mark kacha 1
  }
  -> win
- stmt == 4 && pointed == "yuki":
  HARU: (Snow, yes. There's a great deal of it. That isn't the problem.) #id:c7.x1.023
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c7.x1.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (You turned the office key yourself yesterday. What did it say? And what does a window say?) #id:c7.x1.030
- else:
  HARU: (He says the window broke at eleven. Find the sound he heard, and ask yourself whether glass makes it.) #id:c7.x1.031
}
-> st

= win
@stamp
@sfx kacha
OLLIE: カチャ. Mr. Arai heard カチャ at eleven. That isn't glass, Your Honour. It's something small and metal: a latch, a handle, a key. I turned the office key myself yesterday, and that is what it says. #id:c7.x1.040
OLLIE: Glass says ガシャン. Mr. Arai taught me that himself, with gestures. #id:c7.x1.041
@show arai normal
ARAI: 「……[kacha]。」 #id:c7.x1.042 #en:...That sound.
ARAI: 「[gashan]は……もっと あと。0じ40ぷん。」 #id:c7.x1.043 #en:The other sound was... later. Twenty to one.
ARAI: I never connected them! Eleven was the end of chapter four. Twenty to one was the middle of chapter six. Different chapters! #id:c7.x1.044 #via
ARAI: And at twenty past twelve, [dosa]. I thought: a body! I wrote three pages. It was the roof. #id:c7.x1.045 #via
HARU: (A key at eleven. The roof at twenty past twelve. The glass at twenty to one. He had the whole night in his ears, and filed it in the wrong order.) #id:c7.x1.046
OLLIE: And Mrs. Kitano found the office door locked in the morning. Somebody let themselves in at eleven and locked up after. The glass came later: Detective Ban photographed it lying on top of the fresh snow, outside. Broken from the inside, to look like a break-in. #id:c7.x1.047
@show amagi hit
AMAGI: 「……[kagi]。」 #id:c7.x1.048 #en:...A key.
AMAGI: Then the defendant took a key from the board. #id:c7.x1.049 #via
@endcross
-> c7_key

// ------------------------------------------------------------------ who holds a key?
=== c7_key ===
~ checkpoint = -> c7_key
@music kaitei
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Mr. Grant. Who holds a key to that office? #id:c7.key.001 #via
+ [@present]
  {
  - presented == "key_list": -> right
  - presented == "glass_photo":
    HARU: (That's the window. The judge is asking about the door.) #id:c7.key.002
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see a key in that, Mr. Grant. #id:c7.key.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The lodge's key list. Mrs. Kitano is strict about keys. The office has two, and they're never left on the board: their holders carry them. Mrs. Kitano, and her son-in-law, Mr. Tsuji. #id:c7.key.010
OLLIE: Mr. Reid has a cabin key and a locker key, and nothing else. #id:c7.key.011
BAN: (From the gallery) And at eleven Mrs. Kitano was in the kitchen making me ramen. Miso, butter, corn. I can vouch for every minute of it. #id:c7.key.012 #via
@show amagi hit
AMAGI: 「……つじさん。」 #id:c7.key.013 #en:...Mr. Tsuji.
AMAGI: Mr. Tsuji saw the culprit run from the window. The prosecution calls him. #id:c7.key.014 #via
-> c7_x2

// ------------------------------------------------------------------ cross 2: everything at eleven
=== c7_x2 ===
~ checkpoint = -> c7_x2
~ stmts = 5
~ stmt = 1
@show tsuji normal
TSUJI: Tsuji Kōhei. Snowmobile tours. Happy to help. #id:c7.x2.001 #via
@music jinmon restart
@cross Everything at eleven (Mr. Tsuji)
HARU: (He's very sure of the time. Listen to what he says he heard.) #id:c7.x2.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: TSUJI: 11じに、まどが われる おとを ききました。 #stmt #id:c7.x2.s1 #en:At eleven, I heard the window break.
- 2: TSUJI: へやの まどから、だれかが にげるのを みました。 #stmt #id:c7.x2.s2 #en:From my window, I saw someone running away.
- 3: TSUJI: [yuki]の うえを [kyukkyu]と はしって いきました。 #stmt #id:c7.x2.s3 #en:They ran off across the snow. Their feet made a sound.
- 4: TSUJI: スタッフの キャビンの ほうへ いきました。 #stmt #id:c7.x2.s4 #en:Towards the staff cabin.
- 5: TSUJI: そのあと、12じには ねて いました。 #stmt #id:c7.x2.s5 #en:After that, I was asleep by twelve.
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
HARU: (Everything at eleven, he says. One of those sounds couldn't have happened at eleven. Mrs. Kitano told us why, in the yard.) #id:c7.x2.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Mr. Arai heard a key at eleven, not glass. #id:c7.x2.010
  TSUJI: Novelists! He mixes things up. I looked at my clock. Eleven. #id:c7.x2.011 #via
- 2:
  OLLIE: Could you see who it was? #id:c7.x2.012
  TSUJI: Dark. Tall. Running like a ski instructor. #id:c7.x2.013 #via
- 3:
  OLLIE: You heard the footsteps from indoors? #id:c7.x2.014
  TSUJI: 「はい。[kyukkyu]、[kyukkyu]って。よく きこえました。」 #id:c7.x2.015 #en:Yes. Like that. I heard it very clearly.
- 4:
  OLLIE: Into the cabin? #id:c7.x2.016
  TSUJI: Towards it. Where else would he go? #id:c7.x2.017 #via
- 5:
  OLLIE: And you heard nothing after that? #id:c7.x2.018
  TSUJI: Slept like a stone. I work hard. #id:c7.x2.019 #via
}
-> st

= present
{
- stmt == 3 && presented == "weather_log":
  HARU: (That's the right page. First, show the court which word it catches. Point at it.) #id:c7.x2.020
  -> st
- stmt == 1 && presented == "glass_photo":
  HARU: (The glass was later; Mr. Arai has said so. Mr. Tsuji will only say novelists get muddled. What else does he say he heard?) #id:c7.x2.026
  -> st
- stmt == 4 && presented == "drift_photo":
  HARU: (The prints, yes. But he's still telling us it all happened at eleven. Break the eleven first.) #id:c7.x2.021
  -> st
- stmt == 2 && presented == "drift_photo":
  HARU: (One set of prints, and they climb a drift that fell at twenty past twelve. Nobody ran anywhere at eleven. But first, the sound he says he heard.) #id:c7.x2.025
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c7.x2.022 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "kyukkyu":
  {
  - hint == 0:
    @mark kyukkyu 1
  }
  -> win
- stmt == 3 && pointed == "yuki":
  HARU: (The snow, yes. What did it sound like? And when can snow sound like that?) #id:c7.x2.023
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c7.x2.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (When does snow go キュッキュッ? Mrs. Kitano told us. And what was it doing at eleven?) #id:c7.x2.030
- else:
  HARU: (He heard the culprit's feet on the snow. Which kind of feet-on-snow did he say it was?) #id:c7.x2.031
}
-> st

= win
@stamp
@sfx squeak
OLLIE: キュッキュッ. Mr. Tsuji heard the snow squeak. #id:c7.x2.040
OLLIE: Snow only squeaks like that when it's colder than minus ten. At eleven it had only just stopped snowing. Fresh snow, barely below freezing, doesn't squeak. It goes ザクザク, if it says anything at all. #id:c7.x2.041
OLLIE: Whatever Mr. Tsuji heard, he didn't hear it at eleven. #id:c7.x2.042
@show amagi normal
AMAGI: The defence's grasp of snow is touching. Mr. Grant is from England. Can he prove the temperature at eleven? #id:c7.x2.043 #via
@endcross
-> c7_cold

// ------------------------------------------------------------------ prove it
=== c7_cold ===
~ checkpoint = -> c7_cold
@music kaitei
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Mr. Grant? The temperature at eleven, and when the snow could have squeaked. #id:c7.cold.001 #via
+ [@present]
  {
  - presented == "weather_log": -> right
  - presented == "glass_photo":
    HARU: (The glass fell on fresh snow, yes. But the judge wants degrees. Who writes those down?) #id:c7.cold.002
    -> ask
  - else:
    JUDGE: The court sees no thermometer in that, Mr. Grant. #id:c7.cold.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The ski school's weather log, printed by its own station every ten minutes. Snow until eleven. Minus four at eleven. Minus ten at half past twelve. Minus twelve at twenty to one. #id:c7.cold.010
OLLIE: The snow outside that lodge couldn't squeak before half past twelve. At twenty to one, Mr. Arai heard the glass break. And Mr. Tsuji heard feet squeak across the yard, at a time he says he was asleep. #id:c7.cold.011
@show tsuji sweat
TSUJI: ...I got up for some water! Twenty to one, yes! I muddled the times! But I saw him. I saw him go into his cabin. His prints go right up to his door! #id:c7.cold.012 #via
@show judge normal
JUDGE: The witness will testify again. About twenty to one, this time. #id:c7.cold.013 #via
-> c7_x3

// ------------------------------------------------------------------ cross 3: twenty to one
=== c7_x3 ===
~ checkpoint = -> c7_x3
~ stmts = 5
~ stmt = 1
@show tsuji normal
@music saigo restart
@cross At twenty to one (Mr. Tsuji)
HARU: (New time, same story. He says Callum went in. Could anybody have got into that cabin?) #id:c7.x3.001
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: TSUJI: 0じ40ぷんに、みずを のみに おきました。 #stmt #id:c7.x3.s1 #en:At twenty to one, I got up for a drink of water.
- 2: TSUJI: カラムさんが [yuki]の なかを あるいて いました。 #stmt #id:c7.x3.s2 #en:Callum was walking through the snow.
- 3: TSUJI: カラムさんは キャビンに はいりました。 #stmt #id:c7.x3.s3 #en:Callum went into his cabin.
- 4: TSUJI: あしあとが キャビンの ドアまで あります。 #stmt #id:c7.x3.s4 #en:The footprints go right up to the cabin door.
- 5: TSUJI: その あと、[zutto] へやに いました。 #stmt #id:c7.x3.s5 #en:After that, I was in my room the whole time.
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
HARU: (He says Callum went in at twenty to one. What was in front of that door by then? Ban photographed it.) #id:c7.x3.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Water. At twenty to one. #id:c7.x3.010
  TSUJI: People get thirsty! #id:c7.x3.011 #via
- 2:
  OLLIE: It was dark. How do you know it was Mr. Reid? #id:c7.x3.012
  TSUJI: Tall. Ski boots. Going to his cabin. Who else? #id:c7.x3.013 #via
- 3:
  OLLIE: You saw the door open? #id:c7.x3.014
  TSUJI: I saw him go up to it, and then he wasn't there. So he went in. #id:c7.x3.015 #via
- 4:
  OLLIE: And none coming back? #id:c7.x3.016
  TSUJI: Of course not. He was inside, wasn't he? #id:c7.x3.017 #via
- 5:
  OLLIE: You never went near the drying room? #id:c7.x3.018
  TSUJI: Why would I? I don't ski. I drive. #id:c7.x3.019 #via
}
-> st

= present
{
- (stmt == 3 || stmt == 4) && presented == "drift_photo": -> win
- stmt == 2 && presented == "boots":
  HARU: (Whose feet were in them, yes. We'll get there. First: did whoever wore them get into that cabin?) #id:c7.x3.020
  -> st
- (stmt == 3 || stmt == 4) && presented == "boots":
  HARU: (Back on the lodge rack by morning, yes. Mr. Amagi says he took them back by the path. That only works if he could get in and out of that cabin. Could he?) #id:c7.x3.025
  -> st
- stmt == 1 && presented == "weather_log":
  HARU: (We've done the cold. Now the cabin door.) #id:c7.x3.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c7.x3.022 #via
}
-> penalty ->
-> st

= point
{
- stmt == 5 && pointed == "zutto":
  HARU: (The whole time, he says. Hold on to that. First: did anybody get into that cabin? Ban took a photograph.) #id:c7.x3.023
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c7.x3.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3 || stmt == 4:
  HARU: (Ban dug Callum out. What was in front of his door? And where are the last two footprints?) #id:c7.x3.030
- else:
  HARU: (He says Callum went in. Find the line, and show the court the door.) #id:c7.x3.031
}
-> st

= win
@stamp
OLLIE: Detective Ban's photograph, taken at seven before anybody trampled the yard. The prints go from under the office window to the cabin. The last two are on the drift itself, going up it. #id:c7.x3.040
OLLIE: That drift is the snow off the roof. It came down at twenty past twelve. Mr. Arai heard the ドサッ and wrote three pages about a body. Mr. Reid heard it from underneath, and looked at his watch. #id:c7.x3.041
OLLIE: So at twenty to one, whoever made those prints walked up to a door that had been buried for twenty minutes. They climbed onto the snow and found a wall. Nobody went into that cabin, Mr. Tsuji. Nobody could. #id:c7.x3.042
BAN: (From the gallery) A metre of it, packed and frozen. Forty minutes with a shovel. Mr. Reid was on the other side in his pyjamas, banging. #id:c7.x3.043 #via
@show tsuji sweat
TSUJI: Then... then somebody else did it! Anybody could have worn his boots! #id:c7.x3.044 #via
@show amagi hit
AMAGI: 「……ブーツ。」 #id:c7.x3.045 #en:...The boots.
AMAGI: The witness has said something useful at last. Somebody wore the defendant's boots. #id:c7.x3.046 #via
@endcross
-> c7_boots

// ------------------------------------------------------------------ who wore the boots?
=== c7_boots ===
~ checkpoint = -> c7_boots
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Anybody could have worn them, the witness says. Mr. Grant, where were the defendant's boots when the police came? #id:c7.boots.001 #via
+ [@present]
  {
  - presented == "boots": -> right
  - presented == "key_list":
    HARU: (The key got someone into the office at eleven. The judge is asking where the boots were in the morning. What was still in the treads?) #id:c7.boots.002
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court asked where the boots were, Mr. Grant. #id:c7.boots.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: Mr. Reid's ski boots, Your Honour, from the drying room inside the lodge. A fern on the heel. Snow in the treads, frozen solid. #id:c7.boots.010
OLLIE: He left them there dry at nine; Mrs. Kitano saw him. The heater goes off at eleven. Somebody wore them across the yard at twenty to one, and put them back on the rack, indoors, with the yard still in the treads. #id:c7.boots.011
OLLIE: Mr. Reid was sealed in his cabin from twenty past twelve until seven, and the police took him from his doorway. He never set foot in the lodge again. #id:c7.boots.012
-> c7_name

// ------------------------------------------------------------------ the defence names them
=== c7_name ===
~ checkpoint = -> c7_name
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Then the boots came back into the lodge on somebody's feet. The defence will name them. #id:c7.name.001 #via
+ [@name]
  {
  - presented == "tsuji": -> right
  - presented == "kitano":
    HARU: (She holds a key, yes. And at eleven she was making Ban's ramen. Who else carries one?) #id:c7.name.002
    -> ask
  - presented == "arai":
    HARU: (His room, his plot. But he hasn't got a key to that office. Whoever went in at eleven had one.) #id:c7.name.004
    -> ask
  - presented == "callum":
    HARU: (Ollie. That's our client. He was under a metre of snow.) #id:c7.name.005
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see how that person was in those boots, Mr. Grant. #id:c7.name.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: Someone with an office key at eleven. Someone awake at twenty to one, who heard the snow squeak under his own feet, and told this court so. Mr. Tsuji. #id:c7.boots.013
@show tsuji breakdown
@music none cut
@sfx shock
TSUJI: 「……[kyukkyu]……」 #id:c7.boots.014 #en:...That sound...
@music jihaku late
TSUJI: It was so loud. Every step. I thought the whole lodge would wake up. #id:c7.boots.015 #via
TSUJI: The tours lost money three winters running. I borrowed from people you don't borrow from. I took it at eleven, with my own key. Then I needed a thief who had no key. Callum lives alone, across the yard. #id:c7.boots.016 #via
TSUJI: I broke the window, from the inside, like an idiot. I put his boots on and walked to his door to leave prints going in. And the door was gone. A wall of snow. I went back by the path. #id:c7.boots.017 #via
TSUJI: It worked in volume four. #id:c7.boots.701 #via
@show arai normal
ARAI: Volume four?! The glass landed on top of the snow in volume four! That was a mistake! Nobody ever noticed! #id:c7.boots.702 #via
HARU: (And the snow told everyone. Every step.) #id:c7.boots.018
BAN: (From the gallery) The local police have the money. Snowmobile shed, inside a fuel can. I rang them during the last witness. Holiday. #id:c7.boots.019 #via
@show judge normal
JUDGE: Bailiff. #id:c7.boots.020 #via
@pose judge proverb
JUDGE: "A snowy year is a good harvest," they say up here. It was not a good year for snowmobile tours, Mr. Tsuji. And the snow kept every one of your steps. #id:c7.boots.021 #via
@pose judge normal
JUDGE: The court is ready to give its verdict. #id:c7.boots.022 #via
@music none
@verdict notguilty
-> c7_epilogue

=== c7_epilogue ===
~ in_trial = false
~ checkpoint = -> c7_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show callum grin
CALLUM: Free. In January. In Hokkaido. Best powder of the season out there, and I'm going to ski all of it. #id:c7.epi.001
CALLUM: Mate. Thank you. Is it おおきに? Somebody told me おおきに. #id:c7.epi.002
HARU: That's Osaka. Up here, try なまら ありがとう. なまら is Hokkaido for "very". #id:c7.epi.003
CALLUM: 「なまら ありがとう！」 #id:c7.epi.004 #en:Thanks a lot!
@show kitano smile
KITANO: 「グラントさん、ありがとう ございました。」 #id:c7.epi.005 #en:Mr. Grant, thank you so much.
KITANO: I don't know what I'll say to my daughter. But the lodge is still mine, and so is the money. Come and ski, for nothing. #id:c7.epi.006 #via
OLLIE: I can't ski. #id:c7.epi.007
KITANO: Callum will teach you. He's the best I've ever had. #id:c7.epi.008 #via
@show arai excited
ARAI: Mr. Grant! Volume ten! "The Sound of Snow Murders"! There was no murder, so I'll add one. You're in it. You're tall, dark and tragic. #id:c7.epi.009 #via
HARU: (Two out of three.) #id:c7.epi.010
@show amagi normal
AMAGI: 「グラントさん。……おみごと でした。」 #id:c7.epi.011 #en:Mr. Grant. ...Well done.
HARU: (おみごと. From Amagi, to the defence, in the lobby. Nine years a prosecutor, and nobody's heard him say that. I'm writing down the date.) #id:c7.epi.090
@hide
HARU: The most important word in the case, and I didn't translate it. #id:c7.epi.012
OLLIE: You told me you wouldn't. #id:c7.epi.013
HARU: And you listened. That's new. #id:c7.epi.014
HARU: 「[tsuuyaku]は [arimasen]。」 #id:c7.epi.091 #en:No interpreting. #read
OLLIE: Ranking? #id:c7.epi.015
@pose haru grade B+
HARU: You: B-plus. You still say きんこ like a duck. The snow? #id:c7.epi.016
@pose haru smile
@sfx squeak
HARU: S. It squeaks. #id:c7.epi.017
@music none
@bg none
@card 4 February, 9:00 a.m. / Hanzōmon Station, Tokyo
@sfx phone
OKADA: Ollie. New client. Theft, from a soba shop. They found the money in her bag. #id:c7.epi.701
OLLIE: I'm on the platform. Haru can read me the file on the way in. #id:c7.epi.702
OKADA: Haru can't read you this one. #id:c7.epi.703
OLLIE: Why not? #id:c7.epi.704
OKADA: Because it's Haru. #id:c7.epi.705
@sfx phone_off
@end c7
-> END
