// Case 1: The Night Shift — prologue and investigation.
// Teaches: レジ おかね セーフ レオ おにぎり ありません かさ きんこ かんだ いえ ずっと
// (and あめ, 矛盾 in court).
// The truth: the manager, Tanabe, came in at midnight to do the books. At 2:50 Leo did the
// routine cash drop (register -> safe slot, no code needed) and at 2:56 went into the walk-in
// cooler. Kanda, who knows the safe code, had come in by the staff door out of the rain,
// taken one onigiri from the 2:00 delivery crate in the corridor and waited in the stockroom.
// When Tanabe stepped out the back for a cigarette, Kanda emptied the safe. Tanabe came back
// and sat down (his last ledger entry is 3:00); Kanda, behind the door, struck him from
// behind to get out, and ran into the rain without his umbrella. He told the police the safe
// only holds coins for the register and offered to open it "after the trial".

=== c1_start ===
~ case_n = 1
~ checkpoint = -> c1_start
@hide
@music none
@bg cam_till
@card 14 June, 2:50 a.m. / Kumo Mart, Sumida ward
Rain on the glass. A ceiling camera watches the cash register. #id:c1.open.001
Someone in the blue store uniform stands at the register, back to the lens, lifting out a thick fold of notes. #id:c1.open.002
@sfx thud
Twelve minutes later, a heavy sound from the back office. Then nothing but the rain. #id:c1.open.003
@bg visiting
@music investigation
@card 14 June, 1:00 p.m. / Sumida Police Station, visiting room
OLLIE: Three weeks in Tokyo. I can say hello, thank you, and sorry. #id:c1.open.004
OLLIE: Mostly sorry. #id:c1.open.005
OLLIE: Ollie Grant. Defence lawyer, Manchester. The first foreign barrister in a Tokyo court experiment, which means the first one anybody here gets to watch fail. #id:c1.open.006
@evidence badge quiet
OLLIE: My client's on the other side of that glass, and my interpreter is... #id:c1.open.007
@sfx door
HARU: Sorry, sorry, sorry! The Hanzomon line had a man with a cello. #id:c1.open.008
HARU: Ono Koharu. Haru. Your interpreter from the firm. Osaka born, Leeds raised, nineteen, very good. #id:c1.open.009
HARU: Say "good afternoon" in Japanese for me? #id:c1.open.010
* [Ohayō gozaimasu.]
  OLLIE: Ohayō gozaimasu. #id:c1.open.011
  @pose haru grade C−
  HARU: That's "good morning". Nice vowels, wrong time of day. C-minus. #id:c1.open.012
* [Konnichiwa?]
  OLLIE: Konnichiwa? #id:c1.open.013
  @pose haru grade C−
  HARU: Correct! The vowels went to Manchester and didn't come back, but correct. C-minus. #id:c1.open.014
- HARU: Don't worry. I rank everything. Onigiri, train lines, lawyers. You'll go up. #id:c1.open.015
@profile haru quiet
@pose haru normal
HARU: One more thing. In court I'm like a window: you look through me at the witness. Nothing added. Out here I'm Haru. #id:c1.open.016
HARU: If I ever have to add a word that wasn't in the Japanese, I'll write it in pink, so you can see it's mine. #id:c1.open.017
-> c1_leo

