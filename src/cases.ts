// Cases, evidence and people. Story text lives in Ink; this is what the case file shows.
// Evidence `jp` lines use the same [word] tokens as the story, so they fade the same way.

export interface Evidence {
  id: string;
  name: string;
  desc: string;
  jp?: string; // Japanese printed on the item, if any
}

export interface Profile {
  id: string;
  name: string;
  jp?: string;
  desc: string;
  /** What the card says instead in one case, by the case's place in the season. */
  inCase?: Record<number, string>;
}

/** The words on a person's card, in this case. */
export const cardText = (p: Profile, caseN?: number) => (caseN !== undefined && p.inCase?.[caseN]) || p.desc;

export interface CaseInfo {
  id: string;
  /** Its place in the season. */
  n: number;
  /** The number on the page, when it isn't that: the last case is the new court's case number one. */
  shown?: number;
  title: string;
  jp: string;
  start: string; // first knot
  next?: string; // knot of the next case
  then: string; // end card line
  client: string; // the defendant, for the verdict
}

export const CASES: Record<string, CaseInfo> = {
  c1: {
    id: 'c1',
    n: 1,
    title: 'The Night Shift',
    jp: 'よるの シフト',
    start: 'c1_start',
    client: 'leo',
    then: 'Three weeks ago you could not read a convenience-store sign. Today three words of Japanese caught a thief.',
    next: 'c2_start',
  },
  c2: {
    id: 'c2',
    n: 2,
    title: 'The Humble Verb',
    jp: 'まいりました',
    start: 'c2_start',
    client: 'nadia',
    then: 'Nobody in that inn said who went into the room. The verb said whose side they were on.',
    next: 'c3_start',
  },
  c3: {
    id: 'c3',
    n: 3,
    title: 'One Long Thing',
    jp: 'いっぽん',
    start: 'c3_start',
    client: 'joy',
    then: 'Two flat things, one long thing, two long things. The witness told the court exactly what she saw. She just counted in Japanese.',
    next: 'c4_start',
  },
  c4: {
    id: 'c4',
    n: 4,
    title: 'The Wrong Accent',
    jp: 'ほんまや',
    start: 'c4_start',
    client: 'ade',
    then: 'Anybody can learn the words. A man gave himself away with the little one on the end.',
    next: 'c5_start',
  },
  c5: {
    id: 'c5',
    n: 5,
    title: 'The Last Guest',
    jp: 'ぶぶづけ',
    start: 'c5_start',
    client: 'sophie',
    then: 'She offered him rice, then admired his watch, then burned his contract. He heard yes three times.',
    next: 'c7_start',
  },
  c7: {
    id: 'c7',
    n: 6,
    title: 'The Sound of Snow',
    jp: 'キュッキュッ',
    start: 'c7_start',
    client: 'callum',
    then: 'A key, a roof, a window, a squeak. The whole crime was on the record before anyone said a word.',
    next: 'c6_start',
  },
  c6: {
    id: 'c6',
    n: 7,
    title: 'Three Kinds of Hashi',
    jp: 'はし',
    start: 'c6_start',
    client: 'haru',
    then: 'Bridge, edge, chopsticks. He read it himself, and she was there to hear it.',
    next: 'c8_start',
  },
  c8: {
    id: 'c8',
    n: 8,
    shown: 1,
    title: 'The First Word',
    jp: 'ごめんなさい',
    start: 'c8_start',
    client: 'haru',
    then: 'Nine years ago a child was asked what a man had said, and nobody asked her which. English had one word for it. Japanese had two, and the difference was "your".',
  },
};

