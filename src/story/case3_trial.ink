// Case 3: One Long Thing — the trial.
// Cross 1 (the florist): she saw Joy leave with なにかを 2まい, which Haru can only render as
// "two things"; Amagi says two knives. Point at まい: flat things. Knives would be 2ほん.
// Then the receipt: two envelopes. Cross 2 (the florist, midnight): someone carried いっぽん
// in, heavy, on a shoulder, and left with にほん. Amagi says a weapon in, knives out. Present
// the tuna: at the market a whole tuna is いっぽん. Cross 3 (Kuroda): "I left it outside";
// the tuna was in the fridge, and the clinic card shows the master couldn't have moved it.
// Cross 4 (Kuroda): "the two long things were my two hooks"; one of his hooks, branded クロ,
// was under the counter. Last: the knife roll's scrap of yellow tag matches the stub on the
// tuna's tail. He tore it off because it proved the fish ten kilos underweight.

=== c3_trial ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@day 7/21 7/22
@bg lobby
@music lobby
@card 22 July, 9:45 a.m. / Tokyo District Court, defendant lobby
@show joy worried
JOY: I've never been in a room this clean that wasn't a kitchen. #id:c3.court.001
OLLIE: Nervous? #id:c3.court.002
JOY: My hands are cold. The master says that's good. Warm hands cook the fish. #id:c3.court.003
HARU: Then you're ready. And so is Ollie. He's been counting everything since last night. Sheep included. #id:c3.court.004
@bg court
@music kaitei
@hide
@card 22 July, 10:00 a.m. / Tokyo District Court, Courtroom 2
@show judge normal
JUDGE: 「だい4ごう じけん。」 #id:c3.court.701 #en:Case number four.
JUDGE: The court is in session for the trial of Joy Ramos, for assault and theft. Mr. Grant. #id:c3.court.005 #via
@pose judge proverb
JUDGE: "Even rotten, a sea bream is a sea bream," they say. Quality shows. I hope the same holds for defence lawyers. #id:c3.court.006 #via
@pose judge normal
@show amagi normal
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c3.court.007 #en:The prosecution is ready.
AMAGI: At 10:50 the defendant quarrelled with her master, in front of three customers. At 11:10 a witness saw her leave carrying two things. Two of the master's knives are missing. #id:c3.court.008 #via
AMAGI: The witness: Mrs. Kinoshita, of the flower stall across the alley. #id:c3.court.009 #via
-> c3_x1