=== c1_leo ===
@show leo worried
@profile leo quiet
LEO: You're the foreign lawyer? Thank God. Everyone here talks to me slowly and loudly. #id:c1.leo.001
OLLIE: Ollie Grant. This is Haru. Tell me what happened, Leo. From the start. #id:c1.leo.002
LEO: I'm the night clerk at Kumo Mart. Two years. Ten p.m. to six, every night. #id:c1.leo.003
LEO: At 2:50 I do the drop. When the register goes over two hundred thousand yen, I take the cash out and put it in the safe. Through the slot. The slot needs no code. #id:c1.leo.004
LEO: Tanabe-san, the manager, came in at midnight to do the books. Head office inspection. He was at his desk when I did the drop. He nodded at me. #id:c1.leo.030
LEO: I go in the cooler at 2:56 for the three o'clock count. Clock's over the door; I write it down. Out at 3:08, and Tanabe-san was on the office floor. #id:c1.leo.005
@pose leo shout
LEO: I called the police! I helped! Now they say I took the money! #id:c1.leo.006
@evidence police_report
HARU: The police report. Here, this line is what they think happened. #id:c1.leo.007
@teach reji
@teach okane
HARU: [reji]の [okane]. The register's money. Two hundred and eighty thousand yen of it, missing. #id:c1.leo.008
HARU: Every new word gets one of my notes. Tap the word in any line to see it again. They're all kept under File, in Notes. #id:c1.leo.031
OLLIE: Did you tell the police about the drop? #id:c1.leo.009
LEO: Yes! I said it a hundred times. "Safe! Safe!" #id:c1.leo.010
HARU: Hang on. Let me look at how they wrote that down. #id:c1.leo.011
@teach seefu
HARU: 「[seefu]！ [seefu]！」 #id:c1.leo.012 #en:"Safe! Safe!"
HARU: Oh no. They wrote it in katakana. セーフ. That's the baseball word. Like an umpire: the runner is safe, not out. #id:c1.leo.013
OLLIE: So the police think Leo was shouting... #id:c1.leo.014
HARU: "I'm not out! I'm not out!" Which, to be fair, is also what you meant. #id:c1.leo.015
@pose leo worried
LEO: The safe. The box. With the money. In it. #id:c1.leo.016
OLLIE: Who can open the safe door? #id:c1.leo.017
LEO: Only the morning people. The opening shift has the code. Tanabe-san, Kanda-san. I never work mornings. #id:c1.leo.018
@teach reo
HARU: On the paperwork you're [reo]. Japanese doesn't have an L, so Leo becomes Reo. Ollie, you're "Orī". #id:c1.leo.019
OLLIE: Orī. I've been called worse. #id:c1.leo.020
LEO: Mr. Orī. I didn't hurt anyone. #id:c1.leo.021
* [I believe you.]
  OLLIE: I believe you, Leo. Now let's make a court believe you. #id:c1.leo.022
