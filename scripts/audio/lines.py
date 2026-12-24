"""HANKO!'s spoken lines: every Japanese line of the story, voiced by VOICEVOX (free, runs locally).

Each character has a voice in CAST. The text sent to the engine is written with kanji, so that
it picks the right word and accent; what it is about to say is then compared, mora by mora, with
the kana the player reads. Dialect words get their pitch by hand, as in voice.py.

Start the engine first (run.exe from the VOICEVOX engine, port 50021).
Run: python scripts/audio/lines.py            only lines that are new or have changed
     python scripts/audio/lines.py --check    readings only, records nothing
     python scripts/audio/lines.py KUZE c6.x1.s2 ...   these characters or lines again
"""
from __future__ import annotations

import hashlib
import io
import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

import acting
import ban
import haru
import lib
from lib import RATE
from voice import PITCH, moras, post

# Who speaks with which voice: name on the credits, style id, pitch shift, speed, liveliness.
CAST = {
    'HARU': ('満別花丸', haru.STYLE, haru.SHIFT, 0.9, 1.15),  # her usual settings: haru.py acts each line, and voice.py has her words
    'YOUNG_HARU': ('満別花丸', haru.STYLE, 0.0, 0.92, 1.15),
    'BAN': ('猫使アル', ban.STYLE, ban.SHIFT, 0.87, 0.9),  # ban.py acts each line
    'HINA': ('春歌ナナ', 54, 0.03, 0.8, 1.05),
}
CAST.update({who: (name, style, shift, acting.WAYS[way][0], acting.WAYS[way][1]) for who, (name, style, shift, way) in acting.CAST.items()})  # acting.py directs each line
# Ollie stays silent: these voices are native, and his Japanese isn't.
SILENT_WHO = {'OLLIE'}
SILENT = {
    'c8.pg.s1',  # said aloud, the constable's page gives its own answer away: Ollie must say it first
}
WHO = {'c8.open.002': 'CONSTABLE', 'c8.open.004': 'YOUNG_HARU'}  # speakers the narration doesn't name

# English lines with a Japanese sentence in them that somebody says there and then: speaker, words.
# Things that are only written (a note, a sleeve, a sign) stay silent.
QUOTES = {
    'c2.inn.016': ('HOSHI', '電車が参ります。'),
    'c4.open.002': ('KANZAKI', 'ほんまだ、あかん！'),  # heard through the dressing-room door
    'c4.x2.046': ('SHIRAISHI', 'ほんまや。'),
    'c4.epi.003': ('ADE', 'なんでやねん。'),
    'c5.och.033': ('MIO', 'お菓子、いかがですか。'),
    'c5.och.064': ('SAKAKI', 'ええ時計してはりますなあ。'),
    'c5.och.066': ('SAKAKI', '結構なお話。'),
    'c5.night.005': ('HARU', 'ぶぶ漬けでも、どうどす？'),
    'c5.night.008': ('HARU', 'ええ時計してはりますなあ。'),
    'c5.x4.044': ('SAKAKI', '売りまへん。帰っとくれやす。'),
    'c6.open.009': ('HARU', 'お金、橋に隠したよ。'),  # the note as she read it: the bridge
    'c7.open.021': ('CALLUM', '雪。'),
}
MUFFLED = {'c4.open.002'}
ALIAS = {  # the same words, said the same way as in another line
    'c2.court.007': 'c1.court.009', 'c3.court.007': 'c1.court.009', 'c3.x2.s1': 'c3.fl.014', 'c4.court.007': 'c1.court.009', 'c4.why.021': 'c3.knife.013', 'c5.court.006': 'c1.court.009', 'c6.court.006': 'c1.court.009', 'c7.court.006': 'c1.court.009',
}


