// Case 8: The First Word — the finale, and the new court's case number one (the game shows it as "Case 1").
// Nine years ago Haru's grandmother fell down the stairs in Osaka. Her tenant, Mr. Marsh from
// Hull, said to ten-year-old Haru: "I'm sorry about your grandma, love." A constable asked the
// child what he was saying. She answered ごめんなさい: the word any interpreter would choose, and
// not a wrong one. English has one "sorry" for "I did it" and "how sad for you"; Japanese has two.
// It went down as a confession. The constable had also written the English in katakana:
// アイム ソーリー アバウト ユア グランマ. Anyone could read it. Everyone stopped at ソーリー, which in
// Japanese is only a word for apologising. (So never write that nobody could read the page.) The young
// prosecutor, Amagi, read on, and sent it to the court interpreter, Kirishima, who queried it in
// writing. Amagi took the query upstairs once, was overruled, and let it stand. He has not spoken
// English in a courtroom since.
// Nobody lies about the facts here. The case turns on ユア, "your": the one word that says who he
// was talking to. Rule 1 still holds: neither the Japanese nor Haru was wrong.
//
// The reversal: all season Ollie has read Japanese that English lost. Here the court must read
// English that Japanese lost, and the player reads it for them.

=== c8_start ===
~ case_n = 8
~ in_trial = false
~ checkpoint = -> c8_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg none
@card 20 August, nine years ago, 9:10 p.m. / Tsuruhashi, Osaka
A man's voice, in English, very low. "I'm sorry..." The rest is lost under a policeman's. #id:c8.open.001
「なんて いうてんの？」 #id:c8.open.002 #en:What's ^he^ saying?
A child's voice, quick and helpful. #id:c8.open.003
「[gomennasai]って いうてはるよ。」 #id:c8.open.004 #en:^He^ says he's sorry.
A pencil, writing it down. #id:c8.open.005
-> c8_firm

// ------------------------------------------------------------------ the firm, that night
=== c8_firm ===
@bg firm_night
@music night
@card 5 February, 10:30 p.m. / Okada & Partners, Tokyo
@evidence badge quiet
@profile haru quiet
OLLIE: Haru. What Kirishima said. Osaka. #id:c8.firm.001
HARU: Ollie. Client. #id:c8.firm.002
OLLIE: We haven't got one. #id:c8.firm.009
@pose haru sad
@sfx crinkle
An envelope slides under the door. No sender. #id:c8.firm.003
HARU: A court file. Nine years old, from Osaka. Clipped to the front, a new sheet: "New Court. Case number one. Adjourned." One line's underlined. #id:c8.firm.004
@evidence record
HARU: 「ひこくにんは 『[gomennasai]』と いいました。」 #id:c8.firm.005 #en:The defendant said, "I'm sorry."
OLLIE: So he confessed. #id:c8.firm.006
HARU: No. Ollie, no. That's not what he said. #id:c8.firm.007
HARU: That's what I said he said. #id:c8.firm.008
@profile marsh
-> hub

= hub
@bg firm_night
~ objective = "Read the file. Then find out what came after \"I'm sorry\"."
+ [Look: The photocopy] -> copy
+ [Look: The sign over the sink] -> sink
+ [Talk: Haru] -> haru
+ {copy > 0} [Talk: Ms. Okada] -> okada
+ {c8_ready()} [Move: Ask for the hearing] -> c8_court

= copy
@look 88 56
{
- copy > 1:
  The photocopy. Two lines of typing, and a red smudge where somebody's name should be. #id:c8.copy.001
  -> hub
}
At the back of the file, one loose photocopy. The top has been cut off by the machine. #id:c8.copy.002
@evidence query
HARU: It's a note, from the court interpreter. "The defendant's English says more than the Japanese in the statement. Please advise." Signed Kirishima. #id:c8.copy.003
OLLIE: Our Kirishima? #id:c8.copy.004
HARU: He heard it. He was in the room, nine years ago, and he heard it. #id:c8.copy.005
OLLIE: Who did he send it to? #id:c8.copy.006
HARU: That's the part the photocopier ate. There's a seal, but it's a blur. Red jam on toast. #id:c8.copy.007
-> hub