* [Then we'll prove it.]
  OLLIE: Then we'll prove it. Belief is cheap. Evidence isn't. #id:c1.leo.023
- HARU: Trial's tomorrow. The shop's been closed since it happened. Let's go and look at it. #id:c1.leo.024
@hide
-> c1_store

// ------------------------------------------------------------------ Kumo Mart
=== c1_store ===
@bg store
@card 14 June, 3:00 p.m. / Kumo Mart
~ objective = "Look around Kumo Mart."
@show ban eating
@profile ban quiet
BAN: ... #id:c1.store.001
HARU: That's Detective Ban, Sumida police. She's eating. She's always eating. #id:c1.store.002
BAN: Defence lawyer. Foreign. Hm. Don't touch anything I haven't touched. #id:c1.store.003 #via
BAN: It's simple. Camera at the register at 2:50: blue uniform, cash in hand. Only one clerk on duty. The money's gone. #id:c1.store.004 #via
BAN: Here. The still. Your copy. #id:c1.store.031 #via
@evidence camera_back
OLLIE: It's someone's back. Blue uniform. No face. #id:c1.store.032
BAN: Who else would it be? #id:c1.store.033 #via
BAN: And he kept shouting "セーフ", like an umpire. Very strange. #id:c1.store.005 #via
HARU: (She means Leo's "safe". Let's not explain it to her. Not until we know why it matters.) #id:c1.store.006
-> hub

= hub
@bg store
+ [Look: The register] -> register
+ [Look: The onigiri shelf] -> shelf
+ [Talk: Detective Ban] -> ban
+ {(evidence ? "journal") && shelf > 0 && c1_alibi} [Move: Back corridor] -> c1_corridor
+ {c1_ready()} [Move: Call it a day] -> c1_night

= register
@show ban eating
@look 92 43
{
- evidence ? "journal":
  The register. The receipt roll ends with a bag of crisps at 10:14 this morning. Ban's. #id:c1.store.010
  -> hub
}
The register drawer is shut. A paper roll hangs out of the printer. #id:c1.store.011
@evidence crisps_receipt
HARU: (Ollie. Read the end of that paper roll. Then, when she says something it proves wrong, tap Stamp, pick it, and hold the seal down.) #id:c1.store.030
-> crisps
= crisps
@show ban eating
BAN: Nobody's touched that register since three this morning. I've made sure of it. #id:c1.store.029 #via
+ [@present]
  {
  - presented == "crisps_receipt": -> crisps_ok
  - else:
    HARU: (Not that one. Out here a wrong stamp costs nothing. In court, it costs a seal.) #id:c1.store.036
    -> crisps
  }
= crisps_ok
@stamp
OLLIE: Nobody's touched it since three? The register says somebody rang something up at 10:14 this morning. #id:c1.store.012
@pose ban annoyed
BAN: I paid! Crisps. One hundred and fifty yen. I rang it up myself, coins in the drawer. Look, receipt. #id:c1.store.013 #via
HARU: You rang yourself up. At a crime scene. #id:c1.store.014
BAN: I'm not a thief. The register prints everything. Every sale, every yen in or out. Ask it. #id:c1.store.015 #via
OLLIE: Every yen in or out. Haru, can it print the whole night? #id:c1.store.016
HARU: There's a "journal" button. Ooh. Here it comes. #id:c1.store.017
@evidence journal
OLLIE: Most of this I can't read. But that line at 2:50 has [reji] in it, and an arrow, and two hundred and eighty thousand. #id:c1.store.018
OLLIE: The word after the arrow, I don't know yet. #id:c1.store.019
-> hub

= shelf
@look 27 44
{
- shelf > 1:
  The limited-edition shelf. Still empty. Haru is still not over it. #id:c1.store.020
  -> hub
}
@teach onigiri
@pose haru outrage
HARU: No. No, no, no. The salmon-mayo limited edition. [onigiri]. It's gone. #id:c1.store.021
@teach arimasen
HARU: 「[onigiri]が [arimasen]！」 #id:c1.store.027 #en:There are no onigiri!
@pose haru normal
HARU: ありません. "There isn't any." The saddest word in Japanese. #id:c1.store.028
HARU: Salmon-mayo is S-tier. They only get six a night, on the two a.m. delivery. #id:c1.store.022
OLLIE: Haru. Crime scene. #id:c1.store.023
HARU: I'm investigating. Deliveries come in by the back door. #id:c1.store.024
-> hub

= ban
@show ban eating
* [Talk: "Who else works here?"]
  ~ c1_alibi = true
  @profile tanabe quiet
  BAN: The manager, Tanabe. In hospital. Remembers nothing of the night. And the assistant manager, Kanda. #id:c1.store.040 #via
  BAN: I rang him this morning. Let me read you my notes. #id:c1.store.041 #via
  @teach ie
  @teach zutto
  BAN: 「[kanda:かんださん]は [zutto] [ie]に いました。」 #id:c1.store.042 #en:Kanda-san was at home the whole time.
  HARU: ずっと is "the whole time". いえ is "home". Nice and easy. Like his alibi. #id:c1.store.043
  -> ban
* [Talk: "When was the manager hit?"]
  BAN: Doctors say around three. He was doing the books in the back office. Struck from behind. #id:c1.store.044 #via
  -> ban
+ {evidence ? "umbrella"} [Talk: "Whose umbrella is that?"]
  BAN: The clerk's, obviously. It was dripping when we got here at 3:15. #id:c1.store.045 #via
  OLLIE: Leo came in at ten p.m. #id:c1.store.046
  BAN: So? People bring umbrellas. #id:c1.store.047 #via
  {c1_tag_read: -> not_yet ->}
  -> ban
+ [@present]
  {
  - presented == "wrapper":
    @pose ban annoyed
    BAN: Not mine. I don't even like mayo. #id:c1.store.048 #via
  - presented == "umbrella":
    BAN: The clerk's. Obviously. #id:c1.store.052 #via
    {c1_tag_read: -> not_yet ->}
  - presented == "scanner":
    BAN: The stock scanner. Lives in the cooler. Riveting. #id:c1.store.049 #via
  - presented == "badge":
    BAN: Yes, yes. Very shiny. The foreign-lawyer experiment. #id:c1.store.050 #via
  - else:
    Ban chews, unimpressed. #id:c1.store.051
  }
  -> ban
+ [Talk: That's all for now.]
  -> hub

= not_yet
HARU: (Not yet. If Kanda hears we've read his name, he'll have a story ready. Save it for court.) #id:c1.store.053
->->

// ------------------------------------------------------------------ back corridor
=== c1_corridor ===
@bg corridor
@hide
~ objective = "Search the back of the shop."
{
- c1_corridor == 1:
  @show kanda normal
  @profile kanda quiet
  KANDA: You're Leo-kun's lawyer? I'm Kanda. He's a good boy. Have an onigiri. Everybody forgets to eat. #id:c1.corr.701 #via
  HARU: (Tuna. A-tier. I like him.) #id:c1.corr.702
  KANDA: The safe? Just coins for the register. I'll open it for the police after the trial. #id:c1.corr.703 #via
  @hide
}
-> hub

= hub
@bg corridor
* [Look: The umbrella stand] -> stand
* [Look: The delivery crate] -> crate
* [Look: The walk-in cooler] -> cooler
+ [Move: Back office] -> c1_office
+ [Move: Shop floor] -> c1_store.hub
+ {c1_ready()} [Move: Call it a day] -> c1_night

= stand
@look 17 59
The staff door opens straight onto the alley. Beside it, a tall stand with a few umbrellas in it. One of the black ones has a police evidence tag tied round the handle. #id:c1.corr.001
@teach kasa
HARU: [kasa]. Umbrella. The police tag says it was soaking wet when they arrived at 3:15. Someone came in from the rain. #id:c1.corr.002
@evidence umbrella
@open Detective Ban
OLLIE: The police tag's tied over a little label. There's a name on the handle, under it. I can't read it. #id:c1.corr.003
HARU: Hiragana. Three letters. Hm. Let's match it against something with names on it, then you'll see for yourself. #id:c1.corr.004
OLLIE: And it isn't quite closed. Something's rolled up in the folds. #id:c1.corr.005
@sfx crinkle
HARU: ...Salmon-mayo. Limited edition. #id:c1.corr.006
@pose haru outrage
{
- evidence ? "delivery":
  HARU: THE SIXTH ONIGIRI. #id:c1.corr.007
- else:
  HARU: ONE OF MY SIX. #id:c1.corr.025
}
@pose haru normal
@evidence wrapper
OLLIE: The label's printed with the delivery time. 02:00. And someone rolled it up inside their umbrella. #id:c1.corr.008
HARU: Someone ate the last salmon-mayo onigiri and hid the wrapper in their umbrella. This is now personal. #id:c1.corr.009
OLLIE: Anyone could come and go by this door, and the register camera would never see them. #id:c1.corr.015
{
- (evidence ? "umbrella") && (evidence ? "schedule") && not c1_tag_read:
  -> c1_tag ->
}
-> hub

= cooler
@look 95 40
The walk-in cooler. A wall of drinks, a fog of cold. On a shelf, a handheld scanner. #id:c1.corr.010
HARU: Leo's stock scanner. It logs every scan. Let me pull up last night. #id:c1.corr.011
@evidence scanner
HARU: A scan every minute from 2:56 to 3:07. Then nothing. #id:c1.corr.012
OLLIE: So someone was in here, working, the whole of those eleven minutes. #id:c1.corr.013
-> hub

= crate
@look 72 46
An empty plastic delivery crate by the staff door. The delivery slip is still clipped to it. #id:c1.corr.020
@evidence delivery
HARU: The two a.m. delivery. Six salmon-mayo [onigiri]. And someone's pencilled "5?" beside it. #id:c1.corr.021
OLLIE: That'll be Leo, counting them on to the shelf. Five. One was already gone from the crate. #id:c1.corr.022
{
- evidence ? "journal":
  HARU: And the journal shows five sold before three. Five shelved, five sold. The sixth never reached the shelf. #id:c1.corr.023
- else:
  HARU: Let's ask the register how many it sold. #id:c1.corr.024
}
-> hub

// ------------------------------------------------------------------ back office
=== c1_office ===
~ objective = "Search the back office."
-> hub

= hub
{
- c1_office.safe > 0:
  @bg office_note
- else:
  @bg office
}
* [Look: The safe] -> safe
* [Look: The shift schedule] -> schedule
* [Look: Where the manager fell] -> floor
+ [Move: Back corridor] -> c1_corridor.hub
+ {c1_ready()} [Move: Call it a day] -> c1_night

= safe
@look 18 54
A squat grey safe. A keypad on the door, and a letterbox slot on top for the night drops. #id:c1.off.001
@teach kinko
HARU: The safe. In Japanese, [kinko]. Hang on. #id:c1.off.002
@bg office_note
@look 18 54
Haru peels a sticky note off her pad, writes on it, and slaps it on the safe. #id:c1.off.003
HARU: There. Now it's labelled. The register is レジ, the safe is きんこ. Different place, different word. #id:c1.off.004
OLLIE: The arrow on the journal. レジ, arrow, then... #id:c1.off.005
HARU: [reji] → [kinko]. Register to safe. 2:50. #id:c1.off.006 #en:Register to safe.
OLLIE: The drop. Just like Leo said. So the money went in there at 2:50. #id:c1.off.007
HARU: Then either it's still in there, or someone with the code took it out. #id:c1.off.008
OLLIE: The police think the money came out of the register and walked out of the door. Nobody knows it went in here. #id:c1.off.009
HARU: Because of セーフ. Nobody understood Leo. And the people with the code say there's nothing in it worth looking at. #id:c1.off.010
* [Keep it to ourselves for now.]
  OLLIE: Then let's keep it that way for now. Whoever took that money knows it was in the safe. Let's see who else knows. #id:c1.off.011
  ~ c1_trap = true
  -> hub
* [Tell Ban.]
  OLLIE: We should tell Ban. #id:c1.off.012
  HARU: She'll tell the prosecutor, and he'll say Leo pressed a button and pocketed the cash. Keep it for court. Let's see who knows about the safe without being told. #id:c1.off.013
  ~ c1_trap = true
-> hub

= schedule
@look 21 22
A shift schedule, pinned to a corkboard. Three names. #id:c1.off.020
@evidence schedule
HARU: Morning shift, the one with the safe code: たなべ, Tanabe, and かんだ, Kanda. Night shift, every night: レオ. #id:c1.off.021
@teach kanda
HARU: That one's [kanda]. ka, n, da. Names are words too. #id:c1.off.022
{
- (evidence ? "umbrella") && (evidence ? "schedule") && not c1_tag_read:
  -> c1_tag ->
}
-> hub

= floor
@look 80 72
A chair on its side. Papers everywhere. The ledger lies open on the desk. #id:c1.off.030
@evidence ledger
OLLIE: The books for the head-office inspection. The last entry's in his handwriting, timed 3:00. #id:c1.off.032
OLLIE: He was up and writing at three, with his back to the door. He never saw who it was. #id:c1.off.031
-> hub

=== function c1_ready() ===
~ return (evidence ? "journal") && (evidence ? "delivery") && (evidence ? "umbrella") && (evidence ? "scanner") && (evidence ? "schedule") && (evidence ? "camera_back") && (evidence ? "ledger") && c1_trap

// The name tag on the umbrella: once the player has seen both it and the schedule,
// Haru lets them match the shapes themselves.
=== c1_tag ===
~ c1_tag_read = true
HARU: Right. You've seen the umbrella's label and the schedule. Your turn. #id:c1.tag.001
HARU: The label on the umbrella says 「かんだ」. Which name on the schedule has the same shape? #id:c1.tag.002
-> ask
= ask
* [たなべ]
  HARU: Look again. Three letters, yes, but look at the middle one on the label. It's a little hook. #id:c1.tag.003
  @mark kanda 0
  -> ask
* [かんだ]
  @mark kanda 1
  @show haru grade B+
  HARU: Yes! か, ん, だ. Kanda. You just read your first name in hiragana. B-plus. #id:c1.tag.004
  @pose haru normal
* [レオ]
  HARU: That's katakana. Spiky. The label's all curves. Try again. #id:c1.tag.005
  @mark kanda 0
  -> ask
- OLLIE: Kanda. The one who gave you lunch. And his umbrella was dripping in the shop at three in the morning. #id:c1.tag.006
->->

// ------------------------------------------------------------------ evening
=== c1_night ===
@bg firm_night
@hide
@music night
@card 14 June, 9:40 p.m. / Okada & Partners
~ objective = ""
@sfx phone
OKADA: Ollie. How's my experimental barrister? #id:c1.night.001
OLLIE: Ms. Okada. One client, eleven pieces of evidence, and an interpreter who's just upgraded me to B-plus. #id:c1.night.002
OKADA: High praise. She ranked me a D. Listen: the prosecutor tomorrow is Amagi. #id:c1.night.003
OKADA: Whatever he does, don't take it personally. Take notes. #id:c1.night.004
OKADA: And Ollie: in court, the testimony comes in Japanese, whatever Haru says after it. The Japanese is the evidence. Read it. #id:c1.night.005
@sfx phone_off
HARU: Pop quiz before you go. Which one of my notes means "safe"? #id:c1.night.006
-> quiz
= quiz
* [レジ]
  @mark reji 0
  HARU: That's the register. Where the money starts. Try again. #id:c1.night.007
  -> quiz
* [かさ]
  @mark kasa 0
  HARU: Umbrella. Very useful, not a safe. #id:c1.night.008
  -> quiz
* [きんこ]
  @mark kinko 1
  HARU: きんこ. Correct. #id:c1.night.009
- HARU: Last one. 「[okane]が [arimasen]」. What's the problem? #id:c1.night.013
-> quiz2
= quiz2
* [There's no money.]
  @mark arimasen 1
  HARU: Right. ありません: there isn't any. The second saddest sentence in Japanese. #id:c1.night.014
* [The money is here.]
  @mark arimasen 0
  HARU: The opposite. ありません is "there isn't". Try again. #id:c1.night.015
  -> quiz2
* [The money is safe.]
  @mark arimasen 0
  HARU: No baseball. ありません means "there isn't any". Try again. #id:c1.night.016
  -> quiz2
- OLLIE: Court at ten, then. #id:c1.night.010
HARU: Sleep, Orī-san. #id:c1.night.012
-> c1_trial