# Kana to kanji, tried at the start of each word of the line (the longest first).
KANJI = dict(x.split('=') for x in '''
じけん=事件 けんさつがわ=検察側 じゅんび=準備 かんだです=神田です かんださん=神田さん いえ=家 おかね=お金 てんちょう=店長 なぐられ=殴られ
とき=時 じむしつ=事務室 けいさつかん=警察官 けいさつ=警察 でんわ=電話 れいぞうこ=冷蔵庫 ぎゅうにゅう=牛乳 かいに=買いに いきました=行きました あおい=青い
ふくの=服の ひと=人 わたしは=私は わたしの=私の わたしが=私が めで=目で みました=見ました うしろ=後ろ すがた=姿 みて=見て べんごにん=弁護にん つうやく=通訳
まちません=待ちません つづけます=続けます おねがい=お願い よる=夜 ことを=事を ことは=事は はなして=話して ぼく=僕 あめ=雨 しりません=知りません ねて=寝て かさ=傘
まえの=前の まえに=前に まえは=前は まえを=前を ひに=日に わすれ=忘れ きんこ=金庫 むじゅん=矛盾 じゅうでんき=充電器 とりに=取りに かえりました=帰りました きいて=聞いて
いちばん=一番 すきな=好きな つぎ=次 にほんご=日本語 ほんもの=本物 おあずかり=お預かり べんごし=弁護士 おかみ=女将 ふじむら=藤村 むすこ=息子 とうきょう=東京 へや=部屋
おきゃくさま=お客様 まいりました=参りました ちゃわん=茶碗 ごらん=ご覧 あさ=朝 でんしゃ=電車 つかいます=使います つかいません=使いません みせ=店 みせいりぐち=店 ははは=母は つかれて=疲れて
さいばんしょ=裁判所 さいばん=裁判 にもつ=荷物 ぜんぶ=全部 しらべ=調べ かわを=川を かわの=川の かくし=隠し ねだん=値段 もうしわけ=申し訳 おつかれ=お疲れ さかな=魚 はやい=早い
ほうちょう=包丁 おやかた=親方 いのち=命 たのみます=頼みます かみは=紙は まいでは=枚では もって=持って でて=出て うらの=裏の うらから=裏から みちに=道に くろだ=黒田 すいさん=水産 まぐろ=マグロ
いっぽん=一本 にほん=二本 あかるい=明るい ほうへ=方へ しずか=静か ひらたい=平たい もどった=戻った くらくて=暗くて かおは=顔は みえません=見えません はいりました=入りました
かたに=肩に のせて=乗せて おもそう=重そう だれ=誰 よびます=呼びます よばれた=呼ばれた きました=来ました いれました=入れました げんき=元気 かえる=帰る おれの=俺の てかぎ=手鉤
けいじ=刑事 ばん=バン りゅうは=リュウは りゅうさん=リュウさん あいかた=相方 おおさかべん=大阪弁 おおさか=大阪 きのう=昨日 がくや=楽屋 がんばって=頑張って くにに=国に なかで=中で なかを=中を なかでした=中でした
おとが=音が おとを=音を おとも=音も おおきな=大きな こえ=声 げいにん=芸人 いわへん=言わへん かんさい=関西 よこはま=横浜 うまれ=生まれ ぶたい=舞台 そで=袖 もちづき=望月 まちがえ=間違え
たばこ=タバコ すいに=吸いに でたんだ=出たんだ ひじょうかいだん=非常階段 ちかづいて=近づいて うそ=嘘 だいひょう=代表 かんざき=神崎 しょう=翔 びょういん=病院 おかあさん=お母さん だいじょうぶ=大丈夫
なかま=仲間 とけい=時計 おちゃやに=お茶屋に おちゃを=お茶を おちゃ=お茶 のこりました=残りました おさら=お皿 あらいました=洗いました おふろやさん=お風呂屋さん らくご=落語 はなしです=話です こどもを=子供を こども=子供
せめる=責める わたしました=渡しました いっしょ=一緒 でました=出ました でる=出る いいました=言いました たべて=食べて はずした=外した さわって=触って けっこうな=結構な おはなし=お話 べんごでした=弁護でした
おねえちゃん=お姉ちゃん おはし=お箸 ひきだし=引き出し おとうさん=お父さん ばしょ=場所 いっちゃ=言っちゃ かいたの=書いたの ないしょ=内緒 きはった=来はった せいかい=正解 たけ=竹 たってる=立ってる
しょうにん=証人 くぜ=久世 おおた=太田 おのさん=小野さん どろぼう=泥棒 にげ=逃げ いった=行った すわって=座って ひこくにん=被告人 ききます=聞きます さがして=探して しょうこ=証拠 さむかった=寒かった
さむいから=寒いから さむいで=寒いで さむい=寒い かばん=鞄 いりぐち=入口 ところ=所 かぎ=鍵 きょう=今日 ゆき=雪 ときだけ=時だけ あたたかい=暖かい ひは=日は まど=窓 われる=割れる われたん=割れたん
しょうせつ=小説 したに=下に はんにん=犯人 つじ=辻 うえを=上を はしって=走って いきました=行きました いって=行って あさまで=朝まで みずを=水を のみに=飲みに おきました=起きました あるいて=歩いて あしあと=足跡
かいだん=階段 たおれて=倒れて つみを=罪を みとめ=認め ことば=言葉 やくしました=訳しました いけん=意見 よみました=読みました むざい=無罪 いぎ=異議 あまぎ=天城 いうて=言うて いうた=言うた ききました=聞きました
ひきだしに=引き出しに すりかえ=すり替え きて=来て かいて=書いて おもいました=思いました みとったんだ=見とったんだ よくきこえ=よく聞こえ
'''.split())
SAY = {  # whole lines the table can't get right
    'c4.th.033': '昨日、マグロを一本買いました。ポケットに入れました。', 'c6.haru.005': '間違えました。でも、嘘はついていません。',
    'c1.x3.014': '前の日です。たぶん。', 'c1.back.004': 'ふっ。', 'c2.x1.042': '参るは、電車にも使います。', 'c2.x3.050': '川を調べさせます。',
    'c3.shop.036': 'クロ。', 'c3.mk.004': '黒田だ。黒田水産。', 'c3.x1.s3': '何かを2枚、持っていました。', 'c2.price.031': '2860万円。3月。', 'c3.mk.007': 'マグロ一本、2億円！', 'c3.epi.012': '一本。',
    'c4.x1.015': 'はい。ほんまだ、あかん。すぐメモしました。', 'c4.th.090': 'たこ焼き、8匹！', 'c4.th.063': 'たこ焼き？これ、めっちゃうまいんだ！',
    'c6.sh.046': 'お姉ちゃん、橋って読んだの？橋じゃなくて、お箸！', 'c6.night.004': 'ぶー！それは木！橋の橋！', 'c6.night.007': 'じゃあ、橋の橋は？', 'c6.haru.004': 'はしを見て、橋だと思いました。',
    'c6.night.005': 'ぶー！立ってる人！', 'c6.x1.s2': 'メモには、お金、橋に隠したよ、とありました。', 'c6.x2.s5': 'お箸の引き出しなんか、触っていません。',
    'c7.x1.015': 'カチャッ！です！窓です！', 'c7.lo.060': 'ゴゴゴゴ……', 'c7.lo.024': '雪がキュッキュッてなるのは、マイナス10度より寒い時だけ。', 'c7.x3.s4': '足跡がキャビンのドアまであります。',
    'c5.och.030': 'おこしやす……ちゃう、もう来はった……。', 'c5.x2.s3': '出る時、お母さんが、ええ時計してはりますなあ、と言いました。', 'c8.x1.s2': 'おばあさんが階段の下に倒れていました。',
    'c2.x2.s4': '母は疲れています。', 'c2.x4.s3': 'その日まで、本物はずっとうちにありました。', 'c4.epi.090': 'ハリセン持って、病院行ってくる！', 'c4.why.701': 'エス・プランニング。代表は、神崎翔。',
    'c8.open.002': 'なんて言うてんの？', 'c8.epi.009': 'せやから、こけた言うたやろ。', 'c4.night.703': 'もう国に帰らはったんよ。', 'c1.x4.045': 'あ……あ……',
}

