// Case 5: The Last Guest — the trial.
// Cross 1 (Mio): Okaasan offered ぶぶづけ at nine, "so Sophie stayed". Point at ぶぶづけ: it means
// "go home". Who ate? Mio is from Kagoshima, where offered food is eaten, and she loves ぶぶづけ;
// nobody accuses her, but the court has to ask. Stamp Haru's tip: 0346 and 0347, one bank pack,
// out of Sakaki's wallet. Cross 2 (Sakaki): "I left at nine. As I left she admired my watch."
// Point at とけい: the watch is the second hint, for a guest who ignored the first; he stayed.
// Did she agree to sell? Stamp the half-burnt contract. Cross 3 (Sakaki): "my watch has never
// left my wrist": stamp the gold link from the tatami. His strap is one link short.

=== c5_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@day 11/15 11/16
@bg lobby
@music lobby
@card 16 November, 9:45 a.m. / Kyoto District Court, defendant lobby
@show sophie worried
SOPHIE: In tea, you learn to keep your hands still when your heart isn't. My hands are not still. #id:c5.court.001
OLLIE: Mine never are. Nobody's checked. #id:c5.court.002
HARU: Today I'll be perfectly correct, and completely wrong. Listen for what they mean. #id:c5.court.003
@bg court
@music kaitei
@hide
@card 16 November, 10:00 a.m. / Kyoto District Court, Courtroom 2
@show judge normal
JUDGE: 「だい6ごう じけん。」 #id:c5.court.701 #en:Case number six.
JUDGE: The experiment seems to follow you about, Mr. Grant, and I seem to follow it. #id:c5.court.004 #via
OLLIE: (Tokyo, Osaka, Kyoto. Same judge, same prosecutor. Is that normal?) #id:c5.court.702
HARU: (No. Judges and prosecutors get posted. They don't tour.) #id:c5.court.703
@show judge normal
@pose judge proverb
JUDGE: "Kyoto ruins itself on clothes," they say. You have had the half about Osaka from me already. I have worn my best robe. The court is in session for the trial of Sophie Laurent, for assault. #id:c5.court.005 #via
@pose judge normal
@show amagi normal
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c5.court.006 #en:The prosecution is ready.
AMAGI: The defendant was the last guest at the Yūzuki tea house. Her fan was found beside the victim's hand. The apprentice heard the victim invite her to stay for supper. #id:c5.court.007 #via
AMAGI: At a quarter to ten, the geiko next door heard a heavy thud through the wall. #id:c5.court.009 #via
AMAGI: The witness: Miss Mio Tokunaga, apprentice at the Yūzuki. #id:c5.court.008 #via
-> c5_x1

// ------------------------------------------------------------------ cross 1: Mio
=== c5_x1 ===
~ checkpoint = -> c5_x1
~ stmts = 5
~ stmt = 1
@show mio nervous
MIO: Tokunaga Mio. Shikomi. From Kagoshima. I'll speak properly. I've been practising. #id:c5.x1.001 #via
@music jinmon restart
@cross The last guest (Miss Tokunaga)
HARU: (I'll translate every word exactly. That's the problem. In Kyoto, the words are the wrapping paper.) #id:c5.x1.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: MIO: 9じに、おちゃを もって いきました。 #stmt #id:c5.x1.s1 #en:At nine, I took in the tea.
- 2: MIO: [okaasan]が ソフィーさんに 「[bubuzuke]でも どう[dosu]？」と いいました。 #stmt #id:c5.x1.s2 #en:Okaasan said to Sophie-san, "Won't you have some rice in tea?"
- 3: MIO: だから、ソフィーさんは のこりました。 #stmt #id:c5.x1.s3 #en:So Sophie-san stayed.
- 4: MIO: 9じ10ぷんに、おさらを ぜんぶ あらいました。 #stmt #id:c5.x1.s4 #en:At ten past nine, I washed every dish.
- 5: MIO: 9じ15ふんに、おふろやさんに いきました。 #stmt #id:c5.x1.s5 #en:At a quarter past nine, I went to the bathhouse.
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
HARU: (An invitation to supper, and so she stayed. That's what the words say. Is it what they mean, in Gion?) #id:c5.x1.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Who was in the room? #id:c5.x1.010
  MIO: Okaasan, Sophie-san, and Mr. Sakaki. Mr. Sakaki was talking about money. Okaasan was smiling. #id:c5.x1.011 #via
- 2:
  OLLIE: Did she say it to Sophie, or to the room? #id:c5.x1.012
  MIO: She was looking at Sophie-san. But... the room, I suppose. She said it sweetly. #id:c5.x1.013 #via
- 3:
  OLLIE: You saw her stay? #id:c5.x1.014
  MIO: I was in the kitchen. But she was invited to supper. Of course she stayed. In Kagoshima, if you're offered food, you eat it! #id:c5.x1.015 #via
- 4:
  OLLIE: Every dish? #id:c5.x1.016
  MIO: Okaasan checks the sink. If there's one bowl in it, I'm in trouble. #id:c5.x1.017 #via
- 5:
  OLLIE: And you came back at half past ten. #id:c5.x1.018
  MIO: And Okaasan was on the floor. Her hand was so cold. And Sophie-san's fan... #id:c5.x1.019 #via
}
-> st

= present
{
- (stmt == 3 || stmt == 4) && presented == "bowl":
  HARU: (Someone ate after the washing-up, yes. That doesn't say who. First: what did Okaasan's invitation actually mean?) #id:c5.x1.020
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c5.x1.021 #via
}
-> penalty ->
-> st

= point
{
- stmt == 2 && pointed == "bubuzuke":
  {
  - hint == 0:
    @mark bubuzuke 1
  }
  -> win
- stmt == 2 && pointed == "dosu":
  HARU: (Kyoto glue. Perfectly ordinary, like Osaka's や. It's the offer itself I'd look at.) #id:c5.x1.022
  -> st
- stmt == 2 && pointed == "okaasan":
  HARU: (She isn't Sophie's mother, no. But that isn't what's wrong with this line.) #id:c5.x1.023
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c5.x1.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 2 || stmt == 3:
  HARU: (What happened to Detective Ban when her landlady offered her the very same thing?) #id:c5.x1.030
- else:
  HARU: (Mio heard an offer of supper and decided Sophie stayed. Find the offer.) #id:c5.x1.031
}
-> st

= win
@stamp
OLLIE: ぶぶづけでも どうどす: "Won't you have some rice in tea?" In Gion, Your Honour, that isn't an invitation. It's the politest way there is of saying "it's late, please go home". #id:c5.x1.040
OLLIE: Ms. Laurent has studied tea in Kyoto for three years. She knew exactly what it meant. She bowed, thanked her host, and left. That's why she forgot her fan. #id:c5.x1.041
@show amagi normal
AMAGI: 「それは らくごの はなしです。」 #id:c5.x1.051 #en:That is a story from rakugo.
AMAGI: A comic tale, Your Honour. Told about Kyoto for two hundred years. Nobody truly does it. #id:c5.x1.052 #via
@show sophie normal
SOPHIE: Okaasan does. She did it to me in my first month. I said yes please. Then she laughed, explained, and made me practise saying goodbye. #id:c5.x1.053
SOPHIE: She had not sent me home early since. That night I was... flustered. I left at five past nine. #id:c5.x1.042
@show mio nervous
MIO: 「……ほんまに？」 #id:c5.x1.043 #en:...Really?
MIO: In Kagoshima, if somebody offers you food, it means food... #id:c5.x1.050 #via
@show amagi normal
AMAGI: Then someone ate after ten past nine, and left ten thousand yen under the bowl. A tea house bills monthly. Only an outsider leaves cash. #id:c5.x1.044 #via
AMAGI: The defendant is an outsider. #id:c5.x1.045 #via
OLLIE: She knows tea houses send a bill. She knew ぶぶづけ. The outsider in that room is somebody who doesn't. #id:c5.x1.046
@endcross
-> c5_who

// ------------------------------------------------------------------ who ate?
=== c5_who ===
~ checkpoint = -> c5_who
@music kaitei
@show judge normal
JUDGE: Miss Tokunaga. You told us that in Kagoshima, food that is offered is eaten. You are new to Kyoto, too. #id:c5.who.001 #via
JUDGE: Did you eat the rice in tea? #id:c5.who.002 #via
@show mio nervous
MIO: 「[bubuzuke]は……だいすき[dosu]。」 #id:c5.who.003 #en:I love rice in tea...
The gallery murmurs. Somebody at the back says "Oh dear." #id:c5.who.004
MIO: 「でも、[chawan]は ぜんぶ あらいました！ [honma][dosu]！」 #id:c5.who.005 #en:But I washed every bowl! It's true!
HARU: (ほんまどす. Real Kyoto, with the whole court staring at her. Better than mine.) #id:c5.who.006
MIO: 「[okane]は もって いません。」 #id:c5.who.007 #en:I don't have any money.
@show amagi normal
AMAGI: 「こどもを せめる つもりは ありません。」 #id:c5.who.008 #en:I have no wish to accuse a child.
AMAGI: But that bowl was used after she washed up, and somebody paid for it in cash. If it was not the defendant, and not the apprentice, the defence will tell the court who it was. #id:c5.who.009 #via
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Mr. Grant. Who left ten thousand yen under that bowl? #id:c5.who.010 #via
+ [@present]
  {
  - presented == "tip": -> right
  - presented == "bowl":
    HARU: (That's the bowl the money was under, yes. Now: whose money was it?) #id:c5.who.011
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see whose money that is, Mr. Grant. #id:c5.who.012 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: Yesterday, Mr. Sakaki gave my interpreter ten thousand yen "for her trouble". A brand-new note, serial number ending 0346. #id:c5.who.020
OLLIE: Under the rice bowl: a brand-new note, ending 0347. Two notes from one bank pack, Your Honour, and one of them came out of Mr. Sakaki's wallet in front of me. #id:c5.who.021
OLLIE: Miss Tokunaga is an apprentice. Apprentices aren't paid, and she knows the house sends its bills at the end of the month. #id:c5.who.022
@show amagi normal
AMAGI: 「……0346。0347。」 #id:c5.who.023 #en:...0346. 0347.
AMAGI: The prosecution has now compared the two notes for itself. They are consecutive. #id:c5.who.024 #via
HARU: (Told you I'd frame it.) #id:c5.who.025
@show mio normal
JUDGE: Miss Tokunaga. When did Mr. Sakaki leave? #id:c5.x1.047 #via
MIO: He told the police he left at nine, with Sophie-san. #id:c5.x1.048 #via
JUDGE: Then the court will hear Mr. Sakaki. #id:c5.x1.049 #via
-> c5_x2

// ------------------------------------------------------------------ cross 2: Sakaki leaves at nine
=== c5_x2 ===
~ checkpoint = -> c5_x2
~ stmts = 5
~ stmt = 1
@show sakaki beam
SAKAKI: Sakaki Gōichi! Sakaki Development, Tokyo. Hotels, win-win. Happy to help the court. And happy to explain about the money! #id:c5.x2.001 #via
@music jinmon restart
@cross Leaving at nine (Mr. Sakaki)
HARU: (He heard every word of that from the gallery. He's got his answer ready.) #id:c5.x2.002
HARU: (He thinks everyone in Kyoto loves him, though. That's going to help us.) #id:c5.x2.801
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: SAKAKI: 8じ30ぷんに [ochaya]に きて、[okaasan]に [okane]を わたしました。 #stmt #id:c5.x2.s1 #en:I came to the tea house at half past eight, and gave Okaasan the money.
- 2: SAKAKI: 9じに、ソフィーさんと いっしょに でました。 #stmt #id:c5.x2.s2 #en:At nine, I went out together with Sophie-san.
- 3: SAKAKI: でる とき、[okaasan]が 「ええ [tokei] してはりますなあ」と いいました。 #stmt #id:c5.x2.s3 #en:As I left, Okaasan said, "What a nice watch you're wearing."
- 4: SAKAKI: [okaasan]は わたしが だいすきでした。 #stmt #id:c5.x2.s4 #en:Okaasan adored me.
- 5: SAKAKI: [bubuzuke]は たべて いません。 #stmt #id:c5.x2.s5 #en:I did not eat any rice in tea.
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
HARU: (Every nice thing she said, he heard as a nice thing. Which one should he have heard differently?) #id:c5.x2.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: The ten thousand yen? When you arrived? #id:c5.x2.010
  SAKAKI: A gift, the moment I came in. Where she put it after that is her business. Under a bowl, in a drawer, who knows? Medieval! Charming! #id:c5.x2.011 #via
- 2:
  OLLIE: Together? #id:c5.x2.012
  SAKAKI: Out of the door together, like gentlemen. I was on the phone to Tokyo. #id:c5.x2.013 #via
  SOPHIE: (Leaning forward from the defence bench) He did. He came out behind me, on his phone. #id:c5.x2.055
- 3:
  OLLIE: She said that as you were leaving? #id:c5.x2.014
  SAKAKI: The perfect goodbye. She admired the watch, I thanked her, out I went. #id:c5.x2.015 #via
  SOPHIE: (Quietly, from the defence bench) I was in that doorway at five past nine. She bowed and said おおきに. Nothing about a watch. #id:c5.x2.025
- 4:
  OLLIE: What makes you say so? #id:c5.x2.016
  SAKAKI: She smiled at every word I said! Kyoto ladies don't smile at just anybody. #id:c5.x2.017 #via
- 5:
  OLLIE: Not even a mouthful? #id:c5.x2.018
  SAKAKI: She offered, very sweetly, but I had dinner plans. #id:c5.x2.019 #via
}
-> st

= present
{
- stmt == 4 && presented == "contract":
  HARU: (She burned his contract, yes. Hold on to it; we'll need it soon. First, get him back in that room after nine.) #id:c5.x2.026
  -> st
- presented == "tip" || presented == "bowl":
  HARU: (He's got an answer for the money now: he handed it over at half past eight. We need him in that room after nine. Listen to what he says she said to him.) #id:c5.x2.020
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c5.x2.021 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "tokei":
  {
  - hint == 0:
    @mark tokei 1
  }
  -> win
- stmt == 5 && pointed == "bubuzuke":
  HARU: (He says he didn't eat it. We can't prove that from here. Look at what she said to him on the way out.) #id:c5.x2.022
  -> st
- stmt == 3 && pointed == "okaasan":
  HARU: (Okaasan said it, yes. Look at what she said.) #id:c5.x2.023
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c5.x2.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (Who does a Kyoto host say "look at the time" to? A guest on his way out of the door, or a guest who's staying?) #id:c5.x2.030
- else:
  HARU: (He says he left at nine with Sophie. Did anything he says Okaasan told him only make sense if he stayed?) #id:c5.x2.031
}
-> st

= win
@stamp
OLLIE: ええ とけい してはりますなあ: "What a nice watch you're wearing." In Kyoto, nobody admires your watch, Mr. Sakaki. They're telling you the time. #id:c5.x2.040
OLLIE: And nobody tells a man who's already walking out of the door that it's late. That hint is for a guest who's staying. #id:c5.x2.041
OLLIE: Ms. Laurent was in that doorway at five past nine, and Okaasan said nothing about watches. She said it to you later, because you came back. #id:c5.x2.042
-> after

= after
@show sakaki sweat
SAKAKI: ...All right! I walked out with the girl to take a call, and then I went back for my supper! She offered! Who turns down a free supper? #id:c5.x2.043 #via
@show sophie normal
SOPHIE: At the corner he stopped to finish his call, and I went on. I never thought to look back. #id:c5.x2.044
SAKAKI: And all right, I paid then, not at half past eight! Ten thousand yen under my bowl, like a gentleman! She carried the lot off to the kitchen on a tray, money and all, without touching a yen of it. Kyoto manners! #id:c5.x2.045 #via
HARU: (That isn't manners. That's the most Kyoto "no" there is.) #id:c5.x2.048
SAKAKI: I ate, I talked business, and I left at half past nine. She was perfectly well. #id:c5.x2.049 #via
@show judge normal
JUDGE: Then the witness will tell us about this business. #id:c5.x2.046 #via
@show sakaki beam
SAKAKI: 「[okaasan]は 『[kekkou]な おはなし[dosu]なあ』と いいました！」 #id:c5.x2.053 #en:Okaasan said, "What a splendid proposal!"
SAKAKI: Splendid! Her very word! She'd sell. I know a yes when I hear one, even in Kyoto. #id:c5.x2.054 #via
@endcross
-> c5_sale

// ------------------------------------------------------------------ did she agree to sell?
=== c5_sale ===
~ checkpoint = -> c5_sale
@music kaitei
HARU: (Splendid. She called it splendid. Oh, Mr. Sakaki.) #id:c5.sale.001
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Then the question is a simple one. Did the victim agree to sell her tea house? #id:c5.sale.002 #via
+ [@present]
  {
  - presented == "contract": -> right
  - presented == "link":
    HARU: (Not yet. First, the court needs to know she said no.) #id:c5.sale.003
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see an answer in that, Mr. Grant. #id:c5.sale.004 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: Your contract, Mr. Sakaki. Found in the ash of Okaasan's brazier. Unsigned, and half burnt. #id:c5.x3.040
OLLIE: けっこうな おはなし means "a fine proposal, and no thank you". When you didn't hear the no, she put your contract in the fire. That isn't a yes in any city. #id:c5.x3.041
@show sakaki sweat
SAKAKI: ...She burned it. Fine! Kyoto theatre! #id:c5.x3.042 #via
SAKAKI: But I left at half past nine, and your thud was at quarter to ten. I was in a taxi! I know the time. This watch is never wrong, and it never leaves my wrist. #id:c5.x3.043 #via
@show judge normal
JUDGE: The witness will testify about his watch. The court suspects it will regret this. #id:c5.x3.044 #via
-> c5_x4

// ------------------------------------------------------------------ cross 4: the watch
=== c5_x4 ===
~ checkpoint = -> c5_x4
~ stmts = 5
~ stmt = 1
@show sakaki beam
@music saigo restart
@cross The watch (Mr. Sakaki)
HARU: (Five million yen of watch. Look at it. Look closely.) #id:c5.x4.001
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: SAKAKI: 9じ30ぷんに [tokei]を みて、でました。 #stmt #id:c5.x4.s1 #en:At half past nine I looked at my watch and left.
- 2: SAKAKI: この [tokei]は 500まんえんです。 #stmt #id:c5.x4.s2 #en:This watch cost five million yen.
- 3: SAKAKI: いちども はずした ことが ありません。 #stmt #id:c5.x4.s3 #en:I have never once taken it off.
- 4: SAKAKI: [okaasan]には さわって いません。 #stmt #id:c5.x4.s4 #en:I never laid a finger on Okaasan.
- 5: SAKAKI: 9じ45ふんは、タクシーの なかでした。 #stmt #id:c5.x4.s5 #en:At a quarter to ten, I was in a taxi.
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
HARU: (Something small, and gold, from beside the brazier. Where she fell.) #id:c5.x4.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: You looked at your watch? Why? #id:c5.x4.010
  SAKAKI: Because she'd mentioned it! So I looked. Half past nine. #id:c5.x4.011 #via
- 2:
  OLLIE: Five million. Insured, I suppose? #id:c5.x4.012
  SAKAKI: Every link of it. Twenty-two links, solid gold. The jeweller counted them for the policy last month. #id:c5.x4.013 #via
- 3:
  OLLIE: Not even to sleep? #id:c5.x4.014
  SAKAKI: Never. Not in the bath. Not on the plane. It's part of me. #id:c5.x4.015 #via
- 4:
  OLLIE: Not even a handshake? #id:c5.x4.016
  SAKAKI: Kyoto ladies don't shake hands. I bowed. Very low. #id:c5.x4.017 #via
- 5:
  OLLIE: From where? #id:c5.x4.018
  SAKAKI: Shijō. The main road. Ask the driver. #id:c5.x4.019 #via
}
-> st

= present
{
- (stmt == 3 || stmt == 4) && presented == "link": -> win
- (stmt == 1 || stmt == 2 || stmt == 5) && presented == "link":
  HARU: (That's the one. But hold it up against the line where he says what that watch has never done, or what his hands have never done.) #id:c5.x4.020
  -> st
- stmt == 4 && presented == "fan":
  HARU: (Sophie's fan was by her hand, yes. But a fan can't tell us who carried it. What did the man in that room leave behind?) #id:c5.x4.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c5.x4.022 #via
}
-> penalty ->
-> st

= point
{
- pointed == "tokei":
  HARU: (The watch, yes. But it isn't what he says about it. It's what's missing from it.) #id:c5.x4.024
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c5.x4.023 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3 || stmt == 4:
  HARU: (Mio said Okaasan never wears jewellery. So what was glinting in the tatami beside her?) #id:c5.x4.030
- else:
  HARU: (He's very proud of that watch. Did we find anything gold, where she fell?) #id:c5.x4.031
}
-> st

= win
@stamp
OLLIE: This was caught in the tatami beside the brazier, where Okaasan fell. A gold link, bent open, as if it was pulled. #id:c5.x4.040
OLLIE: Okaasan never wears jewellery. Your Honour, may the court count the links on Mr. Sakaki's strap? #id:c5.x4.041
@show ban lab
BAN: ...Twenty-one links. #id:c5.x4.042 #via
SAKAKI: Twenty-two! It's in the policy! #id:c5.x4.801 #via
BAN: Twenty-one. And the clasp pin's bent. #id:c5.x4.802 #via
BAN: And we found his taxi. It picked him up at Shijō at two minutes past ten. Not half past nine. #id:c5.x4.043 #via
@show sakaki breakdown
@music none cut
@sfx shock
SAKAKI: She burned it. And then she said it, plain, for once. 「うりまへん。かえっとくれやす。」 "I won't sell. Please go home." #id:c5.x4.044 #via
@music jihaku late
SAKAKI: The first plain thing anyone in this city had said to me. I took her wrist. I only wanted her to listen. She pulled away, and the strap went, and she fell. #id:c5.x4.045 #via
OLLIE: And Ms. Laurent's fan. You put it by her hand. #id:c5.x4.701
SAKAKI: What fan? #id:c5.x4.702 #via
@music none
SAKAKI: I never touched a fan. I ran! #id:c5.x4.703 #via
@show mio nervous
MIO: 「……うち[dosu]。」 #id:c5.x4.704 #en:...It was me.
@music jihaku
MIO: Her hand was open, and so cold. The fan was on the mat. I thought she'd want something to hold. #id:c5.x4.705 #via
MIO: Then they said the fan was the proof, and I couldn't say anything. #id:c5.x4.706 #via
@show sophie normal
SOPHIE: 「みおちゃん。[ookini]。」 #id:c5.x4.707 #en:Mio. Thank you.
HARU: (Something kind, done wrong. And then too frightened to say so.) #id:c5.x4.708
@show judge normal
JUDGE: Bailiff. #id:c5.x4.048 #via
@pose judge proverb
JUDGE: "No good comes of staying too long," Mr. Sakaki, as they say here. You stayed through the rice, and through the watch, and through the fire. #id:c5.x4.049 #via
@pose judge normal
JUDGE: The court is ready to give its verdict. #id:c5.x4.050 #via
@endcross
@music none
@verdict notguilty
-> c5_epilogue

=== c5_epilogue ===
~ in_trial = false
~ checkpoint = -> c5_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show sophie smile
SOPHIE: My hands are still now. Look. #id:c5.epi.001
@sfx phone
SOPHIE: The hospital. Okaasan is awake. She sent a message. #id:c5.epi.002
@sfx phone_off
SOPHIE: 「ソフィーはん、[ookini]。また [okoshiyasu]。」 #id:c5.epi.003 #en:Sophie, thank you. Do come again.
SOPHIE: "Come again." In Kyoto. Does she mean it? #id:c5.epi.004
HARU: That one, they mean. Probably. #id:c5.epi.005
HARU: (Three in a row. I'm updating the CV.) #id:c5.epi.801
HARU: 「[bubuzuke]は [arimasen]。」 #id:c5.epi.090 #en:No rice in tea. #read
@show mio normal
MIO: 「グラントさん、ありがとう ございま……[ookini]！」 #id:c5.epi.006 #en:Mr. Grant, thank you very... thank you!
HARU: (She's doing what you do. Wrong, then right, out loud, in front of everybody.) #id:c5.epi.007
@show amagi normal
AMAGI: 「グラントさん。きょうは、[kekkou]な べんごでした。」 #id:c5.epi.008 #en:Mr. Grant. That was a fine defence today.
OLLIE: Haru. Was that a Kyoto けっこう or a Tokyo けっこう? #id:c5.epi.009
HARU: He's from Kyoto. #id:c5.epi.010
OLLIE: Oh no. #id:c5.epi.011
HARU: I'm joking. He's from Chiba. He meant it. #id:c5.epi.012
@hide
HARU: You're getting good, Ollie. One day soon you won't need me. #id:c5.epi.013
OLLIE: 「[kekkou]です。」 #id:c5.epi.014 #en:No, thank you.
HARU: ...Is that a "no, thank you", or a "splendid"? #id:c5.epi.015
OLLIE: Work it out. #id:c5.epi.016
@end c5
-> END
