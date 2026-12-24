// Case 2: The Humble Verb — the trial.
// Cross 1 (the landlady): the player points at a Japanese word Haru can't translate:
// まいりました, used for whoever went in at eleven, where she used いらっしゃいました for the
// guest at nine. The argument claims only what is airtight: まいる also serves for trains and
// the weather, but never for a guest. Cross 2 (Kōta): the square-seal service slip breaks his
// alibi. Cross 3: Nadia's notebook shows the bowl in the box was a copy, and Kōta blurts an
// exact price. Divers find the copy's shards. Cross 4: the dealer's listing shows the real
// one was sold in March. Then the price: ¥28,600,000, a figure only the dealer and the
// seller knew, against the inn's only valuation, five million. Amagi checks it by phone.

=== c2_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@day 7/2 7/3
@bg lobby
@music lobby
@card 3 July, 9:45 a.m. / Tokyo District Court, defendant lobby
@show nadia worried
NADIA: I've mended bowls that came to me in forty pieces. I have never been this nervous. #id:c2.court.001
OLLIE: The broken ones get mended with gold, don't they? #id:c2.court.002
NADIA: Don't be poetic at me before a trial, Mr. Grant. ...Thank you. #id:c2.court.003
HARU: Same rules as last time. Five seals. And three kinds of "came" going through me, and all of them coming out as one. #id:c2.court.004
OLLIE: And when two of them don't fit: [mujun]. Spear, meet shield. #id:c2.court.090
@bg court
@music kaitei
@hide
@card 3 July, 10:00 a.m. / Tokyo District Court, Courtroom 2
@show judge normal
JUDGE: 「だい3ごう じけん。」 #id:c2.court.701 #en:Case number three.
JUDGE: The court is in session for the trial of Nadia Haddad, for theft. Mr. Grant. Again. #id:c2.court.005 #via
@pose judge proverb
JUDGE: "The nail that sticks up gets hammered down," they say. You seem to enjoy sticking up. #id:c2.court.006 #via
@pose judge normal
@show amagi normal
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c2.court.007 #en:The prosecution is ready.
AMAGI: The defendant's fingerprints are on the box. She alone knew the bowl's worth. And a witness heard someone enter that room at eleven: the landlady of Kasumi-an. #id:c2.court.008 #via
-> c2_x1

