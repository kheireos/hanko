// Everyone who speaks: the name on their paper, the kana on their seal, and how they appear.
export interface Speaker {
  name: string;
  /** The name on their seal, in kana. */
  kana: string;
  cls: string;
  blip: number;
  actor?: string; // takes the stage when speaking (character id for "char.<id>.<pose>")
  face?: string; // an ID photo clipped to the slip instead (Ollie, Haru)
}

export const SPEAKERS: Record<string, Speaker> = {
  OLLIE: { name: 'Ollie', kana: 'オリー', cls: 'ollie', blip: 0.85, face: 'face.ollie' },
  HARU: { name: 'Haru', kana: 'はる', cls: 'haru', blip: 1.35, face: 'face.haru' },
  JUDGE: { name: 'Judge Hanamura', kana: 'はなむら', cls: 'judge', blip: 0.7, actor: 'judge' },
  AMAGI: { name: 'Prosecutor Amagi', kana: 'あまぎ', cls: 'amagi', blip: 0.9, actor: 'amagi' },
  BAN: { name: 'Detective Ban', kana: 'ばん', cls: 'ban', blip: 1.0, actor: 'ban' },
  OKADA: { name: 'Ms. Okada (phone)', kana: 'おかだ', cls: 'okada', blip: 1.0 },
  OKADA_HERE: { name: 'Ms. Okada', kana: 'おかだ', cls: 'okada', blip: 1.0, actor: 'okada' },
  MARSH: { name: 'Mr. Marsh (phone)', kana: 'マーシュ', cls: 'marsh', blip: 0.75 },
  LEO: { name: 'Leo Santos', kana: 'レオ', cls: 'leo', blip: 1.05, actor: 'leo' },
  SAKAI: { name: 'Mrs. Sakai', kana: 'さかい', cls: 'witness', blip: 1.2, actor: 'sakai' },
  KANDA: { name: 'Kanda', kana: 'かんだ', cls: 'witness', blip: 0.95, actor: 'kanda' },
  NADIA: { name: 'Nadia Haddad', kana: 'ナディア', cls: 'nadia', blip: 1.1, actor: 'nadia' },
  OKAMI: { name: 'Mrs. Fujimura', kana: 'ふじむら', cls: 'okami', blip: 1.15, actor: 'okami' },
  KOTA: { name: 'Kōta', kana: 'こうた', cls: 'kota', blip: 0.95, actor: 'kota' },
  HOSHI: { name: 'Mr. Hoshi', kana: 'ほし', cls: 'witness', blip: 0.8, actor: 'hoshi' },
  JOY: { name: 'Joy Ramos', kana: 'ジョイ', cls: 'joy', blip: 1.15, actor: 'joy' },
  KINOSHITA: { name: 'Mrs. Kinoshita', kana: 'きのした', cls: 'witness', blip: 1.25, actor: 'kinoshita' },
  KURODA: { name: 'Mr. Kuroda', kana: 'くろだ', cls: 'kuroda', blip: 0.7, actor: 'kuroda' },
  ADE: { name: 'Ade Okafor', kana: 'アデ', cls: 'ade', blip: 1.0, actor: 'ade' },
  NISHI: { name: 'Mr. Nishi', kana: 'にし', cls: 'witness', blip: 1.3, actor: 'nishi' },
  SHIRAISHI: { name: 'Ms. Shiraishi', kana: 'しらいし', cls: 'shiraishi', blip: 1.2, actor: 'shiraishi' },
  KANZAKI: { name: 'Mr. Kanzaki', kana: 'かんざき', cls: 'kanzaki', blip: 0.9, actor: 'kanzaki' },
  SOPHIE: { name: 'Sophie Laurent', kana: 'ソフィー', cls: 'sophie', blip: 1.15, actor: 'sophie' },
  MIO: { name: 'Mio', kana: 'みお', cls: 'mio', blip: 1.35, actor: 'mio' },
  SAKAKI: { name: 'Mr. Sakaki', kana: 'さかき', cls: 'sakaki', blip: 0.85, actor: 'sakaki' },
  LIAM: { name: 'Liam Byrne', kana: 'リアム', cls: 'liam', blip: 0.95, actor: 'liam' },
  HINA: { name: 'Hina', kana: 'ひな', cls: 'hina', blip: 1.5, actor: 'hina' },
  OTA: { name: 'Mr. Ōta', kana: 'おおた', cls: 'ota', blip: 0.9, actor: 'ota' },
  KUZE: { name: 'Det. Kuze', kana: 'くぜ', cls: 'witness', blip: 0.8, actor: 'kuze' },
  KIRISHIMA: { name: 'Mr. Kirishima', kana: 'きりしま', cls: 'kirishima', blip: 1.0 },
  CALLUM: { name: 'Callum Reid', kana: 'カラム', cls: 'callum', blip: 1.0, actor: 'callum' },
  KITANO: { name: 'Mrs. Kitano', kana: 'きたの', cls: 'kitano', blip: 1.15, actor: 'kitano' },
  TSUJI: { name: 'Mr. Tsuji', kana: 'つじ', cls: 'tsuji', blip: 0.9, actor: 'tsuji' },
  ARAI: { name: 'Mr. Arai', kana: 'あらい', cls: 'arai', blip: 1.05, actor: 'arai' },
  BAILIFF: { name: 'Bailiff', kana: 'ていり', cls: 'other', blip: 0.8 },
  GALLERY: { name: 'Gallery', kana: 'みんな', cls: 'other', blip: 1.1 },
};