# Words whose Osaka or Kyoto pitch is set by hand: the word as heard, high or low for each mora.
DIALECT = {
    'ホンマヤ': PITCH['ya'], 'アカン': PITCH['akan'], 'オオキニ': PITCH['ookini'], 'オコシヤス': PITCH['okoshiyasu'],
    'ソオドス': PITCH['dosu'], 'ナンデヤネン': PITCH['nandeyanen'], 'チャウ': PITCH['chau'], 'ホンマニ': 'HLLL', 'ホンマドス': 'HLLLL',
}
# はし three ways: the pitch of は and し, and of whatever follows. お箸 falls after は.
HARU_HASHI = (0.16, 0.45)
HASHI = {'橋': 'LHL', '端': 'LHH', '箸': 'HLL', 'お箸': 'LHLL'}
KANSAI = {'HARU', 'YOUNG_HARU', 'CONSTABLE', 'ADE', 'NISHI', 'MIO', 'BAN', 'SOPHIE'}
# Kanzaki is not in that list on purpose. He says Osaka words with Tokyo pitch, and that is the case.


def spoken(line):
    """The line as it goes to the engine."""
    if line['id'] in QUOTES:
        return QUOTES[line['id']][1]
    if line['id'] in SAY:
        return SAY[line['id']]
    t = re.sub('[「」『』]', '', line['text'])
    t = re.sub(r'だい(\d)ごう', r'第\1号', t)
    t = re.sub(r'(?<!\d)0じ', 'れい時', t)
    t = re.sub(r'(\d)\s*じ(?=\s|ご|に|は|、|\d|$)', r'\1時', t)
    t = re.sub(r'(\d)(?:ぷん|ふん)', r'\1分', t)
    for a, b in (('まんえん', '万円'), ('おくえん', '億円'), ('ほん', '本'), ('まい', '枚'), ('ちょう', '丁'), ('びき', '匹'), ('ひき', '匹'), ('さい', '歳'), ('ねん', '年'), ('にち', '日'), ('がつ', '月')):
        t = re.sub(r'(\d)' + a, r'\1' + b, t)
    keys = sorted(KANJI, key=len, reverse=True)
    out = []
    for word in t.split(' '):
        for k in keys:
            m = re.match(r'^([、。…！？・]*)' + k, word)
            if m:
                word = m[1] + KANJI[k] + word[m.end():]
                break
        out.append(word)
    return ''.join(out)