// ------------------------------------------------------------------ cross 1: the landlady
=== c2_x1 ===
~ checkpoint = -> c2_x1
~ stmts = 5
~ stmt = 1
@show okami normal
OKAMI: Fujimura Setsuko. I keep the inn called Kasumi-an, in Hakone, as my mother did before me. #id:c2.x1.001 #via
@music jinmon restart
@cross That night at Kasumi-an (Mrs. Fujimura)
HARU: (Remember: all three come out of me as "came". I can't show you which. Read the verbs yourself.) #id:c2.x1.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: OKAMI: 9じに [okyakusama]が [heya]に [irasshaimashita]。 #stmt #id:c2.x1.s1 #en:At nine, the guest came to the room.
- 2: OKAMI: [okyakusama]は [chawan]を ごらんに なりました。 #stmt #id:c2.x1.s2 #en:The guest looked at the bowl.
- 3: OKAMI: その あと、わたくしは [zutto] フロントに [orimashita]。 #stmt #id:c2.x1.s3 #en:After that, I was at the front desk the whole time.
- 4: OKAMI: 11じに [heya]に [mairimashita]。 #stmt #id:c2.x1.s4 #en:At eleven, ^someone:who^ went into the room.
- 5: OKAMI: あさ、[chawan]は [arimasen]でした。 #stmt #id:c2.x1.s5 #en:In the morning, the bowl was gone.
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
HARU: (That's her whole account. In my version every verb sounds the same. In hers, they don't.) #id:c2.x1.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: You showed her the bowl yourself? #id:c2.x1.010
  OKAMI: Myself. She held it the way a mother holds a child. #id:c2.x1.011 #via
- 2:
  OLLIE: For how long? #id:c2.x1.012
  OKAMI: Ten minutes. Then she thanked me and went to bathe. #id:c2.x1.013 #via
- 3:
  OLLIE: The whole time? From when until when? #id:c2.x1.014
  OKAMI: From the end of the viewing until midnight. The desk faces the stairs, and the old floor sings. #id:c2.x1.015 #via
- 4:
  OLLIE: Someone went into the room. You saw who? #id:c2.x1.016
  OKAMI: 「…………。」 #id:c2.x1.017 #en:(She doesn't answer. She only bows.)
  HARU: (The Japanese doesn't say who. "Someone" is mine: my sentence needed a somebody.) #id:c2.x1.018
- 5:
  OLLIE: Who found the box empty? #id:c2.x1.019
  OKAMI: I did. At seven, when I took the morning tea round. #id:c2.x1.020 #via
}
-> st

= present
{
- stmt == 2 && presented == "notebook":
  HARU: (Her notes say the bowl might be a copy. That's about the bowl, not about who went in. Keep it for later.) #id:c2.x1.021
  -> st
- presented == "service_slip":
  HARU: (That square seal isn't hers. Hers is round. So it doesn't argue with her. It might argue with somebody else.) #id:c2.x1.022
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c2.x1.023 #via
}
-> penalty ->
-> st

= point
{
- stmt == 4 && pointed == "mairimashita":
  {
  - hint == 0:
    @mark mairimashita 1
  }
  -> win
- stmt == 4 && pointed == "who":
  HARU: (Yes, "someone" is mine, the vaguest word I've got. But that only shows she didn't say who. Something in her Japanese tells us who it wasn't.) #id:c2.x1.024
  -> st
- stmt == 1 && pointed == "irasshaimashita":
  HARU: (いらっしゃいました, for the guest. Exactly right: that's how she'd speak of any guest. Where else does she say somebody came into that room?) #id:c2.x1.025
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c2.x1.026 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 4:
  HARU: (Read her verb, not mine. At nine, for the guest, she said いらっしゃいました. What does she say at eleven? Would she ever use that word for a guest?) #id:c2.x1.030
- else:
  HARU: (Find the two lines where somebody comes into the room. Same room, same kind of visit. Are the verbs the same?) #id:c2.x1.031
}
-> st

= win
@stamp
OLLIE: Mrs. Fujimura. At nine, the guest came into the room. You said いらっしゃいました. You raised her up, as you would any guest. #id:c2.x1.040
OLLIE: At eleven, somebody went into the same room. And you said まいりました. My interpreter can't carry the difference across, so I'll say it plainly. #id:c2.x1.041
@show amagi normal
AMAGI: 「まいる は でんしゃにも つかいます。」 #id:c2.x1.042 #en:"Mairu" is used for trains, too.
OLLIE: For trains, yes. For the weather, for oneself, for one's own people. Never for a guest. And certainly not for the guest she called おきゃくさま two lines earlier. #id:c2.x1.055
@show hoshi delighted
HOSHI: 「そのとおり！」 #id:c2.x1.043 #en:Quite right!
@show judge stern
JUDGE: Order. Mr. Hoshi, the gallery does not grade the witnesses. #id:c2.x1.044 #via
@pose judge normal
HOSHI: Forgive me, Your Honour. Forty years of marking. #id:c2.x1.045 #via
@show okami still
The landlady does not move. Her hands are folded so tightly that the knuckles have gone white. #id:c2.x1.046
@show judge normal
JUDGE: Mrs. Fujimura. Take your time. Who went into that room at eleven o'clock? #id:c2.x1.049 #via
@show okami still
OKAMI: 「……[musuko]が [mairimashita]。」 #id:c2.x1.050 #en:My son went in.
@sfx gallery
HARU: (むすこ. Her son. Kōta. Who says he came up the morning after.) #id:c2.x1.051
@show kota shock
KOTA: Mother! You're tired! You don't know what you're saying! #id:c2.x1.052 #via
@show judge startled
JUDGE: And that, I take it, is the son. #id:c2.x1.053 #via
@pose judge normal
@show amagi hit
AMAGI: ...The prosecution will hear Kōta Fujimura. #id:c2.x1.054 #via
@endcross
-> c2_x2

// ------------------------------------------------------------------ cross 2: Kōta's alibi
=== c2_x2 ===
~ checkpoint = -> c2_x2
~ stmts = 4
~ stmt = 1
@show kota normal
@profile kota quiet
KOTA: Fujimura Kōta. Ramen, Shimokitazawa. My mother is exhausted, Your Honour. Let me clear this up. #id:c2.x2.001 #via
@music jinmon restart
@cross I came the next morning (Kōta)
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KOTA: ぼくは つぎの あさ 10じに [kimashita]。 #stmt #id:c2.x2.s1 #en:I came the next morning, at ten.
- 2: KOTA: とうきょうから でんしゃで [kimashita]。 #stmt #id:c2.x2.s2 #en:I came from Tokyo by train.
- 3: KOTA: その よるは とうきょうの みせに いました。 #stmt #id:c2.x2.s3 #en:That night I was at my shop in Tokyo.
- 4: KOTA: ははは つかれて います。 #stmt #id:c2.x2.s4 #en:My mother is tired.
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
HARU: (He says he wasn't at the inn that night. What did we find at the inn with that family's name on it?) #id:c2.x2.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: At ten in the morning. #id:c2.x2.010
  @show hoshi normal
  HOSHI: 「まいりました、でしょう！ さいばんしょですよ！」 #id:c2.x2.011 #en:"まいりました", surely! This is a court of law!
  @show judge normal
  JUDGE: Mr. Hoshi. Plain verbs are not a crime in this court. #id:c2.x2.012 #via
  HOSHI: Not yet, Your Honour. Forgive me. #id:c2.x2.013 #via
  @show kota normal
  KOTA: It's my verb. I'll use it how I like. #id:c2.x2.014 #via
- 2:
  OLLIE: Which train? Can anyone confirm it? #id:c2.x2.015
  KOTA: The ticket gate, I suppose. I threw the ticket away. Who keeps tickets? #id:c2.x2.016 #via
- 3:
  OLLIE: At your shop. Doing what? #id:c2.x2.017
  KOTA: Making stock. Pork bones take twelve hours. Ask anyone. #id:c2.x2.018 #via
- 4:
  OLLIE: Tired. #id:c2.x2.019
  KOTA: She runs that inn alone. Of course she's tired. #id:c2.x2.020 #via
}
-> st

= present
{
- (stmt == 1 || stmt == 3) && presented == "service_slip": -> win
- stmt == 2 && presented == "service_slip":
  HARU: (I expect he did come by train. It's when he came that this argues with.) #id:c2.x2.023
  -> st
- stmt == 4 && presented == "service_slip":
  HARU: (Right paper. But it doesn't argue with "she's tired". It argues with where he says he was.) #id:c2.x2.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c2.x2.022 #via
}
-> penalty ->
-> st

= hint
{
- stmt <= 3:
  HARU: (He says he wasn't at the inn that night. Did anything at the inn get stamped that night with his family's name?) #id:c2.x2.030
- else:
  HARU: (Where does he say he was, and when? We found a slip at the front desk with a time on it.) #id:c2.x2.031
}
-> st

= win
@stamp
OLLIE: A room-service slip from the front desk of Kasumi-an. The defendant's room, ten p.m. that night: tea and futon. #id:c2.x2.040
OLLIE: The maids stamp their own names. This one is stamped ふじむら, with a square seal. Your mother's seal is round. It's on the welcome card in every room. #id:c2.x2.041
OLLIE: And your mother has told this court she was at the front desk the whole evening. #id:c2.x2.042
OLLIE: So which Fujimura laid the defendant's futon at ten o'clock that night? #id:c2.x2.043
@show kota sweat
KOTA: ...It's my seal. Habit. I grew up stamping those slips. #id:c2.x2.046 #via
KOTA: Fine! I came up that evening. Mother needed a hand. I laid a futon. Since when is that a crime? #id:c2.x2.044 #via
@show judge normal
JUDGE: Then the witness was at the inn at eleven, as his mother says. He will tell the court what he did there. #id:c2.x2.045 #via
@endcross
-> c2_x3

// ------------------------------------------------------------------ cross 3: the bowl
=== c2_x3 ===
~ checkpoint = -> c2_x3
~ stmts = 5
~ stmt = 1
@show kota normal
@music jinmon restart
@cross The bowl was already gone (Kōta)
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KOTA: 11じに [heya]に いきました。 #stmt #id:c2.x3.s1 #en:At eleven, I went to the room.
- 2: KOTA: [chawan]を みに いった だけです。 #stmt #id:c2.x3.s2 #en:I only went to look at the bowl.
- 3: KOTA: でも、[chawan]は もう [arimasen]でした。 #stmt #id:c2.x3.s3 #en:But the bowl was already gone.
- 4: KOTA: あれは 3000まんえんの [honmono]です。 #stmt #id:c2.x3.s4 #en:It was the real thing. Worth thirty million yen.
- 5: KOTA: [okyakusama]は それを しって いました。 #stmt #id:c2.x3.s5 #en:The guest knew that.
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
HARU: (He's very sure what that bowl was. Was anyone who actually held it that sure?) #id:c2.x3.001
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Why go to the room at eleven? #id:c2.x3.010
  KOTA: To say goodnight to it. It's a family thing. #id:c2.x3.011 #via
- 2:
  OLLIE: Only to look? #id:c2.x3.012
  KOTA: I grew up with that bowl! I used to drink milk out of it when Mother wasn't looking. #id:c2.x3.013 #via
- 3:
  OLLIE: Gone. Was the box open? #id:c2.x3.014
  KOTA: Wide open. Lid beside it. I panicked and left. #id:c2.x3.015 #via
- 4:
  OLLIE: Thirty million. You're sure? #id:c2.x3.016
  KOTA: Easily. A piece like that? Thirty million, at least. #id:c2.x3.017 #via
  HARU: (He said that very fast.) #id:c2.x3.018
- 5:
  OLLIE: How would she know? #id:c2.x3.019
  KOTA: She's an appraiser! Knowing is her job! #id:c2.x3.020 #via
}
-> st

= present
{
- (stmt == 4 || stmt == 5) && presented == "notebook": -> win
- stmt == 4 && presented == "insurance":
  HARU: (Thirty million, and the certificate says five. Odd, isn't it? Hold that thought. First: was that bowl even the real thing?) #id:c2.x3.021
  -> st
- stmt == 4 && presented == "listing":
  HARU: (That shows a bowl was sold. Not what was in the box that night. Who held that one?) #id:c2.x3.022
  -> st
- stmt == 4 && presented == "photo":
  HARU: (The photo shows the real bowl. What tells us about the one that was in the box that night?) #id:c2.x3.023
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c2.x3.024 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 4 || stmt == 5:
  HARU: ("The real thing," he says. Somebody held that bowl at nine o'clock and wrote down what she thought of it.) #id:c2.x3.030
- else:
  HARU: (He's telling us what the bowl was. Did anyone who actually held it agree?) #id:c2.x3.031
}
-> st

= win
@stamp
{
- stmt == 5:
  OLLIE: The guest knew it was the real thing, you say. She wrote the opposite. #id:c2.x3.040
- else:
  OLLIE: The real thing, you say. #id:c2.x3.039
}
OLLIE: The defendant held that bowl at nine o'clock and wrote this: #id:c2.x3.041
OLLIE: "Glaze right. Weight right. Crackle too even. Foot smeared with clay? No gold repair on the rim? The old photo shows one. Copy?" #id:c2.x3.801
OLLIE: She asked the question at nine o'clock, Mr. Fujimura. The photograph answers it. The bowl in that box was not ほんもの. It was a copy. #id:c2.x3.042
@sfx gallery_uproar
@show kota shock
KOTA: 「コピー？ ありえない！ あれは 2860まんえん……い、いや、3000まんえんは します！」 #id:c2.x3.048 #en:A copy? Impossible! That bowl is worth twenty-eight million six hundred... I mean, thirty, at least!
HARU: (Twenty-eight million six hundred thousand. That's very precise, for "at least".) #id:c2.x3.049
KOTA: Then she swapped it! At nine o'clock, while Mother wasn't looking! The real one's in her bag! #id:c2.x3.043 #via
@show amagi normal
AMAGI: 「けいさつは かのじょの にもつを ぜんぶ しらべました。」 #id:c2.x3.044 #en:The police searched all of her luggage.
HARU: (And found nothing. Amagi is being fair. It's unsettling.) #id:c2.x3.045
@show kota sweat
KOTA: Then she hid it! In the garden! In the river! Somewhere! #id:c2.x3.046 #via
@endcross
@show amagi normal
AMAGI: 「かわを しらべさせます。」 #id:c2.x3.050 #en:I'll have the river searched.
@show judge normal
JUDGE: The court will resume at three. #id:c2.x3.051 #via
-> c2_river

=== c2_river ===
~ checkpoint = -> c2_river
@bg lobby
@music lobby
@show nadia worried
NADIA: A copy. I was right, and it's making everything worse. #id:c2.riv.001
OLLIE: It's making things clearer. Somebody needed a copy to vanish the night before you could say "copy" out loud. #id:c2.riv.002
NADIA: I wrote that word at nine. Nobody read it but me. #id:c2.riv.003
HARU: Somebody didn't need to read it. Somebody already knew. #id:c2.riv.004
@bg court
@music hitori
@show amagi normal
AMAGI: The Hakone police sent divers into the river behind the inn. Under the footbridge, they found these. The photographs came a minute ago. #id:c2.riv.005 #via
@evidence shards
OLLIE: (A broken tea bowl. No gold line on any piece. And on the foot, where the river has washed the clay off, a kiln mark: Mashiko. This year.) #id:c2.riv.006
@teach amagi
HARU: (And a seal in the corner: [amagi]. He stamps everything he receives. Read it.) #id:c2.riv.701
HARU: (Nobody steals a bowl to throw it in a river. Somebody wanted it gone.) #id:c2.riv.007
@show kota sweat
KOTA: She threw the copy in! To hide the swap! Obviously! #id:c2.riv.008 #via
@show judge normal
JUDGE: The witness will testify again. Carefully. #id:c2.x3.047 #via
-> c2_x4

// ------------------------------------------------------------------ cross 4: "she swapped it"
=== c2_x4 ===
~ checkpoint = -> c2_x4
~ stmts = 4
~ stmt = 1
@show kota sweat
@music saigo restart
@cross She swapped it (Kōta)
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KOTA: 9じに [okyakusama]が すりかえました。 #stmt #id:c2.x4.s1 #en:At nine, the guest swapped them.
- 2: KOTA: [honmono]は どこかに かくしました。 #stmt #id:c2.x4.s2 #en:She hid the real one somewhere.
- 3: KOTA: その ひまで、[honmono]は [zutto] うちに ありました。 #stmt #id:c2.x4.s3 #en:Until that day, the real one had always been at our inn.
- 4: KOTA: ねだん？ ぼくは しりません。 #stmt #id:c2.x4.s4 #en:The price? I wouldn't know.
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
HARU: (He says the real bowl was at the inn until that night. We know where it really was. I found it with a spoon in my mouth.) #id:c2.x4.001
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Swapped them how? Mrs. Fujimura was in the room. #id:c2.x4.010
  KOTA: Sleight of hand! She's a professional! #id:c2.x4.011 #via
- 2:
  OLLIE: Hid it where? #id:c2.x4.012
  KOTA: If I knew, I'd have found it! #id:c2.x4.013 #via
- 3:
  OLLIE: Always? You're certain? #id:c2.x4.014
  KOTA: Two hundred years! In that alcove! Ask anyone! #id:c2.x4.015 #via
- 4:
  OLLIE: You wouldn't know the price? #id:c2.x4.016
  KOTA: I make ramen. I don't know anything about antiques. #id:c2.x4.017 #via
  HARU: (Didn't he say a number earlier? Very fast?) #id:c2.x4.018
}
-> st

= present
{
- stmt <= 3 && presented == "listing": -> win
- stmt == 4 && (presented == "listing" || presented == "insurance"):
  HARU: (Yes. Keep hold of that. But first, the bigger lie: he says the real bowl was at the inn until that night.) #id:c2.x4.019
  -> st
- stmt == 3 && presented == "photo":
  HARU: (The photo shows the real bowl at the inn in 1958. Do we have anything that shows where it was this spring?) #id:c2.x4.020
  -> st
- stmt <= 3 && presented == "shards":
  HARU: (The copy was made this year. That tells us when someone ordered it, not who, and not where the real one went.) #id:c2.x4.022
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c2.x4.021 #via
}
-> penalty ->
-> st

= hint
{
- stmt <= 3:
  HARU: (He says the real bowl stayed at the inn. Something in our file says where it went, and when.) #id:c2.x4.030
- else:
  HARU: (Start with the bowl. Where was the real one, and since when?) #id:c2.x4.031
}
-> st

= win
@stamp
OLLIE: A Tokyo dealer's listing, Your Honour. "Edo-period tea bowl, gold repair running down from the rim. Provenance: a Hakone inn." #id:c2.x4.040
OLLIE: The gold line matches the inn's own photograph from 1958. And it was sold in March. Four months before the defendant ever set foot in Kasumi-an. #id:c2.x4.041
OLLIE: Nobody swapped anything at nine o'clock. The bowl in that box had been a copy since the spring. #id:c2.x4.042
@show kota shock
KOTA: Then some burglar sold it in March! Not me! I told you, I don't even know what it's worth! #id:c2.x4.043 #via
@endcross
-> c2_price

// ------------------------------------------------------------------ the price
=== c2_price ===
~ checkpoint = -> c2_price
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Mr. Grant. Is there anything that connects this witness to the sale of the real bowl? #id:c2.price.001 #via
+ [@present]
  {
  - presented == "insurance" || presented == "listing": -> right
  - presented == "service_slip":
    JUDGE: That puts him at the inn that night. Not at a dealer's in March. #id:c2.price.002 #via
    HARU: (So close. Think about what he said, not where he was. He said a number.) #id:c2.price.003
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see the connection. #id:c2.price.004 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
{
- presented == "insurance":
  OLLIE: The inn's insurance certificate. In its whole life that bowl has been valued once: in 1998, at five million yen. It's the only figure anyone at Kasumi-an has ever had. #id:c2.price.010
- else:
  OLLIE: The dealer's listing. It shows no price. The dealer told my interpreter what he paid, and nobody else. #id:c2.price.011
}
OLLIE: But when I said "copy", Mr. Fujimura told this court the bowl was worth twenty-eight million six hundred thousand yen. Then he corrected himself: "thirty, at least". #id:c2.price.012
OLLIE: Nobody values a bowl at twenty-eight million six hundred thousand. That isn't a valuation. It's a price. Prosecutor, the dealer's phone number is on that listing. Would you ask him what he paid? #id:c2.price.013
@show amagi normal
@sfx phone
AMAGI: 「……はい。……そうですか。」 #id:c2.price.030 #en:...Yes. ...I see.
@sfx phone_off
AMAGI: 「2860まんえん。3がつ。」 #id:c2.price.031 #en:Twenty-eight million six hundred thousand. In March.
OLLIE: The only people who knew that number were the dealer who paid it... and the man he paid. #id:c2.price.014
@show kota breakdown
@music none cut
@sfx shock
KOTA: 「……ぼくが……」 #id:c2.price.015 #en:...I...
@music jihaku late
KOTA: 「[mairimashita]。」 #id:c2.price.016 #en:I give up.
HARU: (まいりました. Said to whoever beat you, it means "I give up". It's at the bottom of my note.) #id:c2.price.017
@show hoshi normal
HOSHI: ...Correct form. #id:c2.price.018 #via
KOTA: 「[okane]が [arimasen]でした。」 #id:c2.price.090 #en:I had no money. #read
@show kota breakdown
KOTA: The shop was going under. In March I sold the bowl to a dealer in Tokyo, and had a copy made at a kiln in Mashiko. #id:c2.price.019 #via
KOTA: I rubbed clay over the kiln's mark. Nobody ever looks closely at a family bowl. #id:c2.price.801 #via
KOTA: Then Mother booked an appraiser. I begged her not to. That night I came up, took the copy, and threw it in the river behind the inn. #id:c2.price.020 #via
KOTA: A guest would get the blame, the insurance would pay Mother, and nobody would ever know the real one was gone. #id:c2.price.021 #via
@show okami still
OKAMI: 「わたくしは みました。」 #id:c2.price.022 #en:I saw him.
OKAMI: I saw him go up. I said nothing. I am his mother. #id:c2.price.023 #via
OKAMI: But when I had to say it aloud in this room, my mouth would not raise my own son up like a guest. #id:c2.price.024 #via
OKAMI: 「ハダドさま。もうしわけ ございません。」 #id:c2.price.025 #en:Ms. Haddad. I am deeply sorry.
@show judge normal
JUDGE: Bailiff, take Mr. Fujimura into custody. #id:c2.price.026 #via
@pose judge proverb
JUDGE: "Even monkeys fall from trees," Mr. Grant. So, it seems, do families. The court is ready to give its verdict. #id:c2.price.027 #via
@pose judge normal
@music none
@verdict notguilty
-> c2_epilogue

=== c2_epilogue ===
~ in_trial = false
~ checkpoint = -> c2_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show nadia relieved
NADIA: Not guilty. I'd like that carved on something. #id:c2.epi.001
OLLIE: In gold, perhaps. Along the crack. #id:c2.epi.002
NADIA: You're doing the poetry again. ...It suits you. #id:c2.epi.003
HARU: 「[seefu]！」 #id:c2.epi.090 #en:Safe!
NADIA: The dealer is very embarrassed. He's asking his buyer to give the real bowl back. #id:c2.epi.004
NADIA: Mrs. Fujimura says it should go home, even if her son can't. #id:c2.epi.801
@show hoshi delighted
HOSHI: Ono-san. Your humble forms this week: ninety-five out of a hundred. #id:c2.epi.005 #via
HARU: Ninety-five? Where did I lose five? #id:c2.epi.006
HOSHI: At the front door you told your own lawyer something in English. I did not catch the words. I caught the tone. #id:c2.epi.007 #via
HARU: ...That's fair. #id:c2.epi.008
@show amagi normal
AMAGI: 「おつかれさまでした。」 #id:c2.epi.009 #en:Thank you for your hard work.
@hide
HARU: Two nice things from Amagi in two cases. I'm worried about him. #id:c2.epi.010
@sfx phone
OKADA: Ollie! Two for two. The committee is pretending not to be impressed. #id:c2.epi.011
OKADA: Send them a humble thank-you for not being impressed. I'll pass it on, humbly. #id:c2.epi.802
@sfx phone_off
OLLIE: I give up. #id:c2.epi.015
HARU: Is that a まいりました? #id:c2.epi.016
OLLIE: That's a まいりました. #id:c2.epi.017
@end c2
-> END
