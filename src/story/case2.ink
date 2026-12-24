// Case 2: The Humble Verb — prologue and investigation.
// Teaches: ほんもの いらっしゃいました まいりました きました ふじむら へや おきゃくさま ちゃわん
// はんこ むすこ. In translation there is one "came"; Japanese has three, and they say whose side the
// person who came is on. Haru can't carry that across without adding words, so
// the player has to read the verb.
// The truth: Kōta Fujimura, the landlady's son, sold the inn's 200-year-old tea bowl to a
// Tokyo dealer in March for ¥28,600,000 to save his ramen shop, and put a copy in the box.
// His mother booked an appraisal to update the 1998 insurance (¥5,000,000). The night before,
// Kōta came up from Tokyo, laid the appraiser's futon at 10 while she was in the bath (his
// square seal on the slip: habit), and at 11 took the copy from the Kiri room and threw it in
// the river, so the appraiser would be blamed and nobody would learn the real bowl was gone.
// His mother saw him go in. She never lies outright; she lets people assume, until she has
// to describe it in court and can't raise her own son up like a guest.
// The dealer paid ¥28,600,000: an odd figure only the dealer and the seller could know.

=== c2_start ===
~ case_n = 2
~ in_trial = false
~ checkpoint = -> c2_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg kiri_room_night
@card 1 July, 11:00 p.m. / Kasumi-an, Hakone
A tatami room, lit only from the corridor. In the alcove, a plain wooden box. #id:c2.open.001
The paper door slides open. Someone steps inside, quietly, as if they belong here. #id:c2.open.002
The lid lifts. A long moment. Then the door slides shut, and the corridor boards sing under someone's feet. #id:c2.open.003
@day 7/1 7/2
@bg firm_day
@card 2 July, 10:30 a.m. / Okada & Partners, Tokyo
@sfx phone
OKADA: Ollie. A ryokan in Hakone lost a two-hundred-year-old tea bowl last night, and the police have arrested the appraiser. Born in Beirut, lives in Kyoto, asking for the foreign lawyer. #id:c2.call.001
OLLIE: Last night? How do you know already? #id:c2.call.002
OKADA: Somebody who reads the files before I do. Pack something smart. It's that kind of inn. #id:c2.call.003
@sfx phone_off
@bg visiting
@music investigation
@card 2 July, 2:00 p.m. / Odawara Police Station
@evidence badge quiet
@profile haru quiet
HARU: The Romancecar, a mountain, a station lunch with a tiny octopus in it. Best commute of my life. #id:c2.open.004
HARU: 「サーモンマヨの [onigiri]は [arimasen]でした。」 #id:c2.open.090 #en:They didn't have salmon-mayo onigiri.
OLLIE: Haru. Client. #id:c2.open.005
@show nadia normal
@profile nadia quiet
NADIA: The lawyer who reads convenience-store safes. Nadia Haddad. Sit down. #id:c2.open.006
OLLIE: News travels. #id:c2.open.007
NADIA: Kyoto is a village with temples. I restore ceramics. Bowls, mostly. The Fujimura family hired me to appraise theirs: two hundred years old, last insured in 1998. #id:c2.open.008
NADIA: Last night at nine the landlady showed it to me in the Kiri room. I held it, I took notes, and I went to the outdoor bath. #id:c2.open.009
NADIA: This morning the box was open and empty, with my fingerprints on the lid. Of course they were. I'd opened it. #id:c2.open.010
OLLIE: And the police think you went back for it. #id:c2.open.011
NADIA: The landlady says someone went into that room at eleven. The police have decided it was me. #id:c2.open.012
OLLIE: Where were you at eleven? #id:c2.open.013
NADIA: In the outdoor bath, from ten until half past eleven. Alone. Looking at the moon. It is the worst alibi in Japan. #id:c2.open.014
HARU: It's a lovely alibi. It just isn't a provable one. #id:c2.open.015
NADIA: One more thing. I didn't show the police this. An appraiser doesn't say a word like the one I wrote until she's sure. #id:c2.open.016
@evidence notebook
OLLIE: "Crackle too even. Foot smeared with clay? No gold repair on the rim? The old photo shows one. Copy?" #id:c2.open.017
NADIA: There's a photograph in the inn's lobby, from 1958. The bowl had been broken once and mended with gold. A line like a river, down from the rim. #id:c2.open.018
NADIA: The bowl I held last night had no river. #id:c2.open.019
@teach honmono
NADIA: 「[honmono]じゃ ない かも しれません。」 #id:c2.open.020 #en:It may not be the real thing.
NADIA: ほんもの. The real thing. My whole job is that one word. #id:c2.open.021
OLLIE: So the bowl was a fake before anybody stole it? #id:c2.open.022
NADIA: Or I was wrong, in a dim room, at nine at night. Find me that photograph, Mr. Grant. #id:c2.open.023
@hide
-> c2_inn