export const EVIDENCE: Record<string, Evidence> = {
  badge: { id: 'badge', name: 'Attorney badge', desc: 'Defence badge of the Tokyo court experiment. Lets a foreign lawyer defend foreign residents, with a court interpreter. Issued in June, in Ollie\'s third week in Japan.' },
  police_report: { id: 'police_report', name: 'Police report', desc: "Kumo Mart. Manager Tanabe found unconscious in the back office at 3:08 a.m. by the night clerk, Leo Santos, who called police at 3:10. The night's money, about ¥280,000, is missing from the register.", jp: '[reji]の [okane]　¥280,000' },
  camera_back: { id: 'camera_back', name: 'Camera still (back)', desc: 'Ceiling camera, 2:50 a.m. A figure in the blue store uniform at the register, seen from behind. The face is not visible.' },
  camera_front: { id: 'camera_front', name: 'Camera still (front)', desc: 'Door camera, 2:50 a.m. Leo Santos at the register, holding a thick bundle of notes. Submitted by the prosecution.' },
  crisps_receipt: { id: 'crisps_receipt', name: 'Receipt: potato crisps', desc: 'Torn off the end of the receipt roll at Kumo Mart. One bag of consommé crisps, ¥150, paid in coins. 10:14 a.m. today, seven hours after the robbery.' },
  journal: { id: 'journal', name: 'Register journal', desc: 'The register prints every sale and every movement of cash. One line at 2:50 a.m. reads:', jp: '02:50　[reji] → [kinko]　¥280,000' },
  delivery: { id: 'delivery', name: 'Delivery slip', desc: 'Clipped to an empty crate by the staff door. 2:00 a.m. delivery: six limited-edition salmon-mayo onigiri. Someone has pencilled "5?" beside it.' },
  scanner: { id: 'scanner', name: "Leo's stock scanner", desc: 'Handheld stock scanner, left in the walk-in cooler. Its log shows something scanned in the cooler every minute from 2:56 to 3:07 a.m.' },
  umbrella: { id: 'umbrella', name: 'Umbrella', desc: 'Black umbrella from the stand by the staff door. Still wet when police arrived at 3:15. Under the police tag, a name label on the handle reads:', jp: '[kanda]' },
  schedule: { id: 'schedule', name: 'Shift schedule', desc: 'Pinned in the back office. Only the opening shift (6 a.m.) knows the safe code. Night shift: Leo, every night.', jp: 'あさ: [tanabe]　[kanda]　／　よる: [reo]' },
  wrapper: { id: 'wrapper', name: 'Onigiri wrapper', desc: 'Found rolled up inside the folds of the umbrella. Salmon-mayo, limited edition. Printed delivery time: 02:00.' },
  ledger: { id: 'ledger', name: "Manager's ledger", desc: 'Open on the desk in the back office. Tanabe came in at midnight to do the books for a head-office inspection. The last entry, in his handwriting, is timed 3:00 a.m.' },
  // ---- Case 2
  notebook: { id: 'notebook', name: "Nadia's notebook", desc: 'Her notes from the viewing, 9:10 p.m., in English: "Glaze right. Weight right. Crackle too even. Foot smeared with clay? No gold repair on the rim? The old photo shows one. Copy?"' },
  bowl_box: { id: 'bowl_box', name: 'Empty bowl box', desc: "Paulownia box, found open and empty in the Kiri room at 7 a.m. on 2 July. Nadia's fingerprints are on the lid, from the 9 p.m. viewing. The kanji brushed on the lid say:", jp: '[chawan]' },
  insurance: { id: 'insurance', name: 'Insurance certificate', desc: "Kasumi-an's policy on the tea bowl, last valued in 1998: ¥5,000,000. A new appraisal was booked for 9 a.m. on 2 July. It is the only valuation the inn has ever had." },
  photo: { id: 'photo', name: 'Old photograph', desc: "Framed in the lobby, 1958: the landlady's grandmother holding the tea bowl. A thin line of gold runs down from the rim, where it was once broken and mended (kintsugi)." },
  service_slip: { id: 'service_slip', name: 'Service slip', desc: "From the front desk. Momiji room (Nadia's), 10:00 p.m., 1 July: tea and futon. Each maid stamps her own name; this slip is stamped with a square seal. (The landlady's seal, on the welcome card in every room, is round.) It reads:", jp: '[fujimura]' },
  listing: { id: 'listing', name: "Dealer's listing", desc: 'A Tokyo antiques dealer\'s website. "Edo-period tea bowl, gold repair running down from the rim. Provenance: a Hakone inn." SOLD in March, four months ago. No price shown. By phone, the dealer told Haru he paid ¥28,600,000, but would not say who sold it to him.' },
  // ---- Case 3
  receipt: { id: 'receipt', name: 'Marusan receipt', desc: 'From the market office of Marusan Seafood. Received from Sushi Hamada: the first payment, for next week\'s fish. Counted twice and stamped at 11:35 p.m., 20 July:', jp: '[fuutou] 2[mai]' },
  knife_roll: { id: 'knife_roll', name: 'Knife roll', desc: "The master's canvas knife roll, open on the counter. Three pockets; the two largest are empty (his yanagiba and deba, says Joy). Caught in the ties: a torn scrap of yellow plastic.", jp: '[houchou] [hon:さんぼん]' },
  tuna: { id: 'tuna', name: 'Tuna', desc: 'A whole bluefin tuna, about 40 kg, found in the walk-in fridge. Joy says there was no tuna in the fridge when she left at 11:10 p.m. The yellow auction tag on its tail has been torn off; only a stub remains.' },
  hook: { id: 'hook', name: 'Hand-hook', desc: 'A tuna hand-hook: a steel hook on a short wooden handle, for dragging fish across the market floor. Found right at the back, under the counter beside the master. Prints too smudged to read. Burnt into the handle:', jp: '[kuro:クロ]' },
  // ---- Case 6
  hina_note: { id: 'hina_note', name: "Hina's note", desc: 'Written by Hina Byrne, 7, on an order pad, and handed to her father without a word. All in hiragana: no kanji to say which はし.', jp: '「[okane]、はしに [kakushita]よ。」' },
  cctv: { id: 'cctv', name: 'Canal camera', desc: 'Footage from the camera at Moriya Bridge. From 9:40 p.m. everyone searches the bridge and the bank; by 11:00 they have gone home, except Haru Ono, alone with a flashlight until 1:20 a.m. Then a taxi home.' },
  cash: { id: 'cash', name: "The money in Haru's bag", desc: '¥200,000 in the bank\'s paper band, from the same bundle as the shop\'s money. Found in Haru\'s bag at her desk after an anonymous call. Folded in with the notes: a paper chopstick sleeve from Moriya Soba, with a word written on it in hiragana. Detective Kuze reads it as a chopsticks label.', jp: '「はし」' },
  // Case 7
  key_list: { id: 'key_list', name: 'Key list', desc: "The lodge's key list, by the front desk. Mrs. Kitano is strict about keys. The office has two, carried by their holders and never left on the board. Callum Reid: staff cabin, ski locker.", jp: 'じむしつの [kagi]：きたの・つじ' },
  glass_photo: { id: 'glass_photo', name: 'Photo: the window', desc: "Taken by Detective Ban at 7 a.m. The office window's glass lies outside, on top of the night's fresh snow; none underneath, and hardly any indoors. Broken from the inside, after the snow stopped." },
  drift_photo: { id: 'drift_photo', name: 'Photo: the footprints', desc: 'Taken by Detective Ban at 7 a.m. Ski-boot prints with a fern on the heel, from under the office window across the yard to the staff cabin. The last two are on the drift of roof snow against the cabin door, going up it. None come back: the packed path takes no prints.' },
  weather_log: { id: 'weather_log', name: 'Weather log', desc: "Printed every ten minutes by the ski school's weather station. Snow until 11:00 p.m. 11:00 p.m.: −4°C. 0:30 a.m.: −10°C. 0:40 a.m.: −12°C. 6:00 a.m.: −14°C.", jp: '[yuki]　〜 23:00' },
  boots: { id: 'boots', name: "Callum's ski boots", desc: 'From the drying room in the main lodge, under his name label. A fern on the heel. Snow packed into the treads, frozen solid. The heater goes off at 11 p.m.; Mrs. Kitano saw Callum put them in, dry, at nine.', jp: 'カラム' },
  // ---- Case 5
  fan: { id: 'fan', name: "Sophie's fan", desc: 'A folding fan. Tea students set it on the mat before their knees to bow. Found on the tatami beside Okaasan\'s hand.', jp: '「せんす」' },
  bowl: { id: 'bowl', name: 'Rice bowl', desc: 'In the tea-house sink, unwashed: grains of rice, cold tea, half a pickle. Mio washed every dish at 9:10. Under it, a brand-new ¥10,000 note, serial number ending 0347. Tea houses never take cash on the night; they bill their guests monthly.', jp: '[chawan]' },
  tip: { id: 'tip', name: "Haru's tip", desc: 'A brand-new ¥10,000 note Mr. Sakaki pressed on Haru "for her trouble". Serial number ending 0346. Haru has already framed it. Nobody saw her do it.' },
  contract: { id: 'contract', name: 'Contract', desc: 'Half burnt, in the ash of the tea-room brazier. Sakaki Development, Tokyo: purchase of the Yūzuki tea house and its lane. Unsigned.' },
  link: { id: 'link', name: 'Gold link', desc: 'A tiny gold link, bent open as if pulled, caught in the tatami weave beside the brazier where Okaasan fell. In Gion, nobody wears jewellery with kimono.' },
  // ---- Case 4
  trophy: { id: 'trophy', name: 'Trophy', desc: '"Golden Laugh, 2019", the duo\'s own award. Three kilos of brass. Found beside Ryū in the dressing room. Prints: Ryū\'s, and Ade\'s on top (he says he picked it up when he found him), and a smudged partial underneath, not yet identified.' },
  memo: { id: 'memo', name: "Nishi's memo", desc: 'A page from the stagehand\'s notebook, written at 7:36 p.m. "7:36. Dressing room. Thunk." Then the words he heard, underlined twice:', jp: '「[honma][da]、[akan]！」' },
  note: { id: 'note', name: 'Mirror note', desc: 'A sticky note on the dressing-room mirror, in neat standard (Tokyo) Japanese: "Let\'s talk later. S"', jp: '「あとで はなしましょう。S」' },
  cue_sheet: { id: 'cue_sheet', name: 'Cue sheet', desc: 'Taped up in the stage-left wings: the lighting and sound cues for Double Pocket\'s set, 7:30 to 7:45, run from the booth. "7:35: BLACKOUT" is crossed out in red: "MISSED!"' },
  envelope: { id: 'envelope', name: 'Envelope', desc: 'Folded into the pleats of the duo\'s harisen. Twelve bank transfer slips from twelve young comedians, ¥100,000 each, to "S Planning". Memo line on every one: "for consideration for television".' },
  shards: { id: 'shards', name: 'River shards', desc: 'Photographs from the Hakone police: a broken tea bowl found by divers under the footbridge behind Kasumi-an. No gold line on any piece. On the foot, where the river has washed off a smear of clay, a Mashiko kiln mark, dated this year.', jp: '[amagi]' },
  weather: { id: 'weather', name: 'Weather report', desc: 'Sumida ward: no rain for eight days. Rain began at 0:30 a.m. on the night of the robbery and stopped at 4 a.m. It came back at noon.' },
  // ---- Case 8
  record: { id: 'record', name: 'Statement of record', desc: 'Osaka, nine years ago. The case against Peter Marsh. Clipped to the front: "New Court. Case number one. Adjourned." One line is underlined:', jp: 'ひこくにんは 「[gomennasai]」と いいました。' },
  query: { id: 'query', name: 'The photocopy', desc: 'A note from the court interpreter, Mr. Kirishima: "The defendant\'s English says more than the Japanese in the statement. Please advise." The top is cut off. The seal in the corner is a red blur.' },
  constable: { id: 'constable', name: "The constable's notebook", desc: 'One page, in the hand of the first policeman on the scene. He wrote down the sounds he heard before he asked the child what they meant. Never shown to the first court.', jp: 'アイム [soorii] アバウト [yua] グランマ' },
  query_original: { id: 'query_original', name: 'The original note', desc: 'The same note, from the archive of the Osaka court. This one still has its routing box, with a seal in it you can read.', jp: '[amagi]' },
};

