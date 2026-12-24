// Every word the story can tag with [id]. Taught words become Haru's sticky notes
// (@teach id); the rest only ever carry a small gloss the first few times.
// Case 1 teaches shapes and nouns: the words a convenience-store robbery turns on.
// Case 2 teaches whose side a verb is on: いらっしゃいました (raising a guest) and
// まいりました (lowering yourself and your own people).
// Case 3 teaches counting words: まい (flat), ほん (long), ひき (small animals).
// Case 4 teaches Osaka dialect in twins, and the glue that ends a sentence: Tokyo だ, Osaka や.
// Case 5 teaches Kyoto's indirect speech: kind words that mean "go home".
// The snow case (sixth) teaches sound words, which say what made a noise, and sometimes when.
// The hashi case (seventh) teaches the first kanji, by shape: はし written three ways.
// Case 8 needs only two ways to say sorry, and two words of English written down by ear.

export interface Word {
  id: string;
  kana: string;
  kanji?: string;
  romaji: string;
  meaning: string;
  kind: 'word' | 'phrase' | 'name';
  taught: boolean;
  note?: string;
}

const w = (id: string, kana: string, romaji: string, meaning: string, extra: Partial<Word> = {}): Word => ({
  id,
  kana,
  romaji,
  meaning,
  kind: 'word',
  taught: true,
  ...extra,
});

