// Case 3: One Long Thing — prologue and investigation.
// Teaches counting words: まい (flat things), ほん (long things: いっぽん, にほん), ひき (small
// animals), plus ふうとう ほうちょう もって うら まぐろ くろ くろだ. Counting
// words don't come through Haru, so her translation loses the shape of what a witness saw ("two things").
// The truth: Hamada Genzō, master of a ten-seat sushi bar near Toyosu Market, owed the tuna
// middleman Kuroda ¥3,000,000 and was switching to a new supplier, Marusan. At 11:00 he sent
// his apprentice Joy over the bridge with two envelopes (2まい) of payment; Marusan counted
// it twice and stamped her receipt at 11:35, and she walked back the long way. At midnight Kuroda came down the back alley with
// a whole tuna on his shoulder (いっぽん) to shame him into paying, and carried it into the
// walk-in fridge (the master can't lift since his back went in March). The master weighed it:
// ten kilos under the auction tag, proof that Kuroda had cheated him for years. Kuroda tore
// the tag off, struck him with his hand-hook (branded クロ), which skidded under the counter
// in the dark, took the master's two best knives (にほん) in his towel as "payment" when the
// master groaned, and ran at 12:20. A corner of the tag stayed in his fist and caught in the
// ties of the knife roll. Counting words never come through Haru: like the verbs
// for "came" in Case 2, the player reads them.

=== c3_start ===
~ case_n = 3
~ in_trial = false
~ checkpoint = -> c3_start
~ evidence = ""
~ profiles = ""
~ objective = ""
@hide
@music none
@bg sushi_kitchen
@card 20 July, 11:58 p.m. / Sushi Hamada, Kachidoki
Rain on a tin roof. A back door opens. Something heavy is set down, with a grunt. #id:c3.open.001
Two voices: one rough, one old. The old one says something short. The rough one stops talking. #id:c3.open.002
A thud. Then, for a long time, only the hum of a refrigerator. #id:c3.open.003
@day 7/20 7/21
@bg flat_morning
@card 21 July, 6:30 a.m. / Ollie's flat, Tokyo
@sfx phone
OKADA: A sushi bar by the fish market. The master's in hospital and his apprentice is in a cell. She keeps asking the police if he's eaten. #id:c3.call.001
@sfx phone_off
@bg visiting
@music investigation
@card 21 July, 10:00 a.m. / Tsukishima Police Station
@evidence badge quiet
@profile haru quiet
HARU: I brought you a fish-shaped pastry. It's full of custard. Don't ask me why the fish is custard. #id:c3.open.004
HARU: 「[honmono]の さかなじゃ [arimasen]。」 #id:c3.open.090 #en:It's not a real fish.
OLLIE: Haru. Client. #id:c3.open.005
@show joy worried
@profile joy quiet
@profile hamada quiet
JOY: You're the lawyer who reads verbs. Joy Ramos, from Cebu. I speak English, Tagalog, Cebuano and kitchen Japanese. #id:c3.open.006
JOY: Three years I've been apprentice at Sushi Hamada. I wash rice, I scale fish, I carry everything. I am not allowed to make one piece for a customer. #id:c3.open.007
OLLIE: Tell me about last night. #id:c3.open.008
JOY: At ten to eleven I asked him again when I could serve a customer. #id:c3.open.009
JOY: 「まだ はやい。」 #id:c3.open.701 #en:^You^ aren't ready yet.
JOY: That's all he ever says. And I shouted at him. Three customers heard every word. #id:c3.open.702
JOY: Then at eleven he gave me two envelopes and said, take these to Marusan at the market. The first payment, for next week's fish. #id:c3.open.010
JOY: They counted it twice. Old money, old man, new supplier. It was 11:35 when they stamped my receipt. #id:c3.open.021
HARU: Stamped with Marusan's [hanko]. In red ink. Better than a witness. #id:c3.open.091
@teach fuutou
HARU: [fuutou]: envelope. In Japan you never hand anyone money without one. #id:c3.open.011
JOY: Marusan is his new supplier. He's leaving Kuroda-san, who sold him tuna for twenty years. #id:c3.open.012
JOY: The office gave me a receipt. The police gave me my wallet back. Here. #id:c3.open.013
@evidence receipt
JOY: When I left at ten past eleven, the kitchen was clean and the fridge was half empty. No tuna. We weren't buying tuna until next week. #id:c3.open.014
JOY: And since March he can't lift anything heavy. His back. So I carry everything. That's what an apprenticeship is: carrying. #id:c3.open.015
JOY: I walked back the long way, along the canal. I was so angry I didn't notice the rain. #id:c3.open.801
JOY: At twenty to one I came in by the front, and he was on the floor behind the counter. I called the ambulance. #id:c3.open.016
OLLIE: (Stamped at 11:35. Back at 12:40. An hour nobody saw.) #id:c3.open.802
OLLIE: The police say two of his knives are missing. #id:c3.open.017
@teach houchou
JOY: 「[houchou]は [oyakata]の いのちです。」 #id:c3.open.018 #en:His knives are the master's life.
HARU: ほうちょう: kitchen knife. おやかた is what an apprentice calls the master. いのち: life. #id:c3.open.019
JOY: A yanagiba for slicing, a deba for bones. 2ちょう, we say in the kitchen; everyone else says 2ほん. They were his own teacher's. I would sooner take his heart. #id:c3.open.020
@hide
-> c3_shop