export const PROFILES: Record<string, Profile> = {
  ollie: { id: 'ollie', name: 'Ollie Grant', desc: 'You. Defence lawyer from Manchester. Landed in Tokyo in May knowing hello, thank you and sorry.' },
  haru: { id: 'haru', name: 'Haru Ono', jp: 'おの こはる', desc: 'The firm\'s interpreter, 19. Born in Osaka, raised in Leeds from the age of three, summers at her grandmother\'s in Tsuruhashi. Ranks everything. Never without sticky notes.', inCase: { 7: 'The defendant. The firm\'s interpreter, 19. Read a note, chose one word out of three, and was arrested for it.', 8: 'The firm\'s interpreter, 19. Nine years ago in Osaka, aged ten, she answered one question for a policeman.' } },
  leo: { id: 'leo', name: 'Leo Santos', desc: 'The client. Night clerk at Kumo Mart, 24, from Brazil. Charged with robbery and assault.' },
  tanabe: { id: 'tanabe', name: 'Manager Tanabe', jp: 'たなべ', desc: 'Kumo Mart\'s manager. Came in at midnight to do the books. Struck from behind at his desk. In hospital; remembers nothing of the night.' },
  ban: { id: 'ban', name: 'Detective Ban', desc: 'Sumida police. Tired. Always eating. Misses less than she lets on.' },
  amagi: { id: 'amagi', name: 'Prosecutor Amagi', desc: 'Immaculate. Understands English perfectly and will not speak a word of it in a Japanese court.', inCase: { 8: 'Immaculate. Understands English perfectly. In nine years nobody has heard him speak it in a courtroom.' } },
  judge: { id: 'judge', name: 'Judge Hanamura', desc: 'Presides over the new court. Fond of proverbs. Fonder of order.', inCase: { 8: 'Presides over Courtroom 2, an experiment no longer. Nine years ago he sat on the Osaka bench that convicted Peter Marsh. Fond of proverbs.' } },
  sakai: { id: 'sakai', name: 'Mrs. Sakai', jp: 'さかい', desc: 'Regular customer, 78. Buys milk at Kumo Mart every night because she cannot sleep.' },
  kanda: { id: 'kanda', name: 'Kanda', jp: 'かんだ', desc: 'Day clerk and assistant manager. Generous with the onigiri. Says he was at home all night.' },
  // ---- Case 2
  nadia: { id: 'nadia', name: 'Nadia Haddad', desc: 'The client. Ceramics restorer, 33, born in Beirut, living in Kyoto. Hired to appraise the inn\'s tea bowl; charged with stealing it.' },
  okami: { id: 'okami', name: 'Mrs. Fujimura', jp: 'ふじむら', desc: 'The landlady (okami) of Kasumi-an, third generation. Gracious, tireless, perfect manners.' },
  kota: { id: 'kota', name: 'Kōta Fujimura', jp: 'ふじむら こうた', desc: "The landlady's son, 36. Runs a ramen shop in Tokyo. Charming. Says he came up the morning after." },
  joy: { id: 'joy', name: 'Joy Ramos', jp: 'ジョイ', desc: 'Apprentice at Sushi Hamada, 26, from Cebu. Three years of washing rice and carrying fish; not yet allowed to serve a customer. Charged with assault and theft.' },
  hamada: { id: 'hamada', name: 'Genzō Hamada', jp: 'はまだ', desc: 'Master of Sushi Hamada, a ten-seat bar near Toyosu Market. 68. Found unconscious behind his counter at 12:40 a.m. In hospital.' },
  liam: { id: 'liam', name: 'Liam Byrne', jp: 'リアム', desc: 'From Cork. Owner and chef of Moriya Soba, Fukagawa, for twelve years. Speaks Japanese well, reads it slowly. The shop\'s money, ¥1,200,000, was stolen.' },
  hina: { id: 'hina', name: 'Hina Byrne', jp: 'ひな', desc: 'Seven. Liam\'s daughter. Hid the shop\'s money from a masked robber and, keeping her father\'s rule, wrote down where instead of saying it.' },
  ota: { id: 'ota', name: 'Mr. Ōta', jp: 'おおた', desc: 'A regular at Moriya Soba for twenty years. Always sits at the end of the counter. Came in the front as the robber ran out of the back; minded the shop while the others searched the bridge.' },
  kuze: { id: 'kuze', name: 'Detective Kuze', jp: 'くぜ', desc: 'Fukagawa police. Brief, careful, sure. Read the note as "bridge" too.' },
  kirishima: { id: 'kirishima', name: 'Mr. Kirishima', jp: 'きりしま', desc: 'Court interpreter. Puts the defence\'s questions into Japanese and the answers into English, and nothing else. Calls himself glass.', inCase: { 8: 'Court interpreter for twenty-two years. He was in the room nine years ago, too. Calls himself glass.' } },
  callum: { id: 'callum', name: 'Callum Reid', jp: 'カラム・リード', desc: 'From Wānaka, New Zealand. Ski instructor at the Shirakaba Lodge for four seasons; lives in the staff cabin. Accused of taking the season\'s money, ¥3,000,000.' },
  kitano: { id: 'kitano', name: 'Mrs. Kitano', jp: 'きたの', desc: 'Has run the Shirakaba Lodge for forty years. Strict about keys; wears hers on a cord. Was making ramen for Detective Ban at eleven.' },
  tsuji: { id: 'tsuji', name: 'Mr. Tsuji', jp: 'つじ', desc: "Mrs. Kitano's son-in-law. Runs the lodge's snowmobile tours. Says he heard the window break at eleven and saw someone run towards the staff cabin." },
  arai: { id: 'arai', name: 'Mr. Arai', jp: 'あらい', desc: 'Mystery novelist, staying in the room over the office. Writes his books in sound effects. Heard a sound from the office at eleven.' },
  sophie: { id: 'sophie', name: 'Sophie Laurent', jp: 'ソフィー', desc: 'From Lyon, 27. Three years in Kyoto studying tea at the Yūzuki. Charged with assaulting her teacher. Her fan was found by the victim\'s hand.' },
  kiyo: { id: 'kiyo', name: 'Okaasan (Kiyo Asakura)', jp: 'おかあさん', desc: 'Owner of the Yūzuki tea house, Gion, 81. Tea teacher. Found unconscious by her brazier at 10:30 p.m. Refuses to sell.' },
  mio: { id: 'mio', name: 'Mio Tokunaga', jp: 'みお', desc: 'Apprentice (shikomi) at the Yūzuki, 16, from Kagoshima. Three months into learning Kyoto speech. Found Okaasan when she came back from the bathhouse.' },
  sakaki: { id: 'sakaki', name: 'Gōichi Sakaki', jp: 'さかき', desc: 'Developer, Sakaki Development, Tokyo. Wants the tea house and its lane for a hotel. Says he left at nine.' },
  ade: { id: 'ade', name: 'Ade Okafor', jp: 'アデ', desc: 'Comedian, 31. Born in Lagos, raised in Osaka from eight. The straight man of the duo ひなたぼっこ. Charged with assaulting his partner.' },
  ryuji: { id: 'ryuji', name: 'Ryūji Mochizuki', jp: 'りゅう', desc: 'Comedian, 40. The boke of ひなたぼっこ. Struck with the duo\'s trophy in their dressing room at about 7:35 p.m. In hospital.' },
  nishi: { id: 'nishi', name: 'Kenta Nishi', jp: 'にし', desc: 'Stagehand at the Warai-za, 19, Osaka-born. Heard a blow and a voice in the dressing room at 7:35.' },
  shiraishi: { id: 'shiraishi', name: 'Reika Shiraishi', jp: 'しらいし', desc: 'Manager of the rival duo Double Pocket. From Yokohama, and proud of it. Says she never goes near other people\'s dressing rooms.' },
  kanzaki: { id: 'kanzaki', name: 'Shō Kanzaki', jp: 'かんざき', desc: 'TV director, "Laugh Osaka!", Channel 8. Tokyo-born, "Osaka at heart". Says he was alone in the lighting booth all evening.' },
  kinoshita: { id: 'kinoshita', name: 'Mrs. Kinoshita', jp: 'きのした', desc: 'Runs the flower stall across the alley from Sushi Hamada. Works nights on hotel arrangements; her window faces the shop.' },
  kuroda: { id: 'kuroda', name: 'Tetsuo Kuroda', jp: 'くろだ', desc: 'Tuna middleman at Toyosu Market. Sold tuna to Sushi Hamada for twenty years; says the master owes him three million yen.' },
  hoshi: { id: 'hoshi', name: 'Mr. Hoshi', desc: 'Retired teacher of Japanese, 74, a guest at Kasumi-an every summer for forty years. Corrects everyone\'s grammar, kindly.' },
  // ---- Case 8
  okada: { id: 'okada', name: 'Ms. Okada', jp: 'おかだ', desc: 'Runs Okada & Partners, mostly by telephone. Nine years ago she defended Peter Marsh, and lost.' },
  marsh: { id: 'marsh', name: 'Peter Marsh', jp: 'マーシュ', desc: 'From Hull, now 71. Taught English in Osaka and lodged with Haru\'s grandmother. Convicted nine years ago of pushing her down the stairs, and sent home. Always said he was comforting a child.' },
};