export const WORDS: Record<string, Word> = {
  // ---- Case 1: The Night Shift
  reji: w('reji', 'レジ', 'reji', 'cash register', { note: 'From English "register", with the end filed off. Katakana: the spiky script for borrowed words.' }),
  okane: w('okane', 'おかね', 'okane', 'money', { kanji: 'お金', note: 'かね is money; the お in front just makes it polite.' }),
  toru: w('toru', 'とる', 'toru', 'take', { taught: false, kanji: '取る', note: 'とって いました: "was taking". Nobody in that sentence says who.' }),
  miru: w('miru', 'みる', 'miru', 'see, look', { taught: false, kanji: '見る', note: 'みました: "saw".' }),
  ie: w('ie', 'いえ', 'ie', 'house, home', { kanji: '家' }),
  kasa: w('kasa', 'かさ', 'kasa', 'umbrella', { kanji: '傘' }),
  ame: w('ame', 'あめ', 'ame', 'rain', { kanji: '雨', note: 'Say it with a different pitch and it means "sweets" (飴). Haru: "Context. Always context."' }),
  kinko: w('kinko', 'きんこ', 'kinko', 'safe (strongbox)', { kanji: '金庫', note: 'きん: gold, money. こ: a storehouse. The register is レジ; the safe is きんこ. Different place, different word.' }),
  dare: w('dare', 'だれ', 'dare', 'who', { taught: false, kanji: '誰', note: 'だれか: someone. Add か and "who?" becomes "somebody".' }),
  zutto: w('zutto', 'ずっと', 'zutto', 'the whole time, all along', { note: 'The small っ is a tiny pause before the next sound: zut-to.' }),
  onigiri: w('onigiri', 'おにぎり', 'onigiri', 'rice ball', { note: "Haru's tier list: salmon-mayo S, tuna A, plum \"we don't talk about plum\"." }),
  arimasen: w('arimasen', 'ありません', 'arimasen', "there isn't any", { kind: 'phrase', note: 'The polite "there isn\'t any". おにぎりが ありません: there are no onigiri.' }),
  aoi: w('aoi', 'あおい', 'aoi', 'blue', { taught: false }),
  mujun: w('mujun', 'むじゅん', 'mujun', 'contradiction', { kanji: '矛盾', note: 'A spear (矛) and a shield (盾). A merchant swore his spear pierced any shield and his shield stopped any spear. "So try one on the other," said a customer.' }),
  kanda: w('kanda', 'かんだ', 'Kanda', 'Kanda (a surname)', { kind: 'name' }),
  tanabe: w('tanabe', 'たなべ', 'Tanabe', 'Tanabe (a surname)', { kind: 'name', taught: false }),
  reo: w('reo', 'レオ', 'Reo', 'Leo', { kind: 'name', note: 'Japanese has no L. Leo becomes Reo, Ollie becomes Orī.' }),
  seefu: w('seefu', 'セーフ', 'sēfu', '"safe!" (in baseball)', { note: 'English "safe", borrowed by baseball: the runner is not out. It never means a strongbox. The line ー makes a vowel long.' }),
  // ---- Case 2: The Humble Verb (three ways to say "came")
  heya: w('heya', 'へや', 'heya', 'room', { kanji: '部屋' }),
  chawan: w('chawan', 'ちゃわん', 'chawan', 'tea bowl, rice bowl', { kanji: '茶碗', note: 'ちゃ is tea; わん is a bowl. The same word does for a 200-year-old treasure and your rice at breakfast.' }),
  okyakusama: w('okyakusama', 'おきゃくさま', 'okyakusama', 'guest, customer (honoured)', { kanji: 'お客様', note: 'きゃく is a visitor. お in front and さま behind lift them up twice. Staff never call a guest anything less.' }),
  kimashita: w('kimashita', 'きました', 'kimashita', 'came (plain)', { kind: 'phrase', note: 'The everyday "came". Polite enough for friends, and it says nothing about who stands higher.' }),
  irasshaimashita: w('irasshaimashita', 'いらっしゃいました', 'irasshaimashita', 'came (raising them up)', { kind: 'phrase', note: 'Honorific "came": you lift up the person who came. For guests, customers, people above you. The shop greeting いらっしゃいませ is the same verb.' }),
  mairimashita: w('mairimashita', 'まいりました', 'mairimashita', 'came, went (lowering your own side)', { kind: 'phrase', note: 'Humble "came" or "went": you lower yourself, or one of your own people, so the listener stands higher. Stations use it for trains (でんしゃが まいります), forecasts for the weather. Never for a guest. (Said to a winner, it also means "I give up.")' }),
  musuko: w('musuko', 'むすこ', 'musuko', 'my son', { kanji: '息子', note: 'Only for your own son. Someone else\'s is むすこさん: the さん raises him.' }),
  fujimura: w('fujimura', 'ふじむら', 'Fujimura', 'Fujimura (a surname)', { kind: 'name', note: 'ふじ: wisteria. むら: village. Names are words too.' }),
  honmono: w('honmono', 'ほんもの', 'honmono', 'the real thing', { kanji: '本物', note: 'ほん: true, the origin. もの: thing. Its opposite is にせもの, a fake.' }),
  hanko: w('hanko', 'はんこ', 'hanko', 'name seal', { note: 'A small stamp carved with your name, pressed in red ink. Japan signs contracts, deliveries and room-service slips with it. Everyone has their own.' }),
  // ---- Case 3: One Long Thing (counting words)
  fuutou: w('fuutou', 'ふうとう', 'fūtō', 'envelope', { kanji: '封筒', note: 'Money in Japan travels in envelopes, even between friends. Flat, so: ふうとう 2まい.' }),
  houchou: w('houchou', 'ほうちょう', 'hōchō', 'kitchen knife', { kanji: '包丁', note: 'Long, so counted with ほん: ほうちょう 2ほん. Chefs keep the old counting word: 2ちょう.' }),
  hiki: w('hiki', 'ひき', 'hiki', 'counting word: small animals', { kanji: '匹', note: 'Fish, cats, dogs, beetles. いっぴき, にひき, さんびき: the sound shifts.' }),
  hon: w('hon', 'ほん', 'hon', 'counting word: long things', { kanji: '本', note: 'Pencils, bottles, roses, umbrellas, knives, and whole tuna, which are counted like logs. いっぽん, にほん, さんぼん: the sound shifts.' }),
  mai: w('mai', 'まい', 'mai', 'counting word: flat things', { kanji: '枚', note: 'Paper, plates, tickets, shirts, envelopes, slices of fish. 2まい: two flat things.' }),
  motte: w('motte', 'もって', 'motte', 'holding, carrying', { kind: 'phrase', kanji: '持って', note: 'もって いました: was carrying. もって いきました: took (it) along.' }),
  ura: w('ura', 'うら', 'ura', 'the back, behind', { kanji: '裏', note: 'うらの みち: the back alley. The front is おもて.' }),
  maguro: w('maguro', 'まぐろ', 'maguro', 'tuna', { kanji: '鮪', note: 'Sold whole at dawn auctions and counted like logs: まぐろ いっぽん.' }),
  kuro: w('kuro', 'くろ', 'kuro', 'black', { kanji: '黒', note: 'くろい: black (describing something). In names: くろだ, くろさわ, くろき.' }),
  kuroda: w('kuroda', 'くろだ', 'Kuroda', 'Kuroda (a surname)', { kind: 'name', kanji: '黒田', note: 'くろ (black) and た (rice field). Names are words too.' }),
  // ---- Case 4: The Wrong Accent (Osaka dialect)
  aikata: w('aikata', 'あいかた', 'aikata', 'comedy partner', { kanji: '相方', note: 'Your other half in a double act. Comics say they see their あいかた more than their families.' }),
  chau: w('chau', 'ちゃう', 'chau', 'not so, wrong (Osaka)', { note: 'Osaka\'s ちがう. ぼく ちゃう: not me! Twice, ちゃうちゃう, it\'s a firm no.' }),
  gakuya: w('gakuya', 'がくや', 'gakuya', 'dressing room, backstage', { kanji: '楽屋', note: 'がく: music. や: a room or shop. The room where performers wait.' }),
  honma: w('honma', 'ほんま', 'honma', 'really, true (Osaka)', { note: 'Osaka\'s ほんとう. ほんまや: really! ほんまに: truly.' }),
  ya: w('ya', 'や', 'ya', 'is (Osaka sentence glue)', { note: 'Osaka ends a plain sentence with や where Tokyo uses だ: ほんまや, あかんのや. Anyone can learn the words; the glue is what you grew up with.' }),
  akan: w('akan', 'あかん', 'akan', 'no good, not allowed (Osaka)', { note: 'Osaka\'s だめ. You will hear it every five minutes.' }),
  nandeyanen: w('nandeyanen', 'なんでやねん', 'nande ya nen', 'why on earth! (the comeback)', { kind: 'phrase', note: 'The straight man\'s line in Osaka manzai, delivered with a slap of the paper fan. Literally "why is it, then".' }),
  ookini: w('ookini', 'おおきに', 'ōkini', 'thank you (Osaka)', { note: 'Osaka\'s ありがとう. Nothing goes on the end of it.' }),
  da: w('da', 'だ', 'da', 'is (Tokyo sentence glue)', { note: 'The plain "is" of standard Japanese: ほんとうだ. Glued onto Osaka words (ほんまだ), it sounds like an outsider doing an accent.' }),
  // ---- Case 5: The Last Guest (Kyoto)
  okaasan: w('okaasan', 'おかあさん', 'okāsan', 'mother; the owner of a Gion tea house', { kanji: 'お母さん', note: 'In Gion, apprentices and guests call the woman who runs a tea house おかあさん. She is nobody\'s mother, officially.' }),
  ochaya: w('ochaya', 'おちゃや', 'ochaya', 'tea house (Gion)', { kanji: 'お茶屋', note: 'Not a café: a house where geiko and maiko entertain. You can\'t get in unless someone already in introduces you.' }),
  okoshiyasu: w('okoshiyasu', 'おこしやす', 'okoshiyasu', 'welcome (Kyoto)', { kind: 'phrase', note: 'Kyoto\'s soft welcome. また おこしやす: do come again.' }),
  kekkou: w('kekkou', 'けっこう', 'kekkō', 'fine; no thank you', { kanji: '結構', note: 'Fine as in "splendid" (けっこうな おはなし), and fine as in "I\'m fine without" (けっこうです). Offered something, it\'s a no.' }),
  dosu: w('dosu', 'どす', 'dosu', 'is (Kyoto sentence glue)', { note: 'Kyoto\'s polite です. Tokyo です, Osaka や, Kyoto どす. Maiko must learn it.' }),
  bubuzuke: w('bubuzuke', 'ぶぶづけ', 'bubuzuke', 'rice with tea poured over it (Kyoto)', { kanji: 'ぶぶ漬け', note: 'Offered by a Kyoto host late in the evening, it means "it\'s late; you should go home". The right answer is thanks, and goodbye.' }),
  tokei: w('tokei', 'とけい', 'tokei', 'watch, clock', { kanji: '時計', note: 'In Kyoto, ええ とけい してはりますなあ, "what a nice watch", means "look at the time".' }),
  ikezu: w('ikezu', 'いけず', 'ikezu', 'sly, catty (Kyoto)', { note: 'The Kyoto art of saying a nice thing that means a sharp one.' }),
  // ---- Case 6: Three Kinds of Hashi (first kanji)
  hashi_bridge: w('hashi_bridge', 'はし', 'hashi', 'bridge', { kanji: '橋', note: 'The tree 木 on the left: bridges were wood. Said ha-SHI, rising; the next word drops (はしが).' }),
  hashi_edge: w('hashi_edge', 'はし', 'hashi', 'edge, end', { kanji: '端', note: 'On the left, 立: a person standing. You stand at the edge. Said ha-SHI, rising, and the next word stays up. はしっこ: the very end.' }),
  hashi_chop: w('hashi_chop', 'はし', 'hashi', 'chopsticks', { kanji: '箸', note: 'Two bamboo leaves on top, ⺮: chopsticks were bamboo. Said HA-shi, falling. Politely, おはし.' }),
  hikidashi: w('hikidashi', 'ひきだし', 'hikidashi', 'drawer', { kanji: '引き出し', note: 'ひく: pull. だす: bring out. The thing you pull out.' }),
  kakushita: w('kakushita', 'かくした', 'kakushita', 'hid', { kind: 'phrase', kanji: '隠した', note: 'かくす: to hide. かくした: hid. かくれる: to hide yourself.' }),
  tsuuyaku: w('tsuuyaku', 'つうやく', 'tsūyaku', 'interpreter; interpreting', { kanji: '通訳', note: 'つう: pass through. やく: translate. Words pass through the interpreter. Haru\'s job.' }),
  // ---- Case 7: The Sound of Snow
  yuki: w('yuki', 'ゆき', 'yuki', 'snow', { kanji: '雪', note: 'Rain is あめ; snow is ゆき. Hokkaido gets more of it than almost anywhere people live.' }),
  kagi: w('kagi', 'かぎ', 'kagi', 'key; lock', { kanji: '鍵', note: 'One word for the key and the lock. かぎを かける: to lock it.' }),
  kacha: w('kacha', 'カチャ', 'kacha', '(sound) a small click of metal: a key, a latch, a handle', { note: 'Sound words are usually written in katakana. カチャ: small, neat, metal, never glass. Before と it takes a small ッ: カチャッと.' }),
  gashan: w('gashan', 'ガシャン', 'gashan', '(sound) glass breaking; a crash', { note: 'The ガ is the weight, the ン is the last piece landing. Glass, crockery, a dropped tray.' }),
  dosa: w('dosa', 'ドサッ', 'dosa', '(sound) something heavy and soft, landing', { note: 'A sack of rice, a body in a mystery novel, a roof\'s worth of snow. The small ッ is the sudden stop.' }),
  kyukkyu: w('kyukkyu', 'キュッキュッ', 'kyukkyu', '(sound) snow squeaking underfoot', { note: 'Only when snow is colder than about minus ten. Also a finger on clean glass, or new trainers on a gym floor.' }),
  zakuzaku: w('zakuzaku', 'ザクザク', 'zakuzaku', '(sound) snow crunching underfoot', { note: 'Soft or wet snow, on a milder day. Also: digging, or chopping cabbage.' }),
  // untaught: glossed only
  nanika: w('nanika', 'なにか', 'nanika', 'something', { kanji: '何か', taught: false }),
  oyakata: w('oyakata', 'おやかた', 'oyakata', 'master (of a craft)', { kanji: '親方', taught: false }),
  tekagi: w('tekagi', 'てかぎ', 'tekagi', 'hand-hook', { kanji: '手鉤', taught: false }),
  reizouko: w('reizouko', 'れいぞうこ', 'reizōko', 'refrigerator', { kanji: '冷蔵庫', taught: false }),
  gyuunyuu: w('gyuunyuu', 'ぎゅうにゅう', 'gyūnyū', 'milk', { taught: false }),
  hito: w('hito', 'ひと', 'hito', 'person', { kanji: '人', taught: false }),
  imashita: w('imashita', 'いました', 'imashita', 'was (there)', { kind: 'phrase', taught: false }),
  shiranai: w('shiranai', 'しりません', 'shirimasen', "I don't know", { kind: 'phrase', taught: false }),
  sumimasen: w('sumimasen', 'すみません', 'sumimasen', 'excuse me, sorry', { kind: 'phrase', taught: false }),
  orimashita: w('orimashita', 'おりました', 'orimashita', 'was (humble: of yourself)', { kind: 'phrase', taught: false }),
  // ---- The season's own words: a name on a seal, two ways to be sorry, and two words of English by ear
  amagi: w('amagi', 'あまぎ', 'Amagi', 'Amagi (the prosecutor\'s name)', { kind: 'name', note: 'He stamps everything he receives. あ, ま, and ぎ: き with two little marks makes gi.' }),
  gomennasai: w('gomennasai', 'ごめんなさい', 'gomen nasai', "I'm sorry (I did it)", { kind: 'phrase', note: 'For something you did. It asks to be forgiven. Say it about somebody else\'s bad luck, and you\'ve just confessed.' }),
  taihen: w('taihen', 'たいへん', 'taihen', 'hard, tough (for you)', { kanji: '大変', note: 'たいへんでしたね: "that must have been hard." The other sorry. Nobody is to blame in it.' }),
  soorii: w('soorii', 'ソーリー', 'sōrī', '"sorry", in English, by ear', { note: 'Katakana writes down what a foreign word sounds like. Read it aloud, and listen to yourself.' }),
  yua: w('yua', 'ユア', 'yua', '"your", in English, by ear', { note: 'ユ is yu, ア is a. Whose turn is it? ユア ターン.' }),
};

export const TAUGHT = Object.values(WORDS).filter((x) => x.taught).map((x) => x.id);