HIRA = {chr(c): chr(c + 0x60) for c in range(0x3041, 0x3097)}
VOWEL = {}
for vowel, row in {'ア': 'アカサタナハマヤラワガザダバパャァ', 'イ': 'イキシチニヒミリギジヂビピィ', 'ウ': 'ウクスツヌフムユルグズヅブプュゥヴ', 'エ': 'エケセテネヘメレゲゼデベペェ', 'オ': 'オコソトノホモヨロヲゴゾドボポョォ'}.items():
    VOWEL.update({k: vowel for k in row})


def sounds(kana):
    """Kana as sounds: long vowels written out, so おう and オオ compare equal."""
    out = ''
    for ch in ''.join(HIRA.get(c, c) for c in kana):
        prev = VOWEL.get(out[-1:], '')
        if ch == 'ー':
            ch = prev
        elif (ch == 'ウ' and prev == 'オ') or (ch == 'イ' and prev == 'エ'):
            ch = prev
        if ch in VOWEL or ch in 'ンッ':
            out += {'ヅ': 'ズ', 'ヂ': 'ジ', 'ヲ': 'オ'}.get(ch, ch)
    return out


def expected(line):
    """What the player reads, as sounds. Particles are written は and へ but said わ and え."""
    t = re.sub('[「」『』]', '', line['text']).replace('橋', 'はし').replace('端', 'はし').replace('箸', 'はし')
    words = []
    for w in re.split(r'\s', t):
        w = re.sub(r'(?<=.)は(?=[、。！？…]|$)|^は$', 'わ', w)
        w = re.sub(r'(?<=.)へ(?=[、。！？…]*$)', 'え', w)
        w = re.sub(r'では(?=\s|$|、)', 'でわ', w).replace('それは', 'それわ')
        words.append(w)
    return sounds(''.join(words))


def set_hashi(text, ms, lift=0.0, step=0.24):
    """Bridge, edge and chopsticks each keep their own pitch: the case turns on it."""
    at = 0
    said = [m['text'] for m in ms]
    for k in re.findall('お箸|橋|端|箸|(?:^|(?<=[、。]))はし(?=[をがでにの])', text):
        kana = ['オ', 'ハ', 'シ'] if k == 'お箸' else ['ハ', 'シ']
        i = next(i for i in range(at, len(said)) if said[i:i + len(kana)] == kana)
        at = i + len(kana)
        if k == 'はし':  # written without its kanji: nobody says which one it is
            continue
        part = ms[i:i + len(kana) + 1]
        for m in part[:len(kana)]:
            if m['pitch'] == 0:  # a whispered し can't carry a pitch
                m['vowel'], m['pitch'] = m['vowel'].lower(), 1.0
        high = max([m['pitch'] for m in part if m['pitch'] > 1] or [5.4]) + lift
        for m, hl in zip(part, HASHI[k]):
            if m['pitch'] > 0:
                m['pitch'] = high if hl == 'H' else high - step