= sink
{
- sink > 1:
  HARU: It's still your turn. #id:c8.sink.001
  -> hub
}
OLLIE: While we're reading things. That sign. I've been trying to translate it since June. #id:c8.sink.002
Over the sink, in marker pen: 「ソーリー！ イッツ ユア ターン」 #id:c8.sink.003
OLLIE: There's no はし in it. No まい. I can't find a verb. I think it might be Dutch. #id:c8.sink.004
HARU: Say it out loud. #id:c8.sink.005
@teach soorii
OLLIE: ソー... リー. Sō... rī. #id:c8.sink.006
@teach yua
OLLIE: イッツ... ユア... ターン. It's... your... #id:c8.sink.007
OLLIE: Haru. This is about the washing-up. #id:c8.sink.008
HARU: Eight months, Ollie. Eight months of mugs. #id:c8.sink.009
HARU: It's English, written down by ear. Anyone Japanese can read it out, and nobody ever does anything about it. #id:c8.sink.010
HARU: No English person can read it at all. You have to be a bit of both. #id:c8.sink.801
-> hub

= haru
{
- haru > 1:
  HARU: "I'm sorry", and then something. Every time I get to the something, I'm asleep on the stairs. #id:c8.haru.001
  -> hub
}
@show haru sad
HARU: Mr. Marsh had the upstairs room. He taught English to businessmen, badly, he said. He cheated at rummy, but only so I'd catch him. #id:c8.haru.002
HARU: Grandma fell down the stairs. I came out in my pyjamas, and she was at the bottom, and he was holding my hand. He was crying. He was saying something to me. #id:c8.haru.003
HARU: Then there was a policeman, and he asked me what the foreigner was saying. #id:c8.haru.004
HARU: And I knew! I was ten and I knew! I was so proud of how fast I was. #id:c8.haru.005
OLLIE: [gomennasai]. #id:c8.haru.006
HARU: It's not even wrong. That's what "I'm sorry" is. Ask any interpreter in the world. #id:c8.haru.007
HARU: They took him to the police box to write it down properly, they said. #id:c8.haru.008
HARU: The week after, Grandma came home with her arm in plaster, and his room was empty. She said he'd gone back to his country. I thought he just didn't say goodbye. #id:c8.haru.801
OLLIE: What came after it? After "I'm sorry"? #id:c8.haru.009
HARU: I don't know. I've got the first two words, and his hand, and then nothing. #id:c8.haru.010
OLLIE: Then that's the case. Somebody in that house heard the rest. #id:c8.haru.011
-> hub

= okada
{
- okada > 1:
  OKADA_HERE: Go home, the pair of you. ...No. I know you won't. #id:c8.okada.001
  -> hub
}
@sfx door
A key in the lock. It isn't a voice on the phone, for once. Ms. Okada is standing in the doorway in a wet coat, looking at the pen on the desk in front of Haru. #id:c8.okada.002
OKADA_HERE: You kept it. #id:c8.okada.003
HARU: The pen? A lady gave me it when I was eleven. She was... #id:c8.okada.004
HARU: ...crying. #id:c8.okada.005
OKADA_HERE: I had just lost. He was my client. I went to tell your grandmother, and there was a little girl on the step who wanted to know why grown-ups never wrote down which words were theirs. #id:c8.okada.006
@profile okada quiet
OLLIE: "When you have to add a word, write it in this." #id:c8.okada.007
OKADA_HERE: It was the only useful thing I said that year. #id:c8.okada.008
HARU: My interview was on the phone. You asked me what I write with. #id:c8.okada.801
OKADA_HERE: And you told me. #id:c8.okada.802
OLLIE: He must have told you what he really said. #id:c8.okada.009
OKADA_HERE: He did. And if I tell you, it's worth nothing. She was there; she's a witness. It has to come out of the file, not out of me. #id:c8.okada.010
OLLIE: The photocopy. Who was it sent to? #id:c8.okada.011
OKADA_HERE: It wasn't sent to me. #id:c8.okada.012
OLLIE: (She said that very quickly.) #id:c8.okada.013
OLLIE: And the envelope? #id:c8.okada.014
OKADA_HERE: Somebody who'll have to tell you themselves. #id:c8.okada.015
OLLIE: One more. A barrister from Manchester who couldn't read a shop sign. Why me? #id:c8.okada.016
OKADA_HERE: Because everyone else in this country would have thought they understood it. #id:c8.okada.017
-> hub

