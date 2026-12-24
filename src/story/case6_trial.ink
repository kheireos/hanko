// Case 6: Three Kinds of Hashi — the trial. Haru is the defendant, so every Japanese line
// Ollie reads alone (#solo: the line under it is his own guess). The court's interpreter
// translates only the defence's questions.
// Cross 1 (Detective Kuze): the screen shows the note as 「…橋に かくしたよ」. Stamp Hina's note:
// it is hiragana, はし, and the detective made the same guess Haru did. Cross 2 (Mr. Ōta):
// 「箸の ひきだしには さわって いません」: point at 箸 (or the drawer). Nobody has said where the
// money was hidden; and what he said was おはし, which nobody says of a bridge. Haru speaks for
// herself; stamp the canal camera: she searched the bridge until 1:20. Cross 3 (Ōta): "I never
// touched the money": stamp the cash. In it, a chopstick sleeve that reads 「はし」. Which はし?
// Ollie has to choose a reading, as Haru did, and this time with a reason: 端, Mr. End-seat.

=== c6_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@hide
@day 2/4 2/5
@bg lobby
@music lobby
@card 5 February, 9:45 a.m. / Tokyo District Court, defendant lobby
OLLIE: The lobby's very quiet without someone ranking the vending machines. #id:c6.court.001
@show haru dock
HARU: Third best in Tokyo. The corn soup is a crime. ...Five seals, Ollie. I won't be in your ear. Just read. #id:c6.court.002
@bg court
@music kaitei
@hide
@card 5 February, 10:00 a.m. / Tokyo District Court, Courtroom 2
@show judge normal
JUDGE: 「だい8ごう じけん。」 #solo #id:c6.court.701 #en:"Case number..." eight. That can't be right. I've only had seven.
JUDGE: Mr. Grant. Back in Tokyo, and on the other side of your own interpreter. #id:c6.court.003 #via:kirishima
@show kirishima normal
@profile kirishima
KIRISHIMA: Kirishima. Court interpreter. I will put the defence's questions into Japanese. The testimony is for the court, and the court speaks Japanese. #id:c6.court.004
KIRISHIMA: I am glass, Mr. Grant. You will see straight through me, to nothing at all. #id:c6.court.005
@show amagi normal
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #solo #id:c6.court.006 #en:"Ready", I think. He says it the same way every time.
AMAGI: 「しょうにん、くぜ けいじ。」 #solo #id:c6.court.007 #en:A witness... Kuze. Keiji: detective. I know that from Ban.
-> c6_x1