// ------------------------------------------------------------------ cross 1: the florist, 11:10
=== c3_x1 ===
~ checkpoint = -> c3_x1
~ stmts = 5
~ stmt = 1
@show kinoshita normal
KINOSHITA: Kinoshita Teruko. Flowers. Forty years in that alley. I see everything, and this is the first week anybody's asked. #id:c3.x1.001 #via
@music jinmon restart
@cross Ten past eleven (Mrs. Kinoshita)
HARU: (Numbers are easy. It's what comes after the number that I can't always carry across.) #id:c3.x1.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KINOSHITA: 11じ 10ぷんに、ジョイちゃんが みせから でて きました。 #stmt #id:c3.x1.s1 #en:At ten past eleven, Joy came out of the shop.
- 2: KINOSHITA: みせの まえは あかるいです。ジョイちゃんでした。 #stmt #id:c3.x1.s2 #en:It's bright in front of the shop. It was Joy.
- 3: KINOSHITA: [nanika]を 2[mai] [motte] いました。 #stmt #id:c3.x1.s3 #en:She was carrying two ^things:what^.
- 4: KINOSHITA: かわの ほうへ いきました。 #stmt #id:c3.x1.s4 #en:She went off towards the river.
- 5: KINOSHITA: その あと、みせは しずかでした。 #stmt #id:c3.x1.s5 #en:After that, the shop was quiet.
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
HARU: (That's all she saw at eleven. Amagi heard "two things" and thought "two knives". Did she say knives?) #id:c3.x1.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: You're sure of the time? #id:c3.x1.010
  KINOSHITA: The hotel van comes at quarter past. I was wrapping the last bouquets. #id:c3.x1.011 #via
- 2:
  OLLIE: You know her well? #id:c3.x1.012
  KINOSHITA: Three years. One stem every payday, for her room. #id:c3.x1.013 #via
- 3:
  OLLIE: Two things. What kind of things? #id:c3.x1.014
  KINOSHITA: 「……なにかです。」 #id:c3.x1.015 #en:...Something.
  HARU: ("Things" is mine. She says なにか, "something", and then a counting word. Counting words don't come through me, so it came out as "things".) #id:c3.x1.016
- 4:
  OLLIE: The river? Not the station? #id:c3.x1.017
  KINOSHITA: The market's that way, over the bridge. #id:c3.x1.018 #via
- 5:
  OLLIE: Quiet until when? #id:c3.x1.019
  KINOSHITA: Until midnight. #id:c3.x1.020 #via
  AMAGI: We will come to midnight. #id:c3.x1.021 #via
}
-> st

= present
{
- stmt == 3 && presented == "receipt":
  HARU: (The receipt says two envelopes got to Marusan. Amagi will say she had the knives as well. Is there anything in the witness's own words that says what shape they were?) #id:c3.x1.022
  -> st
- stmt == 3 && presented == "knife_roll":
  HARU: (That shows two knives are gone. It doesn't show what she was carrying. Listen to how the witness counts.) #id:c3.x1.023
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c3.x1.024 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "mai":
  {
  - hint == 0:
    @mark mai 1
  }
  -> win
- stmt == 3 && pointed == "what":
  HARU: (Yes, "things" is mine. But the Japanese has something I haven't: a counting word. What kind of thing does まい count?) #id:c3.x1.025
  -> st
- stmt == 3 && pointed == "nanika":
  HARU: (なにか: something. She doesn't know what it was. But she does tell us its shape.) #id:c3.x1.027
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c3.x1.026 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (Remember the flower stall. The roses were 2ほん. The wrapping paper was 2まい. Which did she say?) #id:c3.x1.030
- else:
  HARU: (Amagi says Joy walked out with two knives. Find the line where the witness says what Joy was carrying, and read how she counts it.) #id:c3.x1.031
}
-> st

= win
@stamp
OLLIE: Mrs. Kinoshita didn't say "two things". She said 2まい. #id:c3.x1.040
OLLIE: Japanese counts things by their shape. Paper, plates, tickets: まい. Long things, like roses, bottles, and knives: ほん. #id:c3.x1.041
OLLIE: If Joy had walked out with two knives, the witness would have said 2ほん. She said two flat things. #id:c3.x1.042
@show amagi normal
AMAGI: 「……[houchou]なら、2ほん。2ちょう でも。まいでは ない。」 #id:c3.x1.043 #en:...Knives would be 2ほん. Or 2ちょう. Never まい.
@show kinoshita flustered
KINOSHITA: 「はい！ ひらたい ものでした。」 #id:c3.x1.044 #en:Yes! They were flat.
@endcross
-> c3_what

// ------------------------------------------------------------------ what were they?
=== c3_what ===
~ checkpoint = -> c3_what
@music kaitei
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Two flat things. Does the defence know what they were? #id:c3.what.001 #via
+ [@present]
  {
  - presented == "receipt": -> right
  - else:
    @pose judge stern
    JUDGE: The court fails to see how that is flat, Mr. Grant. #id:c3.what.002 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: A receipt from the market office of Marusan Seafood: two envelopes from Sushi Hamada, counted twice and stamped at 11:35 p.m. #id:c3.what.010
OLLIE: The master's first payment, for next week's fish. #id:c3.what.801
OLLIE: ふうとう 2まい. She carried them over the bridge, exactly as Mrs. Kinoshita saw. #id:c3.what.011
@show amagi hit
AMAGI: 「……では、12じに もどった。」 #id:c3.what.012 #en:...Then she came back at midnight.
AMAGI: The witness has more to tell the court. About midnight. #id:c3.what.013 #via
-> c3_x2

// ------------------------------------------------------------------ cross 2: the florist, midnight
=== c3_x2 ===
~ checkpoint = -> c3_x2
~ stmts = 5
~ stmt = 1
@show amagi normal
AMAGI: One long thing goes in: a weapon. Two long things come out: the master's knives. The defendant came back. #id:c3.x2.001 #via
@show kinoshita normal
@music jinmon restart
@cross At midnight (Mrs. Kinoshita)
HARU: (Same rule as the envelopes: the counting words don't come through me. Read them yourself.) #id:c3.x2.002
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KINOSHITA: 12じに、だれかが [ura]の みちに きました。 #stmt #id:c3.x2.s1 #en:At twelve, someone came into the back alley.
- 2: KINOSHITA: くらくて、かおは みえませんでした。 #stmt #id:c3.x2.s2 #en:It was dark. I couldn't see a face.
- 3: KINOSHITA: その ひとは なにかを [hon:いっぽん] [motte] いました。 #stmt #id:c3.x2.s3 #en:They were carrying one ^thing:what^.
- 4: KINOSHITA: [ura]の ドアから みせに はいりました。 #stmt #id:c3.x2.s4 #en:They went into the shop by the back door.
- 5: KINOSHITA: 12じ 20ぷんに、なにかを [hon:にほん] [motte] でて いきました。 #stmt #id:c3.x2.s5 #en:At twenty past twelve, they came out carrying two ^things:what^.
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
HARU: (One of something in, two of something out. Amagi has decided what they were. The witness hasn't.) #id:c3.x2.003
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Someone. Not Joy? #id:c3.x2.010
  KINOSHITA: There's no light at the back. Only a shape. #id:c3.x2.011 #via
- 2:
  OLLIE: Tall? Short? #id:c3.x2.012
  KINOSHITA: Wide. Wider than Joy-chan. But in a raincoat, who can say? #id:c3.x2.013 #via
- 3:
  OLLIE: What kind of thing? #id:c3.x2.014
  KINOSHITA: 「かたに のせて いました。おもそうでした。」 #id:c3.x2.015 #en:On their shoulder. It looked heavy.
- 4:
  OLLIE: The back door wasn't locked? #id:c3.x2.016
  KINOSHITA: The master leaves it open at night, for deliveries. #id:c3.x2.017 #via
- 5:
  OLLIE: Two things. Heavy as well? #id:c3.x2.018
  KINOSHITA: No. Light. Wrapped in something white, under one arm. #id:c3.x2.019 #via
}
-> st

= present
{
- stmt == 3 && presented == "tuna": -> win
- stmt == 5 && presented == "tuna":
  HARU: (The tuna stayed in the fridge. Whatever came out at twenty past was something else. What went in?) #id:c3.x2.020
  -> st
- stmt == 3 && presented == "hook":
  HARU: (A hook's short; you hold it in your fist. And she says this was heavy, on a shoulder.) #id:c3.x2.021
  -> st
- (stmt == 1 || stmt == 2 || stmt == 4 || stmt == 5) && presented == "receipt":
  HARU: (It says where she was at 11:35. Not where she was at midnight. We need to know what that someone was carrying.) #id:c3.x2.026
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c3.x2.022 #via
}
-> penalty ->
-> st

= point
{
- stmt == 3 && pointed == "hon":
  HARU: (いっぽん. One long thing. Remember what Kuroda-san called it at the market? Is there anything in our file that's long and heavy, and wasn't there at 11:10?) #id:c3.x2.023
  -> st
- stmt == 3 && pointed == "what":
  HARU: ("Thing" is mine again. The counting word says what shape it was. Read it, and then ask what in our file has that shape.) #id:c3.x2.024
  -> st
- stmt == 5 && (pointed == "hon" || pointed == "what"):
  HARU: (Two long things going out, yes. But start with what came in. One long, heavy thing, on a shoulder.) #id:c3.x2.027
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c3.x2.025 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (At the market, いっぽん isn't always a stick. Think about what Kuroda-san bragged about, and what turned up in the fridge.) #id:c3.x2.030
- else:
  HARU: (Amagi says the long thing was a weapon. Find that line. Then look in the file for something long and heavy that arrived that night.) #id:c3.x2.031
}
-> st

= win
@stamp
OLLIE: One long thing, on the shoulder, heavy. Your Honour, at Toyosu Market a whole tuna is counted いっぽん. #id:c3.x2.040
OLLIE: When Joy left at 11:10, there was no tuna in the fridge. The next morning there was forty kilos of it, with the tag torn off its tail. #id:c3.x2.041
OLLIE: Somebody delivered a tuna at midnight, through the back door. #id:c3.x2.042
-> c3_who

// ------------------------------------------------------------------ who brought it?
=== c3_who ===
~ checkpoint = -> c3_who
@music kaitei
-> ask
= ask
{cred <= 0: -> game_over}
@show amagi hit
AMAGI: 「だれが？」 #id:c3.x2.043 #en:Who?
+ [@name]
  {
  - presented == "kuroda": -> right
  - presented == "joy":
    HARU: (Ollie. That's our client. Where would an apprentice get a whole tuna, at midnight?) #id:c3.who.001
    -> ask
  - presented == "hamada":
    HARU: (With his back? He hasn't lifted anything heavy since March. Who had a tuna to bring?) #id:c3.who.002
    -> ask
  - else:
    JUDGE: The court has trouble picturing that person with forty kilos of tuna on one shoulder, Mr. Grant. #id:c3.who.003 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The man who sold Sushi Hamada its tuna for twenty years, until the master stopped buying. The man the master owes three million yen. #id:c3.x2.044
OLLIE: 「[kuroda]さんです。」 #id:c3.x2.045 #en:Mr. Kuroda.
@sfx gallery_uproar
@show judge normal
JUDGE: Prosecutor? #id:c3.x2.046 #via
@show amagi normal
AMAGI: 「……よびます。」 #id:c3.x2.047 #en:...I'll call him.
@endcross
-> c3_kuroda

=== c3_kuroda ===
~ checkpoint = -> c3_kuroda
@show ban normal
BAN: Found him at the market, hosing down. He came quietly. Loudly, but quietly. #id:c3.x3.001 #via
@show kuroda normal
KURODA: 「[kimashita]よ！ よばれたから！」 #id:c3.x3.090 #en:I came, all right! I was called!
KURODA: Kuroda Tetsuo. Tuna. Yes, I took him a tuna. A present. Carried it into his fridge myself; his back's been useless since March. Is that a crime? I deliver! #id:c3.kur.001 #via
OLLIE: Yesterday you told me you were asleep. #id:c3.kur.801
KURODA: I was! Then I wasn't. #id:c3.kur.802 #via
HARU: (He's handed us the tuna before we could take it off him. So it isn't the tuna he's worried about. Listen for what he carried out.) #id:c3.kur.002
-> c3_x4

// ------------------------------------------------------------------ cross 3: Kuroda
=== c3_x4 ===
~ checkpoint = -> c3_x4
~ stmts = 5
~ stmt = 1
@show kuroda sweat
@music saigo restart
@cross What I took home (Mr. Kuroda)
HARU: (Mrs. Kinoshita saw two long things go out at twenty past twelve. He'll have to explain them.) #id:c3.x4.001
-> st

= st
{cred <= 0: -> game_over}
{stmt:
- 1: KURODA: [maguro]を [reizouko]に いれました。 #stmt #id:c3.x4.s1 #en:I put the tuna in the fridge.
- 2: KURODA: [oyakata]は げんきでした。 #stmt #id:c3.x4.s2 #en:The master was fine.
- 3: KURODA: かえる とき、[hon:にほん] [motte] いました。 #stmt #id:c3.x4.s3 #en:When I left, I was carrying two ^things:what^.
- 4: KURODA: おれの [tekagi]です。[tekagi] [hon:にほん]。 #stmt #id:c3.x4.s4 #en:My hooks. Two hand-hooks.
- 5: KURODA: [houchou]なんか しりません。 #stmt #id:c3.x4.s5 #en:I don't know anything about any knives.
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
HARU: (Two long things, he says, and he's told us what they were. Count them.) #id:c3.x4.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: And the master watched you do it? #id:c3.x4.010
  KURODA: He held the door. Grumbling. #id:c3.x4.011 #via
- 2:
  OLLIE: You talked? #id:c3.x4.012
  KURODA: About the weather. And money. Mostly money. #id:c3.x4.013 #via
- 3:
  OLLIE: The witness says they were wrapped in something white. #id:c3.x4.014
  KURODA: My towel! You wrap your hooks. Keeps the rain off. #id:c3.x4.015 #via
- 4:
  OLLIE: Two hooks. You always carry two? #id:c3.x4.016
  KURODA: Every tuna man does. One for each hand. You drag a tuna the way you drag a drunk. #id:c3.x4.017 #via
- 5:
  OLLIE: Nothing about knives at all? #id:c3.x4.018
  KURODA: I sell fish. I don't cut them. #id:c3.x4.019 #via
}
-> st

= present
{
- (stmt == 3 || stmt == 4) && presented == "hook": -> win
- stmt == 2 && presented == "hook":
  HARU: (The hook was by the master, yes. But listen first to what he says he carried home.) #id:c3.x4.020
  -> st
- stmt == 5 && (presented == "knife_roll" || presented == "hook"):
  HARU: (The knives come next. First: he says he went home with two hooks. Did he?) #id:c3.x4.021
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c3.x4.022 #via
}
-> penalty ->
-> st

= point
{
- (stmt == 3 || stmt == 4) && (pointed == "hon" || pointed == "what" || pointed == "tekagi"):
  HARU: (Two hooks, he says. Is there anything in our file that says he didn't take both home?) #id:c3.x4.024
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c3.x4.023 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3 || stmt == 4:
  HARU: (Two hooks, he says. But one hook spent that night under Sushi Hamada's counter. Look at what's burnt into its handle.) #id:c3.x4.030
- else:
  HARU: (He's explaining away the two long things Mrs. Kinoshita saw. Find where he says what they were.) #id:c3.x4.031
}
-> st

= win
@stamp
{
- stmt == 3:
  OLLIE: Two long things, Mr. Kuroda. Your hooks, I suppose? Then explain this one. #id:c3.x4.039
- else:
  OLLIE: Two hooks, Mr. Kuroda? Then explain this one. #id:c3.x4.040
}
OLLIE: A tuna hook, found under the counter beside the master, where it skidded in the dark. Burnt into the handle: クロ. #id:c3.x4.041
HARU: (くろ: black. くろだ: black field. Market men brand their tools with their own names, so nobody walks off with them.) #id:c3.x4.042
OLLIE: Yesterday at the market you had one hook in your sash. One. You've just told this court you took two home. #id:c3.x4.043
OLLIE: So where's its twin? Under Sushi Hamada's counter. #id:c3.x4.044
@show kuroda sweat
KURODA: So I dropped a hook! So what! That doesn't mean I touched his knives! The girl took them! She had all night! #id:c3.x4.045 #via
@endcross
-> c3_knife

// ------------------------------------------------------------------ the knives
=== c3_knife ===
~ checkpoint = -> c3_knife
-> ask
= ask
{cred <= 0: -> game_over}
@show judge normal
JUDGE: Mr. Grant. The hook puts the witness beside the master. Is there anything that puts him beside the master's knives? #id:c3.knife.001 #via
+ [@present]
  {
  - presented == "knife_roll": -> right
  - presented == "tuna":
    HARU: (Yes: the tag torn off the tail. Somebody tore it off. Where did the missing piece go?) #id:c3.knife.002
    -> ask
  - presented == "hook":
    HARU: (The hook's done its work. The knives were kept somewhere. What was caught there?) #id:c3.knife.003
    -> ask
  - else:
    @pose judge stern
    JUDGE: The court fails to see the connection. #id:c3.knife.004 #via
  }
  -> penalty ->
  -> ask

= right
@stamp
OLLIE: The master's knife roll. Two pockets empty. And caught in its ties, a scrap of yellow plastic. #id:c3.knife.010
OLLIE: The tuna in that fridge came with a yellow auction tag on its tail: the lot, the buyer, and the weight. Somebody tore it off. #id:c3.knife.011
OLLIE: A piece of it stayed in his hand, and caught in the ties when he took the knives. Prosecutor, I believe the tear will match. #id:c3.knife.012
@show amagi normal
AMAGI: 「……ばん けいじ。」 #id:c3.knife.013 #en:...Detective Ban.
@show ban lab
BAN: The lab called ten minutes ago. Same plastic, same tear. The lot number starts on the stub and ends on the scrap: 128. #id:c3.knife.014 #via
BAN: The auction house says lot 128 went to Kuroda Fisheries. #id:c3.knife.801 #via
@show kuroda breakdown
@music none cut
@sfx shock
KURODA: 「……まいった。」 #id:c3.knife.015 #en:...You've got me.
@music jihaku late
HARU: (まいった: the plain まいりました. Market men don't do humble.) #id:c3.knife.016
KURODA: Three million yen. A year of tuna on credit, because he was Hamada and I was proud to sell to him. #id:c3.knife.017 #via
KURODA: Then he says I've been cheating him on the weights. And he sends the girl over the bridge to pay Marusan. In two envelopes. #id:c3.knife.018 #via
KURODA: So I took him the best fish I had. To show him. He weighed it, there in the kitchen. Ten kilos under the tag. He was right. #id:c3.knife.019 #via
KURODA: I tore the tag off. As if that would make it heavier. He laughed at me, turned his back, and went out to his counter. #id:c3.knife.026 #via
KURODA: I went after him. I had the hook in my hand. Then he was on the floor, and the hook was gone somewhere in the dark. #id:c3.knife.020 #via
KURODA: His knives were on the counter. His teacher's knives. Three million, near enough. Fair's fair, I thought. Then he groaned, and I ran. #id:c3.knife.021 #via
KURODA: They're in my ice room, in my towel. I couldn't even sell them. #id:c3.knife.022 #via
@show judge normal
JUDGE: Bailiff. #id:c3.knife.023 #via
@pose judge proverb
JUDGE: "If the fish has a heart, the water has one too," Mr. Grant: be good to people and they are good to you. It seems it works the other way as well. #id:c3.knife.024 #via
@pose judge normal
JUDGE: The court is ready to give its verdict. #id:c3.knife.025 #via
@music none
@verdict notguilty
-> c3_epilogue

=== c3_epilogue ===
~ in_trial = false
~ checkpoint = -> c3_epilogue
@bg lobby_pm
@music muzai
@pose haru smile
@show joy normal
JOY: Not guilty. I want to cry, but I have to be at the shop at five to wash the rice. #id:c3.epi.001
OLLIE: The shop's closed, Joy. #id:c3.epi.002
JOY: The rice doesn't know that. #id:c3.epi.003
@sfx phone
Her phone rings. She answers it standing to attention. #id:c3.epi.801
JOY: 「はい。……はい！」 #id:c3.epi.004 #en:Yes. ...Yes!
@sfx phone_off
JOY: He's awake. The first thing he asked was who's been feeding the flounders. #id:c3.epi.005
@show ban normal
BAN: The knives, from Kuroda's ice room. There was an engraver's ticket in with them. One blade done, one to do. #id:c3.epi.721 #via
OLLIE: There's a name on the one that's done. ジ... ョ... イ. ...Joy. #id:c3.epi.722
@pose haru sad
HARU: There was no "you" in 「まだ はやい」, Joy. I put that there. He meant the knives. #id:c3.epi.723
@show joy fierce
JOY: Then he said that next week I make the first piece for a customer. "いっかん," he said. One piece. #id:c3.epi.006
@pose haru smile
HARU: かん: the counting word for pieces of sushi. There's a counting word for everything. #id:c3.epi.007
HARU: 「[okyakusama]は オリーさん！」 #id:c3.epi.090 #en:Ollie's the customer! #read
OLLIE: Is there one for lawyers? #id:c3.epi.008
HARU: にん, like anybody. Or for you, after this week, ひき. Small, tired animal. #id:c3.epi.009
@show kinoshita normal
KINOSHITA: 「ジョイちゃん！」 #id:c3.epi.010 #en:Joy!
KINOSHITA: Flowers. One stem, like every payday. On the house. #id:c3.epi.011 #via
JOY: 「[hon:いっぽん]。」 #id:c3.epi.012 #en:One.
@show amagi normal
AMAGI: 「ラモスさん。もうしわけ ありませんでした。」 #id:c3.epi.013 #en:Ms. Ramos. I am sorry.
@hide
For a moment nobody says anything. Then Joy bows to him, very low, the way she bows to her master. #id:c3.epi.014
HARU: (There are about nine ways to say sorry in Japanese, and he went straight to the top one.) #id:c3.epi.701
OLLIE: (For two days in a cell?) #id:c3.epi.702
HARU: (That wasn't a two-days sorry. That one's a lot older.) #id:c3.epi.703
@sfx phone
OKADA: Ollie! Three for three. The committee has stopped pretending. #id:c3.epi.015
@sfx phone_off
@end c3
-> END