// ------------------------------------------------------------------ the shop
=== c3_shop ===
@bg sushi
@music investigation
@card 21 July, 1:00 p.m. / Sushi Hamada
@show ban normal
BAN: The verb lawyer. And Haru. Don't touch the counter, it's cypress, and the old man will haunt me. #id:c3.shop.001 #via
OLLIE: Detective. What are you eating? #id:c3.shop.002
BAN: Convenience-store sushi. At a sushi bar. Don't look at me like that, the chef's in hospital. #id:c3.shop.003 #via
-> hub

= hub
@bg sushi
~ objective = "Search Sushi Hamada and the neighbourhood."
+ [Look: The counter] -> counter
+ [Look: The fish tank] -> tank
+ [Look: Where the master fell] -> fell
+ [Look: The kitchen] -> kitchen
+ [Talk: Detective Ban] -> ban
+ [Move: The flower stall] -> c3_florist
+ [Move: Toyosu Market] -> c3_market
+ {c3_ready()} [Move: Call it a day] -> c3_night

= counter
@look 18 46
{
- evidence ? "knife_roll":
  The counter: ten seats, one plank of cypress, and the knife roll with its two empty pockets. #id:c3.shop.010
  -> hub
}
A single plank of pale cypress, scrubbed white. At one end, a canvas knife roll lies open. #id:c3.shop.011
@evidence knife_roll
HARU: Three pockets. The two big ones are empty: the yanagiba and the deba, Joy said. The little one's still here. #id:c3.shop.012
OLLIE: Whoever took them knew which ones mattered. #id:c3.shop.013
HARU: And something's caught in the ties. A scrap of yellow plastic. #id:c3.shop.014
BAN: Packaging. This place is full of it. #id:c3.shop.015 #via
HARU: Bag it anyway. #id:c3.shop.016
-> hub

= tank
@look 96 46
{
- tank > 1:
  The flounders look up at you with both eyes. They saw everything, and they will never testify. #id:c3.shop.020
  -> hub
}
A glass tank by the door. Three fat flounders lie on the sand, both eyes on one side of their heads, looking up. #id:c3.shop.021
@teach hiki
HARU: 「さかなが 3[hiki:びき]。」 #id:c3.shop.022 #en:Three fish.
HARU: ひき: the counting word for small animals. Fish, cats, beetles. 1 ぴき, 2 ひき, 3 びき: the sound shifts. Japanese numbers like to clear their throats. #id:c3.shop.023
OLLIE: There's a counting word for everything? #id:c3.shop.024
HARU: Long things, flat things, small animals, big animals, machines, buildings, chopsticks, pairs of chopsticks. Don't panic. Three will do for now. #id:c3.shop.025
-> hub

= fell
@look 28 38
{
- evidence ? "hook":
  Behind the counter, the dark patch and the police tape. Nothing has moved. #id:c3.shop.030
  -> hub
}
Behind the counter, a dark patch on the floorboards, and police tape. #id:c3.shop.031
BAN: He went down here. Back of the head. Something heavy with a hook on it. #id:c3.shop.032 #via
@evidence hook
BAN: That was under the counter, right at the back. A hand-hook. Prints too smudged to read. The shop's own, we figure. #id:c3.shop.033 #via
HARU: A sushi master with a tuna hook? You use those at the market, to drag whole fish across the floor. Not in a ten-seat bar. #id:c3.shop.034
OLLIE: Something's burnt into the handle. #id:c3.shop.035
@teach kuro
BAN: 「[kuro:クロ]。」 #id:c3.shop.036 #en:Black.
HARU: くろ: black. Written in katakana, like a brand. A black hook. #id:c3.shop.037
BAN: A steel stamp. くろがね: "black iron". Half the hooks in Toyosu say something like it. #id:c3.shop.038 #via
-> hub