// ------------------------------------------------------------------ arrival
=== c2_inn ===
@bg ryokan
@music omotenashi
@card 2 July, 4:00 p.m. / Kasumi-an
@show okami normal
@profile okami quiet
OKAMI: 「いらっしゃいませ。」 #id:c2.inn.001 #en:Welcome.
@teach irasshaimashita
HARU: いらっしゃいませ: "please come in". Same verb as いらっしゃいました, "came". You use it to raise up the person who came: a guest, a customer, someone above you. #id:c2.inn.002
OKAMI: 「[kasa]を おあずかり いたします。」 #id:c2.inn.110 #en:Allow me to take your umbrella.
OLLIE: (It hasn't rained all day.) #id:c2.inn.801
HARU: (You're from Manchester. You'd bring one to the desert.) #id:c2.inn.802
HARU: Watch. I'll introduce you properly. #id:c2.inn.003
@teach mairimashita
HARU: 「べんごしの オリーが [mairimashita]。」 #id:c2.inn.004 #en:The lawyer, Ollie, has come.
OLLIE: Haru. Did you just bow downwards? On my behalf? #id:c2.inn.005
@show hoshi delighted
@profile hoshi quiet
HOSHI: 「すばらしい！」 #id:c2.inn.006 #en:Splendid!
HOSHI: Splendid! Perfect humble form! Speaking to an outsider, you lower yourself, and your own people with you. Even your boss. #id:c2.inn.007 #via
HOSHI: Hoshi. Retired teacher. Forty summers in the Matsu room. Forgive me: I can't hear keigo done well without clapping. #id:c2.inn.008 #via
OLLIE: So to the landlady, I'm... on Haru's side? #id:c2.inn.009
HARU: Don't get soppy. #id:c2.inn.010
@show okami normal
@teach fujimura
OKAMI: 「おかみの [fujimura]で ございます。」 #id:c2.inn.014 #en:I am the landlady. My name is Fujimura.
HARU: ふじむら. Fujimura. Her family has run Kasumi-an for three generations. #id:c2.inn.015
-> hub

= hub
@bg ryokan
~ objective = "Look around Kasumi-an."
+ [Look: The old photograph] -> photo
+ [Look: The front desk] -> desk
+ [Talk: Mr. Hoshi] -> hoshi
+ [Talk: Mrs. Fujimura] -> okami
+ {not c2_kota_met} [Talk: The man at the door] -> kota
+ {c2_kota_met} [Talk: Kōta] -> kota
+ {(evidence ? "photo") && not (evidence ? "listing")} [Talk: Haru] -> haru
+ [Move: The Kiri room] -> c2_kiri
+ {c2_ready()} [Move: Call it a day] -> c2_night

= hoshi
@show hoshi delighted
{
- hoshi > 1:
  HOSHI: Read the verb, Grant-sensei! The verb never lies. The speaker sometimes does. #id:c2.inn.100 #via
  -> hub
}
OLLIE: Mr. Hoshi. Are there other ways to say "came"? #id:c2.inn.101
@teach kimashita
HOSHI: If you don't care whom you offend: plain きました. "Came." For friends. And for the young master of this house, who says it to everybody. #id:c2.inn.011 #via
OLLIE: And the humble one, まいりました. Is that only for people? #id:c2.inn.102
HOSHI: The station uses it too: 「でんしゃが まいります」, the train humbly arrives. Trains, the weather, oneself, one's own people. But never a guest. Never! #id:c2.inn.016 #via
HARU: Up for guests, down for your own. In court they all come out of me as "came". Adding "humbly" would be adding. #id:c2.inn.012
HARU: So when it matters, read the verb. #id:c2.inn.013
-> hub

= photo
{
- evidence ? "photo":
  @hide
  The 1958 photograph. A gold line runs down from the rim like a river on a map. #id:c2.inn.020
  -> hub
}
@hide
A framed black-and-white photograph by the stairs: an old woman in a kimono, holding a tea bowl as if it were a sleeping bird. #id:c2.inn.021
@evidence photo
OLLIE: 1958. And there's Nadia's river. A thin bright line, down from the rim. #id:c2.inn.022
HARU: It's gold. When a bowl breaks, you mend it with lacquer and gold, and it's worth more after. #id:c2.inn.023
OLLIE: So the real bowl has a gold line, and the bowl Nadia held last night didn't. #id:c2.inn.024
HARU: Then the real one went somewhere. #id:c2.inn.025
-> hub

= desk
@look 90 55
{
- evidence ? "service_slip":
  The front desk. A bell, a ledger, a pot of brushes. The slip book is back on its hook. #id:c2.inn.030
  -> hub
}
The front desk. A bell, a ledger, and a little book of room-service slips on a hook. #id:c2.inn.031
@teach hanko
HARU: Look: every slip is stamped. That's a [hanko]. A name seal. Everyone has their own, and you stamp whatever you did. #id:c2.inn.032
HARU: たなか, やまだ: the maids. Tea, towels, futons. And then this one. #id:c2.inn.033
@evidence service_slip
HARU: The Momiji room, ten p.m. last night: tea and futon. That's Nadia's room. But it isn't a maid's seal. It says [fujimura]. In a square. #id:c2.inn.034
OLLIE: The landlady's? #id:c2.inn.035
HARU: Hers is round. It's on the welcome card in every room. This one's square. #id:c2.inn.036
OLLIE: A seal with the family name and no first name. #id:c2.inn.037
HARU: Like a sentence with no subject. #id:c2.inn.038
-> hub

= okami
@show okami normal
* [Talk: "Tell me about the bowl."]
  OKAMI: It came to my family two hundred years ago. My grandmother is holding it in the photograph by the stairs. #id:c2.inn.040 #via
  OKAMI: The insurance was last set in 1998. It was time to have it seen again. My son thought it a waste of money. #id:c2.inn.041 #via
  @evidence insurance
  OLLIE: Five million yen, in 1998. #id:c2.inn.042
  -> okami
* [Talk: "Who was here last night?"]
  OKAMI: Two guests: the appraiser, and Hoshi-sensei. Two maids, who went home at half past nine. And I, at the front desk. #id:c2.inn.043 #via
  OKAMI: 「[musuko]は とうきょうから [mairimashita]。」 #id:c2.inn.044 #en:My son has come up from Tokyo.
  @teach musuko
  HARU: むすこ: "my son". Only your own. #id:c2.inn.045
  ~ c2_family = true
  -> okami
* [Talk: "What did you see at eleven?"]
  OKAMI: I heard the floor of the upstairs corridor sing. It's an old floor; it tells you when someone walks on it. #id:c2.inn.046 #via
  OKAMI: Someone went into the Kiri room. I will say it in court. That is all I will say. #id:c2.inn.047 #via
  HARU: (She chose those words very carefully. In both languages.) #id:c2.inn.048
  -> okami
+ [@present]
  {
  - presented == "service_slip":
    OKAMI: A square seal. One of the family's old ones, perhaps. We have many. #id:c2.inn.049 #via
    HARU: (That's not an answer. That's a bow.) #id:c2.inn.050
  - presented == "notebook":
    OKAMI: I do not read English, Grant-sensei. #id:c2.inn.051 #via
    HARU: (She does. She's just decided not to.) #id:c2.inn.052
  - else:
    OKAMI: I'm sorry. I can't help you with that. #id:c2.inn.053 #via
  }
  -> okami
+ [Talk: That's all for now.]
  -> hub

= kota
@show kota normal
{
- not c2_kota_met:
  ~ c2_kota_met = true
  @done Talk: Kōta
  @profile kota
  KOTA: You're the lawyer for the appraiser? Kōta. The son. Ramen, Shimokitazawa. Come by, first bowl's free. #id:c2.inn.060
  KOTA: I lived in London for a year. Worst ramen of my life. Best pubs. #id:c2.inn.061
  KOTA: Mother rang me at seven this morning, and I was on the next train down. Got here at ten. #id:c2.inn.062
}
* [Talk: "How's the ramen business?"]
  KOTA: Booming! Well. It nearly closed in the spring. #id:c2.inn.063
  -> kota
* [Talk: "What do you think happened?"]
  KOTA: A foreign appraiser, alone with a priceless bowl? I'm not saying anything. I'm just saying. #id:c2.inn.065
  OLLIE: I'm a foreigner too. #id:c2.inn.066
  KOTA: And you've got lovely manners. Haru-san introduced you beautifully. #id:c2.inn.067
  -> kota
+ [@present]
  {
  - presented == "service_slip":
    KOTA: A square ふじむら? Mother's got a drawer full of old seals. She probably grabbed the wrong one. #id:c2.inn.068
  - presented == "listing":
    HARU: (Put that away. If somebody in this house sold it, let's not tell them we know.) #id:c2.inn.071
  - presented == "photo":
    KOTA: Great-grandmother. She'd have hated all this fuss. #id:c2.inn.069
  - else:
    KOTA: No idea, sorry. I only got here this morning. #id:c2.inn.070
  }
  -> kota
+ [Talk: That's all for now.]
  -> hub

= haru
@hide
HARU: Sit. This inn makes a matcha parfait, and I need to rank it, and I need to think. #id:c2.inn.080
HARU: If the bowl in that box was a copy, the real one went somewhere. Good pieces end up with dealers. Dealers put everything online. #id:c2.inn.081
HARU: "Tea bowl, gold repair, Hakone." Spoon. Search. Spoon. #id:c2.inn.082
@sfx got
HARU: ...Ollie. #id:c2.inn.083
OLLIE: "Edo-period tea bowl, gold repair running down from the rim. Provenance: a Hakone inn." Sold in March. #id:c2.inn.084
OLLIE: The gold line's in the same place as in the photograph. No price, though. #id:c2.inn.085
HARU: Hang on. I'm going to be extremely polite at someone. #id:c2.inn.088
@sfx phone
HARU: 「おせわに なって おります。」 #id:c2.inn.089 #en:Thank you for your continued support.
HARU: (That's how you open a polite phone call. It means nothing. It's lovely.) #id:c2.inn.090
@sfx phone_off
HARU: He won't say who sold it to him. Client privacy. But it's for a criminal trial, so he told me what he paid. Twenty-eight million, six hundred thousand yen. #id:c2.inn.091
@evidence listing
OLLIE: And the inn insured it for five. #id:c2.inn.092
HARU: Parfait: A. What this means: I don't know yet, and I don't like it. #id:c2.inn.087
-> hub

// ------------------------------------------------------------------ the Kiri room
=== c2_kiri ===
@bg kiri_room
@show okami normal
~ objective = "Search the Kiri room."
{
- evidence ? "bowl_box":
  The Kiri room. The empty box still sits in the alcove. #id:c2.kiri.001
  -> c2_inn.hub
}
The Kiri room: eight tatami mats, an alcove with a hanging scroll, and in it, a plain wooden box with its lid set beside it. #id:c2.kiri.002
@teach heya
OKAMI: 「この [heya]です。」 #id:c2.kiri.003 #en:This is the room.
HARU: へや: room. Easy one. You'll hear it a lot tomorrow. #id:c2.kiri.004
@teach chawan
OLLIE: Something's brushed on the lid. #id:c2.kiri.005
HARU: [chawan]. Tea bowl. Same word as the bowl you eat rice from, which is very Japanese of it. #id:c2.kiri.006
@evidence bowl_box
@teach okyakusama
OKAMI: 「9じに [okyakusama]が この [heya]に [irasshaimashita]。」 #id:c2.kiri.007 #en:At nine the guest came to this room.
HARU: おきゃくさま: the guest, with two polite bits stuck on. And いらっしゃいました for the guest. All very correct. #id:c2.kiri.008
OLLIE: Nadia held it here, wrote her notes, and left at about ten past nine. #id:c2.kiri.009
OLLIE: Then at eleven, the landlady says, someone came back in. The door's paper. And that corridor has squeaked under every step we've taken. #id:c2.kiri.010
-> c2_inn.hub

=== function c2_ready() ===
~ return c2_inn.hoshi > 0 && (evidence ? "notebook") && (evidence ? "photo") && (evidence ? "service_slip") && (evidence ? "insurance") && (evidence ? "listing") && (evidence ? "bowl_box") && c2_family

// ------------------------------------------------------------------ evening
=== c2_night ===
@bg fuji_room
@hide
@music night
@card 2 July, 10:30 p.m. / Kasumi-an, the Fuji room
~ objective = ""
HARU: The firm booked us a room here. Separate futons, before you ask. Hoshi-sensei made sure. #id:c2.night.001
HARU: Before the futons: four of my old notes, from the convenience store. Get one wrong and I won't tell Hoshi-sensei. Probably. #id:c2.night.090
@review 4 okane
HARU: Pop quiz. Tomorrow the landlady talks about a guest coming into a room. Which verb does she use? #id:c2.night.002
-> quiz
= quiz
* [きました]
  @mark kimashita 0
  HARU: Too plain. She'd sooner die. Try again. #id:c2.night.003
  -> quiz
* [いらっしゃいました]
  @mark irasshaimashita 1
  HARU: Yes. For a guest, she raises them up. #id:c2.night.004
* [まいりました]
  @mark mairimashita 0
  HARU: Never for a guest. That's for her own side. Try again. #id:c2.night.005
  -> quiz
- HARU: And when I introduced you at the front door? #id:c2.night.006
-> quiz2
= quiz2
* [いらっしゃいました]
  @mark irasshaimashita 0
  HARU: Raise my own lawyer up, in front of an innkeeper? Hoshi-sensei would faint. Try again. #id:c2.night.007
  -> quiz2
* [まいりました]
  @mark mairimashita 1
  HARU: Yes. My own side goes down with me. #id:c2.night.008
- OLLIE: So the verb tells you whose side someone's on. #id:c2.night.009
HARU: Even when the speaker doesn't want it to. Goodnight, Orī-san. #id:c2.night.010
OLLIE: Haru. Why pink? #id:c2.night.701
HARU: The ink? A lady gave me this pen when I was eleven, and she'd filled it with pink. "When you have to add a word, write it in this. Then everyone can see it's yours." #id:c2.night.702
HARU: She was crying. I thought it was about the pen. #id:c2.night.703
-> c2_trial