// ------------------------------------------------------------------ cross 1: Detective Kuze
=== c6_x1 ===
~ checkpoint = -> c6_x1
~ stmts = 5
~ stmt = 1
@show kuze normal
@profile kuze
KUZE: 「くぜです。」 #solo #id:c6.x1.001 #en:Kuze. Short and to the point.
@music jinmon restart
@cross The note (Detective Kuze)
OLLIE: (The screen's filling up with his testimony. Kanji. Just me and the screen.) #id:c6.x1.002
-> st

= st
{cred <= 0: -> c6_over}
{stmt:
- 1: KUZE: 3にちの 9じ30ぷんに、みせで メモを みました。 #stmt #solo #id:c6.x1.s1 #en:On the 3rd at 9:30, at the shop, he saw the note. Even I can read that much now.
- 2: KUZE: メモには 「[okane]、[hashi_bridge:橋]に [kakushita]よ」と ありました。 #stmt #solo #id:c6.x1.s2 #en:The note said... money, hid, and the tree one. Bridge.
- 3: KUZE: [tsuuyaku]の おのさんも 「ブリッジ」と いいました。 #stmt #solo #id:c6.x1.s3 #en:The interpreter, Ono, also said "bridge". In English, in katakana.
- 4: KUZE: [hashi_bridge:橋]には なにも ありませんでした。 #stmt #solo #id:c6.x1.s4 #en:At the bridge there was nothing.
- 5: KUZE: おのさんは わざと まちがえたのです。 #stmt #solo #id:c6.x1.s5 #en:Ono-san... something... machigaeta. Got it wrong. On purpose?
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
OLLIE: (Haru isn't going to tell me. Think. What did Hina actually write?) #id:c6.x1.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Who showed you the note? #id:c6.x1.010
  KIRISHIMA: The detective says the father handed it to him. #id:c6.x1.011
- 2:
  OLLIE: Those words exactly? #id:c6.x1.012
  KIRISHIMA: The detective says he has written exactly what the note said. #id:c6.x1.013
- 3:
  OLLIE: Did you agree with her? #id:c6.x1.014
  KIRISHIMA: The detective says there is a bridge outside. Any fool would agree. #id:c6.x1.015
  HARU: (He added "any fool". The detective didn't say that.) #id:c6.x1.032
- 4:
  OLLIE: How long did you search? #id:c6.x1.016
  KIRISHIMA: Until eleven. The detective says the canal is very cold. #id:c6.x1.017
- 5:
  OLLIE: On purpose? Why? #id:c6.x1.018
  KIRISHIMA: The detective says: two hundred thousand yen. #id:c6.x1.019
}
-> st

= present
{
- stmt == 2 && presented == "hina_note": -> win
- (stmt == 4 || stmt == 5) && presented == "hina_note":
  OLLIE: (The note will do it. But where on the screen does he say what the note said?) #id:c6.x1.020
  -> st
- stmt == 5 && presented == "cctv":
  OLLIE: (That's for later: what Haru did that night. First, what did the note say?) #id:c6.x1.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c6.x1.022 #via:kirishima
}
-> penalty ->
-> st

= point
{
- stmt == 2 && pointed == "hashi_bridge":
  OLLIE: (The tree one. Bridge. That's what he's written. But is that what Hina wrote? I can show them what she wrote.) #id:c6.x1.023
  -> st
- (stmt == 2 && (pointed == "okane" || pointed == "kakushita")) || (stmt == 3 && pointed == "tsuuyaku"):
  OLLIE: (That bit's right enough. It's something else on that line.) #id:c6.x1.024
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c6.x1.025 #via:kirishima
}
-> penalty ->
-> st

= hint
{
- stmt == 2:
  OLLIE: (Haru would say: look at the picture. A tree. Now look at Hina's note.) #id:c6.x1.030
- else:
  OLLIE: (He's put the note on the screen in kanji. Hina is seven. Did she write kanji?) #id:c6.x1.031
}
-> st

= win
@stamp
OLLIE: Hina's note, Your Honour. She's seven. She wrote it in hiragana: 「おかね、はしに かくしたよ」. はし. No tree, no bamboo, nobody standing at the edge. #id:c6.x1.040
OLLIE: The detective has written 橋, the bridge, because that's how he read it. There was a bridge outside the window. He made exactly the same guess as Ms. Ono. #id:c6.x1.041
OLLIE: Is the detective also on trial? #id:c6.x1.042
GALLERY: Ha! #id:c6.x1.043
@show kuze hit
KUZE: 「……ふつうは、橋です。」 #solo #id:c6.x1.044 #en:"Normally, it's bridge." The tree one. He says it quietly.
OLLIE: Normally? In a soba shop, detective? #id:c6.x1.047
@show judge normal
JUDGE: The point is made, Mr. Grant. But the money was in her bag. #id:c6.x1.045 #via:kirishima
AMAGI: 「しょうにん、おおた さん。」 #solo #id:c6.x1.046 #en:Witness: Ōta-san. The hero.
@endcross
-> c6_x2

// ------------------------------------------------------------------ cross 2: Mr. Ōta
=== c6_x2 ===
~ checkpoint = -> c6_x2
~ stmts = 4
~ stmt = 1
@show ota normal
OTA: 「おおたです！ はじめまして！」 #solo #id:c6.x2.001 #en:Ōta, how do you do. Very loud, very cheerful.
@music jinmon restart
@cross That night (Mr. Ōta)
OLLIE: (He's enjoying this. People say he's a hero.) #id:c6.x2.002
-> st

= st
{cred <= 0: -> c6_over}
{stmt:
- 1: OTA: 9じに、みせに はいりました。 #stmt #solo #id:c6.x2.s1 #en:At nine, he came into the shop.
- 2: OTA: どろぼうは [ura]から にげました。 #stmt #solo #id:c6.x2.s2 #en:The robber ran away out of the back. Ura: the back. I learned that one with a tuna.
- 3: OTA: みんなが [hashi_bridge:橋]へ いった とき、みせに のこりました。 #stmt #solo #id:c6.x2.s3 #en:When everyone went to the... はし... he stayed in the shop.
- 4: OTA: カウンターの [hashi_edge:端]に [zutto] すわって いました。 #stmt #solo #id:c6.x2.s4 #en:He sat at the はし of the counter. Zutto: the whole time.
- 5: OTA: お[hashi_chop:箸]の [hikidashi]なんか、さわって いません。 #stmt #solo #id:c6.x2.s5 #en:He never touched any... はし drawer. Very firmly.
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
OLLIE: (He never moved from the end seat, he says. The kitchen's right behind that counter. Push him.) #id:c6.x2.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Why did you come in? #id:c6.x2.010
  KIRISHIMA: The witness says he always comes on Wednesdays. For the duck soba. #id:c6.x2.011
- 2:
  OLLIE: Did you see his face? #id:c6.x2.012
  KIRISHIMA: The witness says only his back. Running. A coward. #id:c6.x2.013
- 3:
  OLLIE: Why didn't you go with them? #id:c6.x2.014
  KIRISHIMA: The witness says someone had to mind the shop, and the child upstairs. #id:c6.x2.015
- 4:
  OLLIE: The whole time? You never went into the kitchen? Not once? #id:c6.x2.016
  KIRISHIMA: The witness says he didn't move from his seat until he went home at half past ten. He wishes to add something. #id:c6.x2.017
  ~ stmts = 5
  ~ stmt = 5
- 5:
  OLLIE: Why would you? #id:c6.x2.018
  KIRISHIMA: The witness says exactly: why would he? #id:c6.x2.019
}
-> st

= present
{
- stmt == 5 && presented == "hina_note":
  OLLIE: (Hina's note only says はし. Which はし is on the screen in this line? And who told him that?) #id:c6.x2.020
  -> st
- stmt == 5 && presented == "cash":
  OLLIE: (Not yet. First: how does he know where the money was hidden?) #id:c6.x2.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c6.x2.022 #via:kirishima
}
-> penalty ->
-> st

= point
{
- stmt == 5 && pointed == "hashi_chop":
  {
  - hint == 0:
    @mark hashi_chop 1
  }
  -> win
- stmt == 5 && pointed == "hikidashi":
  {
  - hint == 0:
    @mark hikidashi 1
  }
  -> win
- stmt == 3 && pointed == "hashi_bridge":
  OLLIE: (The tree one: everyone went to the bridge. That's true.) #id:c6.x2.023
  -> st
- stmt == 4 && pointed == "hashi_edge":
  OLLIE: (The standing one: the end seat. He always sits there. That's true too.) #id:c6.x2.024
  -> st
- stmt == 4 && pointed == "zutto":
  {
  - stmts == 4:
    OLLIE: (ずっと: the whole time. Kanda said that too. Press him on it.) #id:c6.x2.027
  - else:
    OLLIE: (ずっと: the whole time. Then he added a line nobody asked him for. Read that one.) #id:c6.x2.028
  }
  -> st
- stmt == 2 && pointed == "ura":
  OLLIE: (The back door. Liam says so too.) #id:c6.x2.025
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c6.x2.026 #via:kirishima
}
-> penalty ->
-> st

= hint
{
- stmts == 4:
  OLLIE: (He says he sat in the end seat the whole time, with the kitchen right behind him and nobody watching. Press him on that line.) #id:c6.x2.033
- stmt == 5:
  OLLIE: (The screen shows the clerk's kanji. Never mind the screen: what did he actually say? And Ban said they'd kept the hiding place quiet.) #id:c6.x2.030
- else:
  OLLIE: (One of these はし is a place nobody has mentioned in this court. Find it.) #id:c6.x2.031
}
-> st

= win
@stamp tsuikyu
OLLIE: (Kanda. きんこ. Here we go again.) #id:c6.x2.048
OLLIE: The screen says 箸, but that's the clerk's choice of kanji, like the detective's 橋. What Mr. Ōta said was おはし. Nobody says "o-bridge". Nobody says "o-edge". おはし is chopsticks. #id:c6.x2.040
OLLIE: Mr. Ōta, nobody in this court has said where the money was hidden. Hina's note only says はし. The police kept the drawer quiet: the family, two detectives, and the defence. #id:c6.x2.041
OLLIE: So how do you know it was the chopstick drawer? #id:c6.x2.042
@show ota sweat
KIRISHIMA: The witness says... he guessed. Any fool knows children hide things in the chopsticks. #id:c6.x2.043
OLLIE: Then why did you let three people search a canal in February? #id:c6.x2.044
KIRISHIMA: The witness says it was not his place to correct the interpreter. #id:c6.x2.045
HARU: (...Ha.) #id:c6.x2.046
Amagi has stopped writing. #id:c6.x2.701
@show amagi normal
AMAGI: 「……では、ひこくにんに ききます。」 #solo #id:c6.x2.047 #en:"Then"... hikokunin: the defendant. He's going to question Haru.
@endcross
-> c6_haru

// ------------------------------------------------------------------ Haru speaks
=== c6_haru ===
~ checkpoint = -> c6_haru
@show kirishima normal
KIRISHIMA: The defendant will speak. I will interpret for the defence. #id:c6.haru.001
@show haru dock
HARU: No, thank you. I'll say it in Japanese. My lawyer can read. #id:c6.haru.002
HARU: 「わたしは [tsuuyaku]です。」 #solo #id:c6.haru.003 #en:"I am an interpreter." Her voice, with nobody under it.
HARU: 「はしを みて、[hashi_bridge:橋]だと おもいました。」 #solo #id:c6.haru.004 #en:She saw はし and thought: the tree one. Bridge.
HARU: 「まちがえました。でも、うそは ついて いません。」 #solo #id:c6.haru.005 #en:"I got it wrong." Machigaemashita. And... uso: a lie. "But I didn't lie."
HARU: 「よる、[zutto] [hashi_bridge:橋]で さがして いました。」 #solo #id:c6.haru.006 #en:That night... zutto, the whole time... at the bridge, searching.
-> ask
= ask
{cred <= 0: -> c6_over}
@show amagi normal
AMAGI: 「しょうこは ありません。」 #solo #id:c6.haru.007 #en:Shōko... evidence. "There's no evidence." I know that face.
+ [@present]
  {
  - presented == "cctv": -> right
  - presented == "hina_note":
    OLLIE: (The note shows anyone could read はし as bridge. But Amagi wants proof of what she did that night.) #id:c6.haru.008
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see the connection. #id:c6.haru.009 #via:kirishima
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The canal camera at Moriya Bridge, Your Honour. Everyone searches from 9:40. By eleven they've gone home. Except Ms. Ono: alone, with a flashlight, on her knees on the bank, until twenty past one in the morning. #id:c6.haru.010
OLLIE: A thief who knows the money's in a drawer doesn't spend four hours in a freezing canal looking for it. She believed it was the bridge. She's the only one who kept looking. #id:c6.haru.011
@show haru sad
HARU: 「……さむかった。」 #solo #id:c6.haru.012 #en:"...It was cold." That one I don't need a sticky note for.
@show amagi normal
AMAGI: 「では、かばんの おかねは？」 #solo #id:c6.haru.013 #en:"Then the money in the bag?" Kaban: bag. Okane: money.
@show judge normal
JUDGE: Mr. Ōta will return to the stand. #id:c6.haru.014 #via:kirishima
-> c6_x3

// ------------------------------------------------------------------ cross 3: Ōta and the bag
=== c6_x3 ===
~ checkpoint = -> c6_x3
~ stmts = 5
~ stmt = 1
@show ota sweat
@music saigo restart
@cross The bag (Mr. Ōta)
OLLIE: (He's sweating. Good. Read.) #id:c6.x3.001
-> st

= st
{cred <= 0: -> c6_over}
{stmt:
- 1: OTA: おのさんの かばんは いりぐちに ありました。 #stmt #solo #id:c6.x3.s1 #en:Ono-san's bag was by the entrance. On the hook.
- 2: OTA: わたしは かばんに さわって いません。 #stmt #solo #id:c6.x3.s2 #en:He didn't touch the bag.
- 3: OTA: [okane]も みて いません。 #stmt #solo #id:c6.x3.s3 #en:He never saw the money either.
- 4: OTA: 10じ30ぷんに いえに かえりました。 #stmt #solo #id:c6.x3.s4 #en:He went home at 10:30.
- 5: OTA: わたしの [hashi_chop:箸]は いつもの ところに あります。 #stmt #solo #id:c6.x3.s5 #en:His chopsticks are... in the usual place? Why tell us that?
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
OLLIE: (Two hundred thousand yen in Haru's bag, and something folded in with it. Have I read everything on it?) #id:c6.x3.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: You noticed her bag? #id:c6.x3.010
  KIRISHIMA: The witness says it was yellow. Hard to miss. #id:c6.x3.011
- 2:
  OLLIE: Not even to move it? #id:c6.x3.012
  KIRISHIMA: The witness says he is not the kind of man who touches a lady's bag. #id:c6.x3.013
- 3:
  OLLIE: Not even the envelope, on the counter? #id:c6.x3.014
  KIRISHIMA: The witness says the robber had gone by then, and so had the child, and so had the envelope. #id:c6.x3.015
- 4:
  OLLIE: Straight home? #id:c6.x3.016
  KIRISHIMA: The witness says yes. He was very tired from being a hero. #id:c6.x3.017
  HARU: (He added "a hero". Ōta said "tired".) #id:c6.x3.032
- 5:
  OLLIE: Your chopsticks? #id:c6.x3.018
  KIRISHIMA: The witness says regulars keep their own in the drawer, in a sleeve with their name on it. His are there now. Go and look. #id:c6.x3.019
}
-> st

= present
{
- (stmt == 2 || stmt == 3 || stmt == 5) && presented == "cash": -> win
- stmt == 4 && presented == "cctv":
  OLLIE: (The camera shows Haru's night, not his. What do we have that he touched?) #id:c6.x3.020
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c6.x3.021 #via:kirishima
}
-> penalty ->
-> st

= point
{
- stmt == 5 && pointed == "hashi_chop":
  OLLIE: (His chopsticks, in their sleeve with his name on it. Where else have I seen a sleeve like that?) #id:c6.x3.022
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c6.x3.023 #via:kirishima
}
-> penalty ->
-> st

= hint
{
- stmt == 5:
  OLLIE: (A chopstick sleeve with a name on it, folded in with the money in Haru's bag. Can I read the name now?) #id:c6.x3.030
- else:
  OLLIE: (He says he never touched the money. Read everything that came out of Haru's bag.) #id:c6.x3.031
}
-> st

= win
@stamp
OLLIE: The two hundred thousand yen from Ms. Ono's bag, Your Honour. Folded in with the notes, a paper chopstick sleeve from Moriya Soba, with one word on it: はし. #id:c6.x3.040
OLLIE: Regulars keep their own chopsticks in that drawer, and Mr. Byrne writes a nickname on every sleeve. #id:c6.x3.803
OLLIE: Your chopsticks are in the usual place, Mr. Ōta. Are they still in their sleeve? #id:c6.x3.041
@show ota sweat
KIRISHIMA: The witness says the sleeve only says "chopsticks". It could be anybody's. #id:c6.x3.042
@endcross
-> c6_sleeve

// Found guilty with Haru in the dock: Kirishima interprets, and she still picks Ollie up.
=== c6_over ===
@endcross
@verdict guilty
JUDGE: The court has heard enough. The defendant is found guilty. #id:c6.over.001 #via:kirishima
@show haru dock
HARU: Ollie. Look at me. No. That's not how this ends. #id:c6.over.002
HARU: Close your eyes. We go back to where it went wrong, and this time you read. #id:c6.over.003
-> game_over.back

// ------------------------------------------------------------------ which はし?
=== c6_sleeve ===
~ checkpoint = -> c6_sleeve
HARU: (Read it the way I should have, Ollie. With a reason.) #face:soft #id:c6.sleeve.004
-> ask
= ask
{cred <= 0: -> c6_over}
@show judge normal
JUDGE: The sleeve says 「はし」, Mr. Grant. The detective read it as chopsticks. Which はし does the defence say it is? #id:c6.sleeve.001 #via:kirishima
+ [橋]
  JUDGE: A bridge? On a chopstick sleeve, Mr. Grant? #id:c6.sleeve.002 #via:kirishima
  -> penalty ->
  -> ask
+ [箸]
  JUDGE: That is what the detective said, and it helps nobody. #id:c6.sleeve.003 #via:kirishima
  -> penalty ->
  -> ask
+ [端]
  -> right

= right
@stamp
OLLIE: 端. The one with the person standing. The edge, the end. #id:c6.sleeve.010
OLLIE: Every sleeve in that drawer has chopsticks in it. Nobody needs one that says so. #id:c6.sleeve.801
OLLIE: Mr. Byrne writes nicknames on the sleeves. Mr. Ōta has sat at the end of that counter every Wednesday for twenty years. He told me so himself: 「わたしは いつも カウンターの 端です」. #id:c6.sleeve.011
OLLIE: That sleeve isn't anybody's. It's Mr. End-seat's. #id:c6.sleeve.012
LIAM: (From the gallery) That's him! Hashi, the end seat! I wrote it myself! #id:c6.sleeve.013
OLLIE: I read はし as one thing, the way Ms. Ono did, the way the detective did. The difference is that this time I had a reason. #id:c6.sleeve.014
@show ota breakdown
@music none cut
@sfx shock
OTA: 「……すみません。」 #solo #id:c6.x3.043 #en:Sumimasen. Everyone in this country says it ten times a day. This time he means it.
@music jihaku late
KIRISHIMA: The witness says: the races. He owed money. He wore a mask and came in the back, and he did not say a word. Mr. Byrne would have known his voice. #id:c6.x3.044
KIRISHIMA: The child ran with the envelope. He ran round the block, took off the mask, and came in the front. #id:c6.x3.801
KIRISHIMA: He had seen her run into the kitchen. So when the interpreter read out "bridge", he knew which はし the child had meant, and he said nothing. #id:c6.x3.045
KIRISHIMA: When they had gone, he took the envelope from under the chopsticks, in the dark. He put two hundred thousand in her bag, and his own sleeve went in with it, caught in the notes. In the morning, he telephoned. #id:c6.x3.802
KIRISHIMA: The witness says: she was the outsider. Nobody would believe her over a man who has sat at that counter for twenty years. #id:c6.x3.046
@show ban lab
BAN: Found it. Under his futon: a million yen, a mask and a black windcheater. And the anonymous call came from the payphone outside his station. Only the man who put the money in her bag knew it was there. #id:c6.x3.047 #via:kirishima
@show judge normal
@pose judge proverb
JUDGE: "Even Kōbō slips with his brush," Ms. Ono. Even the great calligrapher made mistakes. A wrong reading is not a crime. Hiding behind one is. #id:c6.x3.048 #via:kirishima
@pose judge normal
JUDGE: The court is ready to give its verdict. #id:c6.x3.049 #via:kirishima
@endcross
@music none
@verdict notguilty
-> c6_epilogue

=== c6_epilogue ===
~ in_trial = false
~ checkpoint = -> c6_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show haru smile
HARU: You read it. All of it. On your own. #id:c6.epi.001
OLLIE: About a third of it. The rest I guessed. #id:c6.epi.002
HARU: Welcome to interpreting. #id:c6.epi.003
@show amagi english
AMAGI: Ms. Ono. For the record, I would have said "bridge" too. #id:c6.epi.004
HARU: ...Prosecutor Amagi. You spoke English. #id:c6.epi.018
AMAGI: I have always spoken English. I simply do not do it in court. #id:c6.epi.019
@show kirishima normal
HARU: And for the record, Mr. Kirishima: nobody said "any fool". Not once. You're not as glass as you think. #id:c6.epi.005
@show hina smile
HINA: 「おねえちゃん！ これ、あげる！」 #id:c6.epi.006 #en:Big sister! This is for you!
A paper napkin. On it, in huge wobbly strokes: 箸. #id:c6.epi.007
HARU: 「……[ookini]、ひなちゃん。」 #id:c6.epi.008 #en:...Thank you, Hina. #read
HARU: Osaka slips out when I'm happy. Don't tell anyone. #id:c6.epi.009
@hide
OLLIE: Haru. Ranking? #id:c6.epi.020
HARU: Say きんこ. #id:c6.epi.021
OLLIE: 「[kinko]。」 #id:c6.epi.022 #en:Safe.
HARU: ...No duck. A. #id:c6.epi.023
HARU: Ollie. From now on, when a word could mean three things, I'll tell you all three. #id:c6.epi.010
OLLIE: And I'll choose? #id:c6.epi.011
HARU: We'll choose. That's what a partner's for. #id:c6.epi.012
OLLIE: Your [aikata]. #id:c6.epi.013
HARU: Don't push it. #id:c6.epi.014
@sfx phone
OKADA: Ollie. Seven for seven. The committee has stopped calling it an experiment. And they want Haru on the official register of court interpreters. #id:c6.epi.015
@sfx phone_off
@pose haru glass
HARU: Me? In the courtroom, interpreting? Being glass? #id:c6.epi.016
@pose haru normal
OLLIE: Being you. #id:c6.epi.017
@music none
@show kirishima normal
KIRISHIMA: The form, Ms. Ono. Question three. "Have you interpreted for the police before?" #id:c6.epi.701
@show haru smile
HARU: Before this? Never. #id:c6.epi.702
@show kirishima normal
KIRISHIMA: That is not correct. Osaka, nine years ago. You were ten. #id:c6.epi.703
@show haru sad
HARU: That wasn't interpreting. A policeman asked me one question. Nobody even wrote it down. #id:c6.epi.704
@show kirishima normal
KIRISHIMA: Everybody wrote it down. #id:c6.epi.705
@end c6
-> END