= kitchen
{
- evidence ? "tuna":
  @bg sushi_kitchen_day
  @hide
  The kitchen: steel, steam, and the hum of the fridge. #id:c3.shop.040
  -> hub
}
@bg sushi_kitchen_day
@hide
The kitchen: steel benches, a rice cooker the size of a drum, and a walk-in fridge humming to itself. #id:c3.shop.041
OLLIE: Joy said the fridge was half empty when she left. No tuna. #id:c3.shop.042
@sfx door
@evidence tuna
HARU: Ollie. That's a tuna. A whole one. #id:c3.shop.043
BAN: Forty kilos. It's a sushi bar. There's always a tuna. #id:c3.shop.044 #via
HARU: And the yellow tag on its tail's been torn off. Auction tags say who bought a fish, and what it weighed. #id:c3.shop.045
OLLIE: Somebody didn't want us to know. #id:c3.shop.046
OLLIE: So who carried forty kilos of tuna into his fridge? Joy says he hasn't lifted anything heavy since March. #id:c3.shop.049
-> hub

= ban
@show ban normal
* [Talk: "What happened to the master?"]
  BAN: Hit from behind, around midnight, the doctors say. Skull's cracked. He's stable. Not awake. #id:c3.shop.050 #via
  BAN: The girl called it in at 12:42. Said she'd just got back. #id:c3.shop.051 #via
  -> ban
* [Talk: "Why Joy?"]
  BAN: She fought with him at ten to eleven; three customers heard. At ten past, the flower lady saw her go out carrying something. Two knives are missing. #id:c3.shop.052 #via
  BAN: It's not personal. It's arithmetic. #id:c3.shop.053 #via
  -> ban
