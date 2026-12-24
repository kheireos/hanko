// Case 1: The Night Shift — the trial.
// Cross 1 (Ban) teaches Ask and Stamp. Cross 2 (Mrs. Sakai) teaches pointing at Haru's
// pink words, then the defence's own move backfires. Cross 3 (Kanda) is the first solo
// read: Haru has run for the weather report and only the player's notes are left; he
// claims to know the safe is empty. Cross 4 (Kanda again, Haru back) closes it with the
// onigiri wrapper rolled up in his umbrella.
// Near misses (the right evidence on the wrong line, or too early) never cost a seal.

=== c1_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@day 6/14 6/15
@bg lobby
@music lobby
@card 15 June, 9:45 a.m. / Tokyo District Court, defendant lobby
@show leo worried
LEO: I didn't sleep. I counted ceiling tiles. Four hundred and twelve. #id:c1.court.001
HARU: I've never been inside a courtroom. Only on TV. On TV everyone shouts. #id:c1.court.002
HARU: Remember: in there I'm a window. Pink means me. #id:c1.court.003
OLLIE: And when I object? #id:c1.court.004
HARU: You don't shout. It's the new court's rule: the defence marks a contradiction on the record with the firm's seal. #id:c1.court.005
HARU: You get five seals. Stamp something that isn't a contradiction and the judge takes one away. Lose them all, and he stops listening. #id:c1.court.006
@bg court
@music kaitei
@hide
@card 15 June, 10:00 a.m. / Tokyo District Court, Courtroom 2
@show judge normal
@profile judge quiet
JUDGE: 「だい2ごう じけん。」 #id:c1.court.701 #en:Case number two.
OLLIE: (Two? I thought we were the first.) #id:c1.court.702
HARU: (Somebody probably spilled tea on number one.) #id:c1.court.703
JUDGE: The court is in session for the trial of Leo Santos, for robbery and assault. #id:c1.court.007 #via
@pose judge proverb
JUDGE: In this experiment the defence may be led by a foreign lawyer, with an interpreter. Do not make me regret it, Mr. Grant. "Haste makes waste." #id:c1.court.008 #via
@pose judge normal
@show amagi normal
@profile amagi quiet
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c1.court.009 #en:The prosecution is ready.
OLLIE: (I bet he irons his socks.) #id:c1.court.010
AMAGI: 「はい。」 #id:c1.court.012 #en:Yes.
HARU: (Ollie. You said that in English. Under your breath. And he answered.) #id:c1.court.013
OLLIE: (So he understands every word. He just won't say one.) #id:c1.court.016
AMAGI: The facts are simple. One clerk. One register. One thief. The prosecution calls Detective Ban. #id:c1.court.011 #via
-> c1_x1

// ------------------------------------------------------------------ cross 1: Ban
=== c1_x1 ===
~ checkpoint = -> c1_x1
~ stmts = 4
~ stmt = 1
@show ban normal
BAN: Ban, Sumida police. I'll keep it short. I haven't had lunch. #id:c1.x1.001 #via
@music jinmon restart
@cross The night of the crime (Detective Ban)
HARU: (Her testimony comes one line at a time. Swipe, or use the arrows, to move between them.) #id:c1.x1.002
HARU: (Ask makes her say more about the line on screen. If a line fights with our evidence, Stamp it, like you did to her crisps. Only now each wrong stamp costs a seal.) #id:c1.x1.003
HARU: (Stuck? Tap Hint and I'll slip you a note. Hints never cost a seal.) #id:c1.x1.005
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: BAN: 2じ50ぷん、[reo]さんは [reji]の [okane]を とりました。 #stmt #id:c1.x1.s1 #en:At 2:50, Leo took the money from the register.
- 2: BAN: 3じごろ、てんちょうが なぐられました。 #stmt #id:c1.x1.s2 #en:At around three, the manager was struck.
- 3: BAN: その とき、[reo]さんは じむしつに いました。 #stmt #id:c1.x1.s3 #en:At that time, Leo was in the back office.
- 4: BAN: 3じ10ぷん、[reo]さんが けいさつに でんわしました。 #stmt #id:c1.x1.s4 #en:At 3:10, Leo phoned the police.
}
+ [@prev]
  ~ stmt = stmt - 1
  -> st
+ [@next] -> next
+ [@press] -> press
+ [@present] -> present
+ [@hint] -> hint

= next
{
- stmt < stmts:
  ~ stmt = stmt + 1
  -> st
}
HARU: (That's all of it. Which line doesn't fit what we found? Let's go round again.) #id:c1.x1.004
~ stmt = 1
-> st

= press
~ c1_x1_pressed = c1_x1_pressed + 1
{stmt:
- 1:
  OLLIE: Took the money. You're sure of that? #id:c1.x1.010
  BAN: The ceiling camera. Blue uniform at the register at 2:50, cash in hand. One clerk on duty. Him. #id:c1.x1.011 #via
  {
  - not c1_glass:
    ~ c1_glass = true
    Ban adds something, low, to the bench. Haru stops. She doesn't translate it. #id:c1.x1.050
    @show leo worried
    LEO: What did she say? Haru? #id:c1.x1.051
    HARU: She said: "Foreign night clerks. It's always the same. A year here, then gone with the money." #id:c1.x1.052
    HARU: (A window. Every word. I hate being a window.) #id:c1.x1.053
    @show ban normal
  }
- 2:
  OLLIE: Around three. How do you know? #id:c1.x1.012
  BAN: The doctors. The manager remembers nothing of the night. Struck from behind, at his desk. #id:c1.x1.013 #via
- 3:
  OLLIE: In the back office. You're certain? #id:c1.x1.014
  BAN: Where else? The office, the corridor, the cooler. That's the whole back of the shop. #id:c1.x1.015 #via
  HARU: (The cooler... She said the cooler.) #id:c1.x1.016
- 4:
  OLLIE: He called the police himself. Hardly the act of a robber. #id:c1.x1.017
  BAN: Or the act of a clever one. #id:c1.x1.018 #via
}
-> st

= present
{
- stmt == 3 && presented == "scanner": -> win
- presented == "journal" && stmt == 1:
  HARU: (Not yet! The journal tells everyone where the money went. Remember the trap: first let's see who knows about the safe without being told.) #id:c1.x1.023
  -> st
- presented == "camera_back" && stmt == 1:
  BAN: That's my photo. It agrees with me. #id:c1.x1.020 #via
- presented == "scanner":
  JUDGE: A stock scanner. And how does it contradict this particular statement? #id:c1.x1.021 #via
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c1.x1.022 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (She says where Leo was at three. Do we have anything that says where he really was at three?) #id:c1.x1.030
- else:
  HARU: (Leo told us times and places. Which of her times and places can our evidence argue with?) #id:c1.x1.031
}
-> st

= win
@stamp
OLLIE: Detective. You say that at three o'clock Leo was in the back office. #id:c1.x1.040
OLLIE: Then explain his stock scanner. It logged a scan in the walk-in cooler every minute from 2:56 to 3:07. #id:c1.x1.041
@pose ban annoyed
BAN: ...! #id:c1.x1.042
@show amagi normal
AMAGI: 「スキャナーが れいぞうこに あっただけです。」 #id:c1.x1.044 #en:That only shows the scanner was in the cooler.
OLLIE: Eleven minutes, a scan every minute, no gaps. Someone was holding it. At three, Leo's job was the stock count. #id:c1.x1.045
JUDGE: The court accepts that the defendant appears to have been in the cooler from 2:56. Detective? #id:c1.x1.046 #via
@show ban annoyed
BAN: ...The doctors said around three. And the manager's last entry in his ledger is 3:00. Hm. #id:c1.x1.047 #via
JUDGE: Then when the manager was struck, the defendant was counting stock. But the money, Detective, was taken at 2:50. Next witness. #id:c1.x1.048 #via
@endcross
@teach mujun
HARU: (See the seal? 矛盾. むじゅん. Contradiction. A spear and a shield. You'll be stamping it a lot.) #id:c1.x1.043
HARU: (A seal well spent. Leo has an alibi for three o'clock. Not for 2:50.) #id:c1.x1.049
-> c1_x2

// ------------------------------------------------------------------ cross 2: Mrs. Sakai
=== c1_x2 ===
~ checkpoint = -> c1_x2
~ stmts = 5
~ stmt = 1
@show amagi normal
AMAGI: The prosecution calls an eyewitness. Mrs. Sakai, a customer. #id:c1.x2.001 #via
@show sakai normal
@profile sakai
SAKAI: Sakai Fumiko, seventy-eight. I can't sleep, so I buy milk in the middle of the night. At my age you take your walks when you can. #id:c1.x2.002 #via
JUDGE: Tell the court what you saw. #id:c1.x2.003 #via
@music jinmon restart
@cross What I saw (Mrs. Sakai)
HARU: (One more thing you can do now. If a single word is wrong, tap it, then tap Point. Hers, or one of my pink ones. A wrong point costs a seal, same as a wrong stamp.) #id:c1.x2.004
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: SAKAI: 2じ50ぷんごろ、[gyuunyuu]を かいに いきました。 #stmt #id:c1.x2.s1 #en:At about ten to three, I went to buy milk.
- 2: SAKAI: [reji]に [aoi] ふくの [hito]が いました。 #stmt #id:c1.x2.s2 #en:There was a person in blue clothes at the register.
- 3: SAKAI: [reji]から [okane]を とって いました。 #stmt #id:c1.x2.s3 #en:^He:who^ was taking money out of the register.
- 4: SAKAI: たくさんの [okane]でした。 #stmt #id:c1.x2.s4 #en:It was a lot of money.
- 5: SAKAI: わたしは この めで みました。 #stmt #id:c1.x2.s5 #en:I saw it with my own eyes.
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
HARU: (That's her whole account. She's not lying, Ollie. So what is she not saying?) #id:c1.x2.005
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Do you go at the same time every night? #id:c1.x2.010
  SAKAI: Every night. The nice foreign boy is always there. He says irasshaimase like a song. #id:c1.x2.011 #via
- 2:
  OLLIE: Blue clothes. The shop uniform? #id:c1.x2.012
  SAKAI: Of course. They all wear it. #id:c1.x2.013 #via
  HARU: (Leo, Kanda, the manager. All blue.) #id:c1.x2.014
- 3:
  OLLIE: Taking money out of the register. Can you describe it? #id:c1.x2.015
  SAKAI: Both hands. A big fold of notes. Right out of the drawer. #id:c1.x2.016 #via
- 4:
  OLLIE: How much? #id:c1.x2.017
  SAKAI: More than my pension sees in a month. #id:c1.x2.018 #via
- 5:
  OLLIE: Your eyesight is good? #id:c1.x2.019
  SAKAI: Better than my knees, young man. #id:c1.x2.020 #via
}
-> st

= present
{
- presented == "journal" && (stmt == 3 || stmt == 4):
  HARU: (Not yet. If we show where the money went now, whoever took it out of the safe hears it too. Remember the trap.) #id:c1.x2.026
  -> st
- presented == "camera_back" && (stmt == 2 || stmt == 3):
  SAKAI: Yes! That's just what I saw. #id:c1.x2.021 #via
  JUDGE: The photograph confirms her testimony, Mr. Grant. It doesn't contradict it. #id:c1.x2.022 #via
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c1.x2.023 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "who": -> win
- pointed == "reji" || pointed == "okane":
  JUDGE: The register. The money. Yes, that is her testimony. What of it? #id:c1.x2.024 #via
- else:
  JUDGE: The defence is pointing at... nothing in particular, it seems. #id:c1.x2.025 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (Read my translation of this one. Is every word in it really hers?) #id:c1.x2.030
- else:
  HARU: (Somewhere in her testimony, I had to add a word. Find the pink.) #id:c1.x2.031
}
-> st

= win
@stamp
OLLIE: Mrs. Sakai. You said someone was taking money out of the register. #id:c1.x2.040
OLLIE: My interpreter wrote "he": her translation needed somebody in it. You never said who. #id:c1.x2.041
HARU: (It's true. There's no "he" in the Japanese. Nobody in that sentence at all.) #id:c1.x2.042
@show sakai unsure
SAKAI: 「うしろ すがたしか みて いません。」 #id:c1.x2.043 #en:I only saw ^them^ from behind.
HARU: (And again: "them" is mine. She still hasn't said who.) #id:c1.x2.044
SAKAI: I just assumed it was the nice foreign boy. It's always him at night. #id:c1.x2.045 #via
@endcross
-> c1_backfire

=== c1_backfire ===
~ checkpoint = -> c1_backfire
JUDGE: The witness saw only a back. #id:c1.back.011 #via
OLLIE: (It was Leo. He told me so himself. I can't say it wasn't. I can say they haven't proved it.) #id:c1.back.012
@show judge normal
JUDGE: Does the defence have evidence that the person at the register was someone else? #id:c1.back.001 #via
+ [@present]
  {
  - presented == "camera_back":
    OLLIE: The prosecution's own still, Your Honour. A back in a blue uniform, and no face. It proves a uniform, not a man. #id:c1.back.002
  - else:
    OLLIE: Er. Rather, Your Honour: nothing in this case shows that person's face. All anybody saw was a uniform. #id:c1.back.003
  }
  -> turn

= turn
@show amagi smirk
AMAGI: 「ふっ。」 #id:c1.back.004 #en:(A small laugh.)
AMAGI: The defence would like a face. The prosecution is happy to oblige. The door camera, 2:50 a.m. #id:c1.back.005 #via
@evidence camera_front
@sfx gallery
The gallery murmurs. On the screen: Leo, at the register, a thick fold of notes in his hands. #id:c1.back.006
@show leo shout
LEO: Yes, that's me! Of course it's me! I never said it wasn't me! I was doing the... #id:c1.back.007
OLLIE: Leo. Not now. #id:c1.back.008
HARU: (Good. Not a word about where the money went. Not yet.) #id:c1.back.009
@show judge normal
JUDGE: The defence's own question has shown who was at the register. Unless the defence can place anyone else in that shop, the court is ready to rule. #id:c1.back.010 #via
-> c1_who

=== c1_who ===
~ checkpoint = -> c1_who
@music kaitei
-> ask
= ask
{cred <= 0: -> game_over}
JUDGE: Is there any evidence that anyone else was in Kumo Mart that night? Anyone besides the defendant and the victim? #id:c1.who.001 #via
+ [@present]
  {
  - presented == "umbrella": -> right
  - presented == "wrapper":
    JUDGE: Someone ate a rice ball. In a shop that sells rice balls. #id:c1.who.002 #via
    HARU: (So close. But it doesn't say whose. Something with a name on it?) #id:c1.who.003
    -> ask
  - presented == "ledger":
    JUDGE: The victim was there, yes, Mr. Grant. That is how he came to be hit. #id:c1.who.005 #via
    -> ask
  - else:
    JUDGE: And how does that put anyone else in the shop? #id:c1.who.004 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: This umbrella was in the stand by the staff door. The police tag says it was soaking wet when they arrived at 3:15 a.m. #id:c1.who.010
OLLIE: Under the police tag there's a name label. Not Leo's. It says かんだ. Kanda. The assistant manager. #id:c1.who.011
@show amagi normal
AMAGI: 「[kanda:かんださん]は [zutto] [ie]に いました。」 #id:c1.who.012 #en:Kanda-san was at home the whole time.
OLLIE: (Zutto. Ie. The whole time, at home. The same words as Ban's notes. Word for word.) #id:c1.who.013
AMAGI: He is outside. He came to speak for the defendant's character, out of kindness. The prosecution will call him, and this will end. #id:c1.who.014 #via
JUDGE: Very well. A fifteen-minute recess, and then Mr. Kanda. #id:c1.who.015 #via
-> c1_recess

=== c1_recess ===
~ checkpoint = -> c1_recess
@bg lobby
@music lobby
@show leo worried
LEO: Kanda-san? He's always nice to me. He gives me his leftover bento... #id:c1.rec.001
HARU: The umbrella was wet at 3:15. So it came in from the rain. But if it rained all week, he'll say he left it there days ago. #id:c1.rec.002
OLLIE: We need to know when it rained. #id:c1.rec.003
HARU: The weather office keeps records. Certified printouts, over the counter. Two stops from here. #id:c1.rec.004
OLLIE: Fifteen minutes, Haru. #id:c1.rec.005
HARU: I'm third in my university's relay rankings. ...Fourth. Fine. Hold out your sleeve. #id:c1.rec.006
@teach ame
HARU: [ame]. Rain. If anyone in there says it, you'll know. #id:c1.rec.007
HARU: And Ollie: listen to what he says, not what you expect him to mean. If he knows something nobody told him, call him on it. #id:c1.rec.008
Haru is already running, her sticky-note pad bouncing on its string. #id:c1.rec.009
LEO: Mr. Orī. Who's going to translate? #id:c1.rec.010
OLLIE: ...Me. #id:c1.rec.011
-> c1_x3

// ------------------------------------------------------------------ cross 3: Kanda, no interpreter
// The solo read. Ollie's lines under each statement describe tone and gesture only:
// he never translates a word from Haru's notes, so reading is the player's job.
=== c1_x3 ===
~ checkpoint = -> c1_x3
~ stmts = 5
~ c1_asked = false
~ stmt = 1
@bg court
@music hitori
@show judge normal
JUDGE: 「べんごにんの つうやくは……？　まちません。つづけます。」 #solo #id:c1.x3.001 #en:He looks at Haru's empty chair, then at the clock, and carries on.
OLLIE: (No Haru. Just me, and her notes.) #id:c1.x3.002
@show kanda normal
@profile kanda quiet
KANDA: 「[kanda]です。よろしく おねがいします。」 #solo #id:c1.x3.003 #en:A small bow. He's introducing himself. That much I know.
@show amagi normal
AMAGI: 「では、その よるの ことを はなして ください。」 #solo #id:c1.x3.004 #en:Amagi gestures to him. Off we go.
@cross That night (Kanda), no interpreter
OLLIE: (The words on Haru's notes light up. Tap one to read her note. The rest of each line I'll have to work out.) #id:c1.x3.005
-> st

= st
{cred <= 0: -> c1_alone}
@pose kanda normal
{stmt:
- 1: KANDA: ぼくは [zutto] [ie]に いました。 #stmt #solo #id:c1.x3.s1 #en:He says it slowly and evenly, like a line he has practised.
- 2:
  @pose kanda sleep
  KANDA: [ame]？ しりません。ずっと ねて いました。 #stmt #solo #id:c1.x3.s2 #en:A question in his voice, then a shrug. Then he rests his head on his hands: sleeping.
- 3: KANDA: あの [kasa]は、まえの ひに わすれました。 #stmt #solo #id:c1.x3.s3 #en:He glances at the evidence table. Quickly, then away.
- 4: KANDA: [reo]くんは いつも [reji]の [okane]を みて いました。 #stmt #solo #id:c1.x3.s4 #en:He looks at Leo as he says it. Not kindly.
- 5: KANDA: [kinko]に [okane]は [arimasen]。 #stmt #solo #id:c1.x3.s5 #en:He says this one fast, then sits back, pleased with himself.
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
OLLIE: (That's all of it. Five lines. Read each one with Haru's notes. Does he know something he shouldn't?) #id:c1.x3.006
~ stmt = 1
-> st

= press
OLLIE: Mr. Kanda, could you say more about that? #id:c1.x3.010
{
- c1_asked:
  Amagi translates again. A little more distaste each time. #id:c1.x3.017
- else:
  ~ c1_asked = true
  Amagi translates the question into Japanese, with visible distaste. #id:c1.x3.011
}
{stmt:
- 1: KANDA: 「はい。ずっと、いえに。」 #solo #id:c1.x3.012 #en:The same words again. Exactly the same.
- 2: KANDA: 「ねて いましたから。」 #solo #id:c1.x3.013 #en:He mimes sleeping again: hands together, head tilted.
- 3: KANDA: 「まえの ひ です。たぶん。」 #solo #id:c1.x3.014 #en:Something... "tabun". He shrugs as he says it.
- 4: KANDA: 「いつも みて いました よ。」 #solo #id:c1.x3.015 #en:Something about "always". He glances at Leo again.
- 5: KANDA: 「[arimasen]。からっぽ です。」 #solo #id:c1.x3.016 #en:He repeats the last word, louder, and opens his empty hands.
}
-> st

= present
{
- stmt == 1 && presented == "umbrella":
  OLLIE: (Home the whole time, and his umbrella was dripping in the shop. He'll only say he left it there days ago. I need more. What else is he claiming?) #id:c1.x3.024
  -> st
- stmt == 5 && presented == "journal":
  OLLIE: (The journal says the money went into the safe at 2:50. But it's not the paper that matters here. It's what he just claimed to know. Point at it.) #id:c1.x3.020
  -> st
- stmt == 3 && presented == "umbrella":
  OLLIE: (He's talking about the umbrella. But without Haru I can't tell what he's claiming about it. Keep reading.) #id:c1.x3.021
  -> st
- else:
  JUDGE: 「むじゅん では ありません。」 #solo #id:c1.x3.022 #en:Mujun: contradiction. Then ありません. Oh dear.
}
-> penalty ->
-> st

= point
{
- stmt == 5 && pointed == "arimasen":
  {
  - hint == 0:
    @mark arimasen 1
  }
  -> win
- stmt == 5 && (pointed == "kinko" || pointed == "okane"):
  OLLIE: (That word's on one of Haru's notes. He's the assistant manager; of course he talks about it. But what is he saying about it? Read to the end of the line.) #id:c1.x3.025
  -> st
- else:
  JUDGE: 「それが なにか？」 #solo #id:c1.x3.023 #en:No idea. But the tone means "and?"
}
-> penalty ->
-> st

= hint
{
- stmt == 5:
  OLLIE: (Three lit words. Tap each one and read the note. Put them together. Then ask: how would he know?) #id:c1.x3.030
- else:
  OLLIE: (Haru said: if he knows something nobody told him, call him on it. Which line claims to know something? And which word?) #id:c1.x3.031
}
-> st

= win
@stamp tsuikyu
OLLIE: Mr. Kanda. Three weeks I've been in Japan. I can't follow most of what you've said. #id:c1.x3.040
OLLIE: But I can read that line. きんこ: the safe. おかね: money. ありません: there isn't any. "There's no money in the safe." #id:c1.x3.041
OLLIE: Nobody has opened that safe since the robbery. You told me yourself, yesterday: only coins for the register, and you'd open it after the trial. #id:c1.x3.042
OLLIE: So how do you know it's empty? #id:c1.x3.043
@show amagi normal
Amagi looks at Ollie for a long moment. Then, precisely, he puts the question to the witness. In Japanese. #id:c1.x3.044
@show kanda sweat
KANDA: 「そ、それは……よるは いつも からっぽで……」 #solo #id:c1.x3.045 #en:He's stammering. Something about "always". He's still grinning, and tugging at his collar.
@sfx door
HARU: I'm back! I ran! I am never running again! What did I miss? #id:c1.x3.046
HARU: (He's saying: "Well... it's always empty at night...") #id:c1.x3.047
OLLIE: (At night is exactly when it's full, Haru. The drop is at 2:50.) #id:c1.x3.048
HARU: (...Oh, you beautiful lawyer.) #id:c1.x3.049
HARU: (And I got what I ran for. Still warm from the printer.) #id:c1.code.014
@evidence weather
@endcross
@show judge startled
JUDGE: Detective Ban. Have someone open the safe at Kumo Mart. Now. #id:c1.x3.050 #via
@show ban normal
BAN: It has a code, Your Honour. #id:c1.x3.054 #via
@show judge normal
JUDGE: Then the witness will give it to you. Mr. Kanda? #id:c1.x3.055 #via
@show kanda sweat
Kanda writes four numbers on a slip of paper. His hand shakes. He writes them again. #id:c1.x3.056
@show ban normal
@sfx phone
BAN: It's Ban. The safe in the office. I've got the code. Open it. ...I'll wait. #id:c1.x3.052 #via
@sfx phone_off
@show ban annoyed
BAN: Empty. Not one coin. #id:c1.x3.053 #via
@show judge normal
JUDGE: The safe is empty. But the charge concerns money taken from the register, Mr. Grant. What has the safe to do with it? #id:c1.x3.051 #via
-> c1_where

// Found guilty with Haru away: nobody translates it, and nobody but Ollie picks him up.
=== c1_alone ===
@endcross
@verdict guilty
The judge says one short sentence. Leo doesn't need it translated. #id:c1.alone.001
OLLIE: (No. That's not how this ends.) #id:c1.alone.002
OLLIE: (Back to where it went wrong. Her notes are all there. This time, read every word.) #id:c1.alone.003
-> game_over.back

// Where the money went, and who could take it back out (one prompt: the journal).
=== c1_where ===
~ checkpoint = -> c1_where
-> ask
= ask
{cred <= 0: -> game_over}
JUDGE: Does the defence have evidence of where the register's money went? #id:c1.where.001 #via
+ [@present]
  {
  - presented == "journal": -> right
  - presented == "camera_front" || presented == "camera_back":
    JUDGE: That shows the money in his hands, Mr. Grant. Not where it went. #id:c1.where.002 #via
  - else:
    JUDGE: That tells the court nothing about the money. #id:c1.where.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The register journal. It records every yen in or out. And at 2:50: #id:c1.where.010
OLLIE: 「[reji] → [kinko]」. Register to safe. Two hundred and eighty thousand yen. #id:c1.where.011 #en:Register to safe.
OLLIE: Mrs. Sakai told the truth. She saw Leo taking the money out of the register. What she couldn't see from behind was where it went. #id:c1.where.012
OLLIE: Into the safe's night slot. It's called the drop. He does it every night at 2:50. #id:c1.where.013
@show leo shout
LEO: The drop! Yes! セーフ! The SAFE! #id:c1.where.014
@show amagi slam
@sfx slam
AMAGI: Then the defendant opened the safe afterwards and took it back out. Simple. #id:c1.where.016 #via
OLLIE: With what? The slot takes money without a code. The door doesn't open without one. #id:c1.code.010
OLLIE: And the code belongs to the opening shift. The schedule names two people. Tanabe, the manager, who was on the office floor... #id:c1.code.011
OLLIE: ...and かんだ. Kanda. Leo has never worked a morning in his life. #id:c1.code.012
@show kanda shock
KANDA: I was at home! The whole time! The umbrella? I forgot it the day before! #id:c1.code.013 #via
-> c1_weather

=== c1_weather ===
~ checkpoint = -> c1_weather
-> ask
= ask
{cred <= 0: -> game_over}
JUDGE: The witness says the umbrella was left there the day before. Mr. Grant? #id:c1.wx.001 #via
+ [@present]
  {
  - presented == "weather": -> right
  - presented == "umbrella":
    JUDGE: Yes, it is his umbrella. He says so. The question is when it got there. #id:c1.wx.002 #via
  - else:
    @pose judge stern
    JUDGE: The court fails to see what that has to do with an umbrella. #id:c1.wx.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The weather office, Your Honour. No rain in Sumida for eight days. Then rain from 0:30 a.m. that night until four. #id:c1.wx.010
OLLIE: An umbrella left the day before would have been bone dry. This one was soaking at 3:15. It came in out of the rain that night, after half past midnight. #id:c1.wx.011
@show kanda sweat
KANDA: ...F-fine! I stopped by! Around one, to pick up my phone charger! I was gone before two! Long before anything happened! #id:c1.wx.013 #via
JUDGE: The witness will testify again. About this... visit. #id:c1.wx.014 #via
-> c1_x4

// ------------------------------------------------------------------ cross 4: Kanda, with Haru
=== c1_x4 ===
~ checkpoint = -> c1_x4
~ stmts = 4
~ stmt = 1
@music saigo restart
@cross I just stopped by (Kanda)
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KANDA: 1じごろ、じゅうでんきを とりに いきました。 #stmt #id:c1.x4.s1 #en:At about one, I went in to get my phone charger.
- 2: KANDA: その とき、[kasa]を わすれました。 #stmt #id:c1.x4.s2 #en:That's when I forgot my umbrella.
- 3: KANDA: 2じ まえに [ie]に かえりました。 #stmt #id:c1.x4.s3 #en:I went home before two.
- 4: KANDA: [kinko]の ことは、てんちょうから きいて いました。 #stmt #id:c1.x4.s4 #en:About the safe... I'd heard about it from the manager.
}
+ [@prev]
  ~ stmt = stmt - 1
  -> st
+ [@next] -> next
+ [@press] -> press
+ [@present] -> present
+ [@hint] -> hint

= next
{
- stmt < stmts:
  ~ stmt = stmt + 1
  -> st
}
HARU: (He keeps putting clocks in it. One, before two. What do we have with a time printed on it?) #id:c1.x4.001
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: At one in the morning. In the rain. For a charger. #id:c1.x4.010
  KANDA: My phone was dead! I couldn't sleep without my alarm! #id:c1.x4.011 #via
- 2:
  OLLIE: You forgot your umbrella. In the rain. #id:c1.x4.012
  KANDA: It had stopped! For a minute! I thought! #id:c1.x4.013 #via
  HARU: (It didn't stop until four. The report says so.) #id:c1.x4.014
- 3:
  OLLIE: Before two. You're sure? #id:c1.x4.015
  KANDA: Sure! Absolutely! Before two! #id:c1.x4.016 #via
- 4:
  OLLIE: The manager told you about the drop? #id:c1.x4.017
  KANDA: I'm the assistant manager! I know how the shop works! #id:c1.x4.018 #via
}
-> st

= present
{
- (stmt == 2 || stmt == 3) && presented == "wrapper": -> win
- (stmt == 2 || stmt == 3) && presented == "delivery":
  HARU: (The slip says when they arrived. Is one of those six in our file?) #id:c1.x4.021
  -> st
- stmt == 2 && presented == "weather":
  HARU: (Rain at one, and he walked home without his umbrella. Odd, not impossible. Was anything inside it younger than one o'clock?) #id:c1.x4.023
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c1.x4.022 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (Before two, he says. Something in our file has "02:00" printed on it. And it was rolled up in his umbrella.) #id:c1.x4.030
- stmt == 2:
  HARU: (At one, he says, he left that umbrella behind. Was anything inside it that's younger than one o'clock?) #id:c1.x4.032
- else:
  HARU: (Which of his times can our evidence argue with?) #id:c1.x4.031
}
-> st

= win
@stamp
{
- stmt == 2:
  OLLIE: At one, you say, you left your umbrella behind. Then explain this. #id:c1.x4.040
- else:
  OLLIE: Before two, you say. Then explain this. #id:c1.x4.039
}
OLLIE: An onigiri wrapper, rolled up inside the folds of your umbrella. Salmon-mayo, limited edition. #id:c1.x4.041
OLLIE: Six arrived on the two a.m. delivery. Leo shelved five. The sixth never reached the shelf, and its wrapper is printed 02:00. #id:c1.x4.042
HARU: My onigiri. #id:c1.x4.043
OLLIE: Before two, that rice ball wasn't in the shop. So after two, your umbrella was still in your hands, Mr. Kanda. In Kumo Mart. #id:c1.x4.044
OLLIE: And nobody rolls their rubbish up in somebody else's umbrella. #id:c1.x4.801
@show kanda breakdown
@music none cut
@sfx shock
KANDA: 「あ……あ……」 #id:c1.x4.045 #en:Ah... ah...
@music jihaku late
KANDA: 「あの [onigiri]……ぼくの いちばん すきな やつで……」 #id:c1.x4.046 #en:That onigiri... it's my favourite...
HARU: (...Same.) #id:c1.x4.047
KANDA: I hadn't eaten all day. I took one from the delivery and hid behind the stacked crates by the staff door, until Leo went into the cooler. #id:c1.x4.048 #via
KANDA: I knew the code. I owed money. A lot of money. #id:c1.x4.802 #via
KANDA: The manager went out the back for a cigarette, and I opened the safe. Then he came back. I was behind the door. He sat down, and I... I had to get out. #id:c1.x4.049 #via
KANDA: I ran. Into the rain. I forgot my umbrella. #id:c1.x4.052 #via
@endcross
@show judge normal
JUDGE: Bailiff, take Mr. Kanda into custody. #id:c1.x4.050 #via
@pose judge proverb
JUDGE: "The truth will out", Mr. Grant, even through an interpreter. Or without one. The court is ready to give its verdict. #id:c1.x4.051 #via
@pose judge normal
@music none
@verdict notguilty
-> c1_epilogue

=== c1_epilogue ===
~ in_trial = false
~ checkpoint = -> c1_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show leo relieved
LEO: Mr. Orī! Haru! Obrigado. Arigatō. Thank you. All three languages. #id:c1.epi.001
OLLIE: You did the drop every night for two years, Leo. That's what saved you. #id:c1.epi.002
LEO: And you read the word. Without her. #id:c1.epi.003
HARU: He did. I'm putting it on a note. #id:c1.epi.004
@show amagi normal
AMAGI: 「つぎは、にほんごで どうぞ。」 #id:c1.epi.005 #en:Next time, in Japanese, please.
@hide
HARU: That's Amagi for "well done". I think. It might be a threat. #id:c1.epi.006
@sfx phone
OKADA: Ollie! One for one. The police found the money at Mr. Kanda's flat, coins and all. #id:c1.epi.007
OKADA: Mr. Tanabe is sitting up and asking who's minding the shop. #id:c1.epi.801
OKADA: The court committee says it was luck. Go home and sleep. #id:c1.epi.802
@sfx phone_off
@pose haru grade A−
HARU: Ranked, today. You: A-minus. #id:c1.epi.009
@pose haru smile
OLLIE: What would it take for an A? #id:c1.epi.010
HARU: Say きんこ without sounding like a duck. #id:c1.epi.011
@end c1
-> END