=== function c8_ready() ===
~ return (evidence ? "query") && (c8_firm.sink > 0) && (c8_firm.haru > 0) && (c8_firm.okada > 0)

// ------------------------------------------------------------------ the hearing
=== c8_court ===
~ in_trial = true
~ cred = 5
~ retrial = false
~ objective = ""
@hide
@day 2/5 2/19
@bg lobby
@music lobby
@card 19 February, 9:45 a.m. / Tokyo District Court, defendant lobby
@show haru sad
HARU: There's nobody on the bench. It's strange, a lobby without a client in it. #id:c8.lobby.001
OLLIE: He's in Hull. It's a quarter to one in the morning there. Okada's got him on the telephone, with a flask. #id:c8.lobby.002
HARU: Is he angry? #id:c8.lobby.003
OLLIE: She says he asked if you still wear your hair in bunches. #id:c8.lobby.004
HARU: ...Right. In there, I'm glass. I'm only glass. Let's go. #id:c8.lobby.005
@bg court
@music kaitei
@hide
@card 19 February, 10:00 a.m. / Tokyo District Court, Courtroom 2
@show judge normal
@profile judge quiet
JUDGE: 「だい1ごう じけん。」 #id:c8.court.001 #en:Case number one.
JUDGE: I sat on that bench, Mr. Grant. When I told you not to make me regret it, I was not talking about you. #id:c8.court.002 #via
JUDGE: This court could not open another court's archive while it was an experiment. As of this month, it can. The case of Peter Marsh is reopened. #id:c8.court.003 #via
JUDGE: Everyone at these tables had a part in that case, Mr. Grant, except you. If there is an objection to that, it will have to be yours. #id:c8.court.801 #via
OLLIE: None, Your Honour. I'd like you all to hear it. #id:c8.court.802
@show amagi normal
@profile amagi quiet
AMAGI: 「けんさつがわ、じゅんびは できて います。」 #id:c8.court.004 #en:The prosecution is ready.
@pose haru normal
HARU: (He always says that. Today he looked at his shoes first.) #id:c8.court.005
AMAGI: Before I read the record: the prosecution discloses one page. It is from the constable's own notebook. It was in my file, and it was never shown to the first court. #id:c8.court.006 #via
@evidence constable
OLLIE: (Katakana. The whole page. He wrote down what he heard, before he asked the child what it meant.) #id:c8.court.007
HARU: (I can see your lips moving. Don't read it yet. First show them why it matters.) #id:c8.court.008
-> c8_x1

// ------------------------------------------------------------------ cross 1: the record
=== c8_x1 ===
~ checkpoint = -> c8_x1
~ stmts = 5
~ stmt = 1
@show amagi normal
@music jinmon restart
@cross The record (Prosecutor Amagi)
HARU: (He's not a witness. He's only reading. But a record's a kind of testimony. Listen for where it stops too soon.) #id:c8.x1.001
-> st

= st
{cred <= 0: -> c8_over}
{stmt:
- 1: AMAGI: 9じ10ぷんに、けいさつかんが [kimashita]。 #stmt #id:c8.x1.s1 #en:At ten past nine, a constable came.
- 2: AMAGI: おばあさんが かいだんの したに たおれて いました。 #stmt #id:c8.x1.s2 #en:The grandmother was lying at the foot of the stairs.
- 3: AMAGI: ひこくにんは 「[gomennasai]」と いいました。 #stmt #id:c8.x1.s3 #en:The defendant said, "I'm sorry."
- 4: AMAGI: [tsuuyaku]は 10さいの こどもでした。 #stmt #id:c8.x1.s4 #en:The interpreter was a child of ten.
- 5: AMAGI: ひこくにんは つみを みとめました。 #stmt #id:c8.x1.s5 #en:The defendant admitted the offence.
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
HARU: (Nine years of people nodding at that. Which line would somebody have had to interpret?) #id:c8.x1.002
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: Who called him? #id:c8.x1.010
  AMAGI: The defendant did. He knew one sentence for it. He said it eleven times. #id:c8.x1.011 #via
- 2:
  OLLIE: What did she say had happened? #id:c8.x1.012
  AMAGI: That she fell. She said so that night, in hospital, and at the trial. The court found that she was a kind woman. #id:c8.x1.013 #via
- 3:
  OLLIE: Haru. Put that back into English for me. #id:c8.x1.014
  HARU: "I'm sorry." #id:c8.x1.015
  OLLIE: And he said, in English... #id:c8.x1.016
  HARU: "I'm sorry." It goes round and comes out the same. There's nothing wrong with it. #id:c8.x1.017
  OLLIE: That's what's wrong with it. It's the same word at both ends, and I don't think it's the same sorry. #id:c8.x1.018
- 4:
  OLLIE: Was there nobody else? #id:c8.x1.019
  AMAGI: There was nobody else awake. She was quick, and she was sure. The constable wrote that she was "a great help". #id:c8.x1.020 #via
  HARU: (I had a certificate. From the police box. With a cartoon dog on it.) #face:sad #id:c8.x1.021
- 5:
  OLLIE: In how many words? #id:c8.x1.022
  AMAGI: In one. #id:c8.x1.023 #via
}
-> st

= present
{
- stmt == 3 && presented == "constable": -> win
- stmt == 5 && presented == "constable":
  HARU: (That's the conclusion they drew. Find the line that says what he said.) #id:c8.x1.030
  -> st
- stmt == 3 && presented == "query":
  HARU: (That says there was more. It doesn't say what. Have we got anything that does?) #id:c8.x1.031
  -> st
- presented == "record":
  HARU: (That's what he's reading from. It'll agree with itself all day.) #id:c8.x1.032
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c8.x1.033 #via
}
-> penalty ->
-> st

= point
{
- pointed == "gomennasai":
  HARU: (It's the right word. I've checked it every night for a fortnight. But was it all he said?) #face:sad #id:c8.x1.034
  -> st
- pointed == "tsuuyaku":
  HARU: (That's me. Hello.) #face:soft #id:c8.x1.035
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c8.x1.036 #via
}
-> penalty ->
-> st

= hint
{
- stmt == 3:
  HARU: (One word went down in the record. The constable's page has five on it.) #id:c8.x1.037
- else:
  HARU: (Go to the line with my word in it. Then look at what the constable heard before I opened my mouth.) #id:c8.x1.038
}
-> st

= win
@stamp
OLLIE: The record says he said one word. The constable's own notebook says he said five. #id:c8.x1.040
OLLIE: The constable knew one word of it. The rest was noise, so he did what an honest man does: he wrote down the noise. Then he asked a child, and he only kept the answer. #id:c8.x1.041
@show judge normal
JUDGE: This page was before the court? #id:c8.x1.042 #via
@show amagi normal
AMAGI: 「……いいえ。」 #id:c8.x1.043 #en:...No.
JUDGE: Then read it now, Prosecutor. Aloud. As it is written. #id:c8.x1.044 #via
@endcross
-> c8_page

// ------------------------------------------------------------------ the page
=== c8_page ===
~ checkpoint = -> c8_page
~ stmts = 1
~ stmt = 1
@show amagi normal
@music saigo restart
@cross What the constable heard (Prosecutor Amagi)
-> st

= st
{cred <= 0: -> c8_over}
AMAGI: アイム [soorii] アバウト [yua] グランマ。 #stmt #solo #id:c8.pg.s1 #en:He reads it one syllable at a time, like a man crossing ice. It isn't Japanese. So what is it?
+ [@press] -> press
+ [@point] -> point
+ [@hint] -> hint

= press
OLLIE: Again, please. #id:c8.pg.010
Amagi reads it again. Faster this time, and quieter. He isn't reading it any more. He's saying it. #id:c8.pg.011
-> st

= point
{
- pointed == "yua": -> win
- pointed == "soorii":
  OLLIE: (Everybody reads that one. Sorry about what? Sorry to whom?) #id:c8.pg.012
  -> st
- else:
  JUDGE: The court has read that word, Mr. Grant. What is your point? #id:c8.pg.013 #via
}
-> penalty ->
-> st

= hint
OLLIE: (It's the sign over the sink. Say it out loud. A confession is about what I did. Which word here isn't about him at all?) #id:c8.pg.014
-> st

= win
@stamp
OLLIE: ユア. It was over our sink for eight months. "Your." #id:c8.pg.020
OLLIE: "I'm sorry about your grandma." #id:c8.pg.021
@music none cut
Nobody moves. In the interpreter's chair, Haru has put her pen down. #id:c8.pg.022
OLLIE: He wasn't talking to the police, Haru. He was talking to you. #id:c8.pg.023
@pose haru sad
HARU: "...about your grandma, love." #id:c8.pg.024
HARU: He said "love". He called everyone love. He was holding my hand. #id:c8.pg.025
OLLIE: Japanese has two words for that, Your Honour. One is [gomennasai]: I did it, forgive me. The other is [taihen]でしたね: how hard this must be for you. English has one. A ten-year-old was asked which it was, and nobody told her she was being asked. #id:c8.pg.026
@show judge normal
JUDGE: And nobody in that courtroom read this page? #id:c8.pg.027 #via
@show kirishima normal
@profile kirishima
KIRISHIMA: I did, Your Honour. #id:c8.pg.028
@endcross
-> c8_x2

// ------------------------------------------------------------------ cross 2: the interpreter
=== c8_x2 ===
~ checkpoint = -> c8_x2
~ stmts = 4
~ stmt = 1
@show kirishima normal
@pose kirishima normal
@music hitori
@cross What I translated (Mr. Kirishima)
@pose haru normal
HARU: (He's going to say it in Japanese, and I'm going to interpret him. Glass, through glass. Watch what he does with himself.) #id:c8.x2.001
-> st

= st
{cred <= 0: -> c8_over}
@show kirishima
{stmt:
- 1: KIRISHIMA: わたしは 22ねん、[tsuuyaku]を して います。 #stmt #id:c8.x2.s1 #en:I have been an interpreter for twenty-two years.
- 2: KIRISHIMA: さいばんで、ひこくにんの ことばを ぜんぶ やくしました。 #stmt #id:c8.x2.s2 #en:At the trial, I translated every word the defendant said.
- 3: KIRISHIMA: [tsuuyaku]は ガラスです。いけんは [arimasen]。 #stmt #id:c8.x2.s3 #en:An interpreter is glass. ^We^ have no opinions.
- 4: KIRISHIMA: あの ページを よみました。 #stmt #id:c8.x2.s4 #en:I read that page.
- 5: KIRISHIMA: でも、だれにも いいませんでした。 #stmt #id:c8.x2.s5 #en:But I told nobody.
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
{
- stmts == 4:
  HARU: (He stops there. He read it, and... and then what? Ask him.) #id:c8.x2.002
- else:
  HARU: (He'd make somebody a very good villain. That's what worries me.) #id:c8.x2.003
}
~ stmt = 1
-> st

= press
{stmt:
- 1:
  OLLIE: And in all that time, how often have you been asked what you thought? #id:c8.x2.010
  KIRISHIMA: Never. It is the best thing about the work. #id:c8.x2.011 #via
- 2:
  OLLIE: Including what he said about that night? #id:c8.x2.012
  KIRISHIMA: He told the court he had been comforting the child. I translated it. The court had the statement in Japanese already, and it was shorter. #id:c8.x2.013 #via
- 3:
  OLLIE: No opinions at all? #id:c8.x2.014
  KIRISHIMA: One does not ask a window. #id:c8.x2.015 #via
  HARU: (I've watched him add three words to a sentence. He's a window with curtains.) #id:c8.x2.016
- 4:
  OLLIE: You read it. You understood it. What did you do then, Mr. Kirishima? #id:c8.x2.017
  @show kirishima bare
  @look face
  Kirishima takes off his glasses. Without them he looks like somebody. #id:c8.x2.018
  KIRISHIMA: You would like that in the record? Very well. Add a line. #id:c8.x2.019
  ~ stmts = 5
  ~ stmt = 5
- 5:
  OLLIE: Nobody? For nine years? #id:c8.x2.020
  KIRISHIMA: Write it down as it is, Ms. Ono. It is not a difficult sentence. #id:c8.x2.021
}
-> st

= present
{
- stmt == 5 && presented == "query": -> win
- stmts == 5 && stmt >= 2 && stmt <= 4 && presented == "query":
  HARU: (Right paper, wrong line. He wrote this to somebody. Which line says he didn't?) #id:c8.x2.038
  -> st
- stmt == 4 && presented == "query":
  HARU: (He read it, and he wrote that. So ask him what he did next, and see if it matches.) #id:c8.x2.030
  -> st
- (stmt == 2 || stmt == 3) && presented == "query":
  HARU: (So glass has opinions, and types them. But he hasn't denied it yet. Get him to say what he did with that page.) #id:c8.x2.031
  -> st
- stmt == 2 && presented == "constable":
  HARU: (He did translate it. They just liked my version better.) #face:sad #id:c8.x2.032
  -> st
- else:
  @pose judge stern
  JUDGE: The court fails to see a contradiction. #id:c8.x2.033 #via
}
-> penalty ->
-> st

= point
{
- pointed == "tsuuyaku" || pointed == "arimasen":
  HARU: (He believes that. I did, too, until about a fortnight ago. It isn't the word that's wrong. It's what he says he did.) #face:soft #id:c8.x2.034
  -> st
- else:
  JUDGE: The defence is pointing at a perfectly ordinary word, Mr. Grant. #id:c8.x2.035 #via
}
-> penalty ->
-> st

= hint
{
- stmts == 4:
  HARU: (There's a hole after the last line. Go there, and Ask.) #id:c8.x2.036
- else:
  HARU: (He says he told nobody. We've got a photocopy with a red smudge on it.) #id:c8.x2.037
}
-> st

= win
@stamp quiet
OLLIE: "The defendant's English says more than the Japanese in the statement. Please advise." You did tell somebody, Mr. Kirishima. In writing. You signed it. #id:c8.x2.040
Haru stops halfway through interpreting that. #id:c8.x2.041
@pose haru sad
HARU: You did? #face:sad #id:c8.x2.042
KIRISHIMA: ...I hoped you would not have found that. #id:c8.x2.043
OLLIE: You've just told a court you're worse than you are. #id:c8.x2.044
KIRISHIMA: An interpreter does not accuse the court he serves. If I say I told nobody, there is one man to blame, and he is standing here. #id:c8.x2.045
@show judge normal
JUDGE: I have sat above you for nine years, Mr. Kirishima, and I never once asked you. Whom did you tell? #id:c8.x2.046 #via
@show kirishima bare
KIRISHIMA: 「……[tsuuyaku]に いけんは [arimasen]。」 #id:c8.x2.047 #en:...The interpreter has no opinion.
@endcross
-> c8_seal

// Found guilty a second time, on Haru's word: this time it's Ollie who picks her up, in her own words from the dock.
=== c8_over ===
@endcross
@verdict guilty
JUDGE: The court has heard enough. The defendant is found guilty. #id:c8.over.001 #via
@show haru sad
Haru has interpreted it, every word. Nine years ago it only took one. #id:c8.over.002
OLLIE: Haru. Look at me. No. That's not how this ends. #face:baffled #id:c8.over.003
OLLIE: Close your eyes. We go back to where it went wrong, and this time we let him finish. #face:warm #id:c8.over.004
-> game_over.back

// ------------------------------------------------------------------ whose seal?
=== c8_seal ===
~ checkpoint = -> c8_seal
@show ban normal
@profile ban quiet
BAN: He won't say. So I'll read you the original. #id:c8.seal.001 #via
BAN: Osaka archive, basement two. I went down expecting to dig for a week. Somebody had left the box out for me, with a ribbon round it. #id:c8.seal.002 #via
@evidence query_original
BAN: Same note. This one's got a routing box, and a seal in it you can read. #id:c8.seal.003 #via
HARU: (Ollie. It wasn't sent to her, she said. She said it so fast. I can't look. You read it.) #face:sad #id:c8.seal.004
-> ask
= ask
HARU: (Whose name is it?) #face:sad #id:c8.seal.005
* [おかだ]
  OLLIE: (That's what I was afraid it would say. It isn't what it says. Look again.) #id:c8.seal.006
  -> ask
* [はなむら]
  JUDGE: I would deserve it, Mr. Grant. But that is not my seal. #id:c8.seal.007 #via
  -> ask
* [あまぎ]
  @mark amagi 1
- OLLIE: あ... ま... ぎ. #id:c8.seal.008
OLLIE: 「[amagi]さんです。」 #id:c8.seal.009 #en:It's Mr. Amagi.
@show ban normal
BAN: There's a second seal beside his. Furuya. Chief Prosecutor, Osaka, retired. Same afternoon. And two words in brush: "No action." #id:c8.seal.010 #via
@show amagi normal
@music none cut
@sfx shock
Prosecutor Amagi stands up. He buttons his jacket. Then he does something nobody has ever heard him do in a courtroom. #id:c8.seal.011
@music jihaku
@pose amagi english
AMAGI: I will say this in English, Your Honour, because that is the language it was in. #id:c8.x.040
AMAGI: Nine years ago that page was in my file. The police had read it before it came to me. They got as far as ソーリー, and stopped. #id:c8.x.041
AMAGI: I did not stop. I read it twice. "Your grandma." It was not a confession. I was almost sure. #id:c8.x.801
AMAGI: Mr. Kirishima says he told nobody. He told me. I had sent him the page, hoping he would say it was nothing. He wrote back that it was something. #id:c8.x.043
AMAGI: I took that upstairs, once. The answer was that an interpreter's doubt is not evidence, and a child's Japanese is. It was sealed that afternoon. #id:c8.x.802
AMAGI: I was twenty-six. It was my first case. I did not go upstairs a second time. That part is mine. #id:c8.x.044
HARU: (The nine-years sorry.) #face:soft #id:c8.x.047
AMAGI: Since then I have not spoken English in a courtroom. And every case whose Japanese troubled me, I sent to Ms. Okada first. I could not say it. I could see to it that someone did. #id:c8.x.045
OLLIE: You're the somebody who reads the files. You left the box out. You put the envelope under our door. #id:c8.x.048
AMAGI: I was hoping you would be good at this, Mr. Grant. I was rather afraid of it, too. #id:c8.x.049
AMAGI: 「けんさつがわ、むざいに いぎは [arimasen]。」 #id:c8.x.046 #en:The prosecution has no objection to an acquittal.
AMAGI: 「……[mairimashita]。」 #id:c8.x.042 #en:...I give up.
-> c8_call

// ------------------------------------------------------------------ the call
=== c8_call ===
~ checkpoint = -> c8_call
@show judge normal
JUDGE: Is the defendant on the line? #id:c8.call.001 #via
@music none
@sfx phone
@hide
A crackle. A kettle, a long way off. It is twenty past one in the morning in Hull. #id:c8.call.002
MARSH: Hello? Have I missed it? #id:c8.call.003
HARU: Mr. Marsh? It's... #id:c8.call.008
MARSH: Koharu? That's never little Koharu. Do you still cheat at rummy? #id:c8.call.004
MARSH: Oh, love. I'm sorry. You were only ten. #id:c8.call.005
The interpreter's chair is silent. Haru has both hands over her mouth. #id:c8.call.009
JUDGE: 「……[tsuuyaku]は？」 #solo #id:c8.call.006 #en:Tsūyaku: interpreter. When a court says it, it means Haru.
OLLIE: I'll do it, Your Honour. #id:c8.call.007
OLLIE: (One sorry in English. Two in Japanese. He didn't do anything. So which one is it?) #id:c8.call.010
-> ask
= ask
OLLIE: He said... #id:c8.call.011
* [ごめんなさい。]
  HARU: (That's the one I picked.) #face:sad #id:c8.call.012
  -> ask
* [たいへんでしたね。]
  @mark taihen 1
- OLLIE: 「[taihen]でしたね。」 #id:c8.call.013 #en:^You^'ve had a hard time.
@pose haru smile
HARU: (The pink one. "You". That's me.) #face:soft #id:c8.call.014
MARSH: Is she all right? I can't tell what anybody's saying. #id:c8.call.015
@music haru
HARU: I'm all right. I'm here. I've got all of it now. I've got the whole sentence. #id:c8.call.016
@show judge normal
@pose judge proverb
JUDGE: "To err and not to mend it: that is the error." We have taken nine years to mend it, Mr. Marsh. I apologise on behalf of two courts. #id:c8.call.017 #via
@pose judge normal
JUDGE: The court will give its verdict. #id:c8.call.018 #via
@music none
@verdict notguilty
-> c8_epilogue

=== c8_epilogue ===
~ in_trial = false
~ checkpoint = -> c8_epilogue
@bg lobby_pm
@music muzai
@show amagi bow
Prosecutor Amagi bows to Haru. All the way down, and he stays there. #id:c8.epi.701
AMAGI: 「おのさん。……[gomennasai]。」 #id:c8.epi.001 #en:Ms. Ono. ...I'm sorry.
@pose haru normal
HARU: (My word. The right way round, at last.) #face:soft #id:c8.epi.002
HARU: You sent us every one of them. Leo, Nadia, Joy. All of them. #id:c8.epi.003
@pose amagi english
AMAGI: I sent you the files I could not sleep on. You were supposed to lose at least two. #id:c8.epi.004
HARU: And number one? Did you know the little girl was me? #id:c8.epi.005
AMAGI: Not until I saw your name on Mr. Grant's first form. I spilled my tea on number one. #id:c8.epi.006
OLLIE: What will they do to you? #id:c8.epi.801
AMAGI: What I should have asked them to do nine years ago. I have written the letter. In both languages, so that nobody has to guess. #id:c8.epi.802
@show kirishima normal
KIRISHIMA: The form, Ms. Ono. Question three. I have filled it in for you. "Yes. Once. Accurately." #id:c8.epi.007
@hide
@show haru smile
HARU: Okada rang Grandma. She's eighty-four. She said to tell the judge... #id:c8.epi.008
HARU: 「せやから、こけた いうたやろ。」 #id:c8.epi.009 #en:I told you I fell.
HARU: Mr. Marsh is coming in the spring. He wants takoyaki, and he wants a rematch. #id:c8.epi.010
OLLIE: What about the register? Being glass? #id:c8.epi.011
HARU: I'll do it. But I'm keeping the pink ink. If I add a word, everyone gets to see it's mine. #id:c8.epi.012
OLLIE: And in here? #id:c8.epi.013
@pose haru delight
HARU: 「[tsuuyaku]は オリーさん！」 #id:c8.epi.014 #en:Our interpreter is Ollie! #read
@pose haru smile
OLLIE: I interpreted one sentence. #id:c8.epi.015
@pose haru grade S
HARU: It was the right one. S. #id:c8.epi.016
@pose haru smile
OLLIE: ...S? #id:c8.epi.017
HARU: Don't make it weird. You're below the snow. #id:c8.epi.018
HARU: The committee's still waiting, you know. Another year? #id:c8.epi.803
OLLIE: It's my turn. It says so over the sink. #id:c8.epi.804
OLLIE: Nine months in Tokyo. I can say hello, thank you and sorry. #id:c8.epi.020
HARU: Which sorry? #id:c8.epi.021
OLLIE: Both. #id:c8.epi.022
@end c8
-> END