def query_for(line):
    who = QUOTES[line['id']][0] if line['id'] in QUOTES else WHO.get(line['id'], line['who'])
    name, style, pitch, speed, lively = CAST[who]
    text = spoken(line)
    meta = {'who': who, 'voice': name, 'style': style, 'say': text}
    if line['id'] in haru.ACT:
        return meta, haru.act(line['id'], text, lambda t, ms: set_pitch_by_hand(who, t, ms))
    if line['id'] in ban.ACT:
        return meta, ban.act(line['id'], text, lambda t, ms: set_pitch_by_hand(who, t, ms))
    if who in acting.CAST:
        k = line['id'] if line['id'] in acting.ACT else ALIAS.get(line['id'])
        assert k, f"{line['id']}: say how this line is spoken, in acting.py"
        meta['style'], q = acting.act(k, who, text, lambda t, ms: set_pitch_by_hand(who, t, ms))
        return meta, q
    assert who not in ('HARU', 'BAN'), f"{line['id']}: say how this line is spoken, in {who.lower()}.py"
    q = post('/audio_query', text=text, speaker=style)
    q.update(speedScale=speed, pitchScale=pitch, intonationScale=lively, prePhonemeLength=0.08, postPhonemeLength=0.12, outputSamplingRate=RATE, outputStereo=False)
    set_pitch_by_hand(who, text, [m for ph in q['accent_phrases'] for m in ph['moras']])
    return meta, q


def set_pitch_by_hand(who, text, ms):
    # Haru's voice has no lower notes to fall to, so her high ones go up.
    set_hashi(text, ms, *(HARU_HASHI if who == 'HARU' else ()))
    if who in KANSAI:
        said = [m['text'] for m in ms]
        for word, pattern in DIALECT.items():
            n = len(pattern)
            for i in range(len(said) - n + 1):
                if ''.join(said[i:i + n]) != word:
                    continue
                voiced = [m['pitch'] for m in ms[i:i + n] if m['pitch'] > 1]
                if not voiced:
                    continue
                high = max(voiced)
                for m, hl in zip(ms[i:i + n], pattern):
                    if m['pitch'] > 0:
                        m['pitch'] = high if hl == 'H' else high - 0.24


def muffle(x):
    x = sosfilt(butter(4, 520, 'low', fs=RATE, output='sos'), x).astype(np.float32)
    return x * 10 ** ((-26.0 - lib.lufs(x)) / 20)


def rows(d):
    """JSON with one entry on each line, so a changed line is one line in a diff."""
    return '{\n' + ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in d.items()) + '\n}\n'


def document(new):
    """docs/voice-lines.md: everything needed to record a line again, here or with another voice."""
    out = [
        '# Spoken lines', '',
        'Made by `scripts/audio/lines.py` with VOICEVOX engine 0.26.2. This page is written by the script: change the script, not the page.',
        'Every voice needs its credit wherever the game is shown ("VOICEVOX:name", in the Credits panel).', '',
        '## Voices', '', '| Speaker | Voice | Style id | Pitch | Speed | Intonation |', '| --- | --- | --- | --- | --- | --- |',
    ]
    used = {v['who'] for v in new.values()}
    out += [f'| {who} | VOICEVOX:{c[0]} | {c[1]} | {c[2]:+.2f} | {c[3]} | {c[4]} |' for who, c in CAST.items() if who in used]
    out += ['', '## Lines', '', '"Said as" is the text given to the engine: kanji help it choose the right word and accent. A style id is shown where the line leaves its speaker\'s usual one.', '',
            '| Line | Speaker | On screen | Said as | Style | Recording |', '| --- | --- | --- | --- | --- | --- |']
    for k, v in new.items():
        style = '' if v['style'] == CAST[v['who']][1] else v['style']
        out.append(f"| {k} | {v['who']} | {v['text']} | {v['say']} | {style} | {v['file']}.mp3 ({v['seconds']} s) |")
    return '\n'.join(out) + '\n'