+ [Talk: That's all for now.]
  -> hub

// ------------------------------------------------------------------ the flower stall
=== c3_florist ===
@bg florist_day
@show kinoshita normal
{
- c3_flowers:
  KINOSHITA: 「ジョイちゃんを たのみますよ。」 #id:c3.fl.020 #en:Look after Joy, won't you.
  @hide
  -> c3_shop.hub
}
@profile kinoshita
KINOSHITA: 「いらっしゃいませ。」 #id:c3.fl.001 #en:Welcome.
OLLIE: (The inn's verb. To her, I'm an [okyakusama].) #id:c3.fl.090
HARU: The flower lady. She works at night, on arrangements for the hotels. From her corner she can see the lit front of the shop, and the mouth of the dark back alley. #id:c3.fl.002
HARU: Buy something; she'll talk more. And you'll learn something. Ask for two roses. #id:c3.fl.003
@teach hon
OLLIE: 「バラを 2[hon]。」 #id:c3.fl.004 #en:Two roses, please.
HARU: Good. ほん counts long things: roses, pencils, bottles, umbrellas, knives. 1 ぽん, 2 ほん, 3 ぼん. #id:c3.fl.005
@teach mai
KINOSHITA: 「かみは 2[mai]で いいですか。」 #id:c3.fl.006 #en:Will two sheets of paper do?
HARU: And まい counts flat things: paper, plates, tickets, shirts, slices of fish. #id:c3.fl.007
OLLIE: Long things, flat things. Got it. #id:c3.fl.008
KINOSHITA: Joy-chan's lawyer? She buys one stem from me every payday. For her room. #id:c3.fl.009 #via
@teach motte
KINOSHITA: 「11じ 10ぷんに、ジョイちゃんが なにかを [motte] でて いきました。」 #id:c3.fl.010 #en:At ten past eleven, Joy went out carrying something.
HARU: もって: holding, carrying. もって いました: was carrying. #id:c3.fl.011
OLLIE: Carrying what? #id:c3.fl.012
KINOSHITA: I told the police. I'll tell the judge the same words. I won't tell it two different ways. #id:c3.fl.013 #via
@teach ura
KINOSHITA: 「12じに、だれかが [ura]の みちに きました。」 #id:c3.fl.014 #en:At twelve, someone came into the back alley.
HARU: うら: the back. うらの みち: the back alley. The shop's kitchen door is down there. #id:c3.fl.015
OLLIE: Who was it? #id:c3.fl.016
KINOSHITA: It's dark at the back. I saw a shape, with something heavy on its shoulder. That's all. #id:c3.fl.017 #via
~ c3_flowers = true
@done The flower stall
@hide
-> c3_shop.hub

// ------------------------------------------------------------------ the market
=== c3_market ===
@bg market
@hide
{
- c3_kuroda_met:
  The middlemen's aisle, hosed down for the day. Kuroda's stall is shuttered. #id:c3.mk.001
  -> c3_shop.hub
}
@card 21 July, 3:00 p.m. / Toyosu Market
The middlemen's aisle after the day's trading: wet concrete, polystyrene boxes, and a man in rubber boots hosing everything at once. #id:c3.mk.002
@show kuroda laugh
@profile kuroda
KURODA: A lawyer! For Hamada's girl? Come in, mind the hose! #id:c3.mk.003 #via
@teach kuroda
KURODA: 「[kuroda]だ。くろだ すいさん。」 #id:c3.mk.004 #en:Kuroda. Kuroda Fisheries.
HARU: くろだ: Kuroda. Names are words too. #id:c3.mk.005
@teach maguro
KURODA: Tuna's my life. At New Year one fish went for two hundred million yen. #id:c3.mk.006 #via
KURODA: 「[maguro] [hon:いっぽん]、2おくえん！」 #id:c3.mk.007 #en:One tuna, two hundred million yen!
HARU: まぐろ: tuna. And listen: いっぽん, "one long thing". Most fish are ひき, but a whole tuna is counted like a log: いっぽん. Every New Year headline says it. #id:c3.mk.008
OLLIE: Mr. Hamada was a customer of yours? #id:c3.mk.009
KURODA: Twenty years! And he owes me three million yen. Now he's buying from Marusan. Marusan! #id:c3.mk.010 #via
OLLIE: Where were you last night? #id:c3.mk.011
KURODA: Asleep. Up at two for the auction, like every night of my life. Ask my wife. She snores, so she won't know. #id:c3.mk.012 #via
One hand-hook is pushed through his red sash. #id:c3.mk.013
~ c3_kuroda_met = true
@done Toyosu Market
@hide
-> c3_shop.hub

=== function c3_ready() ===
~ return (evidence ? "receipt") && (evidence ? "knife_roll") && (evidence ? "tuna") && (evidence ? "hook") && c3_kuroda_met && c3_flowers && (c3_shop.tank > 0) && (c3_shop.ban > 0)

// ------------------------------------------------------------------ evening
=== c3_night ===
@bg ramen_stall
@hide
@music night
@card 21 July, 9:30 p.m. / A ramen stall by the canal
~ objective = ""
HARU: The noodles are lava for another minute. Old notes. Answer between slurps. #id:c3.night.090
@review 4 okyakusama
HARU: Ramen ranking later. Pop quiz first. Joy went out with two envelopes. How does Mrs. Kinoshita count them? #id:c3.night.001
-> quiz
= quiz
* [2ほん]
  @mark hon 0
  HARU: Envelopes aren't long. Unless they're very sad envelopes. Try again. #id:c3.night.002
  -> quiz
* [2まい]
  @mark mai 1
  HARU: Yes. Flat things are まい. #id:c3.night.003
* [2ひき]
  @mark hiki 0
  HARU: Envelopes aren't animals. Try again. #id:c3.night.004
  -> quiz
- HARU: And the flounders in the tank? #id:c3.night.005
-> quiz2
= quiz2
* [3ぼん]
  @mark hon 0
  HARU: They're not long enough. Try again. #id:c3.night.006
  -> quiz2
* [3まい]
  @mark mai 0
  HARU: Not until somebody slices them. Try again. #id:c3.night.007
  -> quiz2
* [3びき]
  @mark hiki 1
  HARU: Yes. Swimming things are ひき. #id:c3.night.008
- HARU: Ramen: B-plus. Two slices of pork: 2まい. I counted. #id:c3.night.020
OLLIE: Envelopes are まい, fish are ひき, roses are ほん. And a tuna... #id:c3.night.009
HARU: ...is いっぽん, at the market. Goodnight, Orī-san. Count sheep. They're ひき too. #id:c3.night.010
-> c3_trial