def main(args):
    check = '--check' in args
    only = {a for a in args if not a.startswith('--')}
    root = lib.ROOT
    lines = json.loads(subprocess.run(['node', str(root / 'scripts/audio/list-lines.mjs')], capture_output=True, check=True).stdout)
    lines = [l for l in lines if l['id'] in QUOTES or (l['japanese'] and l['who'] not in SILENT_WHO and l['id'] not in SILENT)]
    missing = set(QUOTES) - {l['id'] for l in lines}
    assert not missing, f'no such line: {missing}'
    index = root / 'scripts' / 'audio' / 'lines.json'
    old = json.loads(index.read_text(encoding='utf8')) if index.exists() else {}
    odd = []
    with ThreadPoolExecutor(4) as pool:
        plans = list(pool.map(query_for, lines))
    for l, (meta, q) in zip(lines, plans):
        said = ''.join(m['text'] for m in moras(q))
        number = re.search(r'\d', l['text'])
        if l['id'] not in QUOTES and (number or sounds(said) != expected(l)):
            odd.append(('number' if number else 'DIFFERS', l['id'], l['text'], said))

    new = {}
    todo = []
    first = {}  # the same words said the same way are recorded once
    for l, (meta, q) in zip(lines, plans):
        made = json.dumps([meta['say'], l['id'] in MUFFLED, q['accent_phrases'], q['speedScale'], q['pitchScale'], q['intonationScale'], meta['style']] + [[p['q']['speedScale'], p['q']['pitchScale'], p['q']['intonationScale'], p['loud'], p['before']] for p in q.get('parts', [])], ensure_ascii=False)
        key = hashlib.sha1(made.encode()).hexdigest()[:10]
        name = first.setdefault(key, l['id'])
        new[l['id']] = {'file': name, 'text': l['text'], 'who': meta['who'], 'voice': meta['voice'], 'style': meta['style'], 'say': meta['say'], 'key': key}
        before = old.get(l['id'], {})
        if name != l['id']:
            continue
        if before.get('key') == key and (lib.ASSETS / f'voice/lines/{name}.mp3').exists() and not only & {l['id'], meta['who']}:
            new[l['id']]['seconds'] = before['seconds']
        else:
            todo.append((l['id'], meta['style'], q))

    def record(job):
        name, style, q = job
        if 'parts' in q:
            x = acting.record(q, style) if new[name]['who'] in acting.CAST else (ban if name in ban.ACT else haru).record(q)
            if name in MUFFLED:
                x = muffle(x)
            lib.encode(x, f'voice/lines/{name}.mp3', '128k')
            return name, round(len(x) / RATE, 2)
        _, x = wavfile.read(io.BytesIO(post('/synthesis', q, speaker=style)))
        x = x.astype(np.float32) / 32768.0
        if name in MUFFLED:
            x = muffle(x)
        # A few voices have sharp peaks: bend those, so that every line is equally loud.
        gain = (-26.0 if name in MUFFLED else -19.0) - lib.lufs(x)
        x = lib.softclip(x * 10 ** (gain / 20), knee_db=-7.0, ceiling_db=-1.5)
        lib.encode(x, f'voice/lines/{name}.mp3', '64k')
        return name, round(len(x) / RATE, 2)

    if not check:
        with ThreadPoolExecutor(4) as pool:
            for name, seconds in pool.map(record, todo):
                new[name]['seconds'] = seconds
        for v in new.values():
            v.setdefault('seconds', new[v['file']]['seconds'])
    for o in odd:
        print(' | '.join(o))
    if check:
        print(len(lines), 'lines;', sum(o[0] == 'DIFFERS' for o in odd), 'differ')
        return
    for f in (lib.ASSETS / 'voice' / 'lines').glob('*.mp3'):
        if f.stem not in {v['file'] for v in new.values()}:
            f.unlink()  # a line that was cut from the story
    index.write_text(rows(new), encoding='utf8', newline='\n')
    # The game only needs to know which file speaks which line.
    (root / 'src' / 'voice-lines.json').write_text(rows({k: v['file'] for k, v in new.items()}), encoding='utf8', newline='\n')
    (root / 'docs' / 'voice-lines.md').write_text(document(new), encoding='utf8', newline='\n')
    total = sum(v['seconds'] for k, v in new.items() if v['file'] == k)
    print(f'{len(new)} lines, {len(first)} recordings ({len(todo)} new), {total / 60:.1f} minutes, voices: ' + '、'.join(sorted({v["voice"] for v in new.values()})))


if __name__ == '__main__':
    main(sys.argv[1:])
