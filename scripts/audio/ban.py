"""How Detective Ban says each of her lines. Her voice is VOICEVOX:猫使アル, calm style, chosen by ear.

She is tired and dry: slow, with every phrase drawn out at its end and the last note sinking.
Her testimony is dull on purpose; food is the only thing that wakes her up.
"""
from __future__ import annotations

import haru
from haru import P
from lib import RATE
from voice import post

STYLE = 56
SHIFT = -0.1
SLOW = 0.92
LIVELY = 0.85
TAKES = [(0, 1), (-.02, 1), (.02, 1)]

ACT = {
    'c1.store.042': P('', .95, 0, 1.0, -.5, push={1: .08}),              # reading her notes
    'c1.x1.s1': P('', .95, 0, 1.05, 0),                                  # evidence
    'c1.x1.s2': P('', .93, 0, 1.0, 0),
    'c1.x1.s3': P('', .95, 0, 1.05, 0),
    'c1.x1.s4': P('', .9, -.01, 1.0, 0),
    'c3.shop.036': P('', .8, -.03, 1.1, -1, {1: 1.5}),                   # one dry word
    'c4.th.090': P('', 1.1, .06, 1.6, 1, pause={0: .14}, push={1: .12}),  # food
    'c4.th.043': P('', .82, 0, 1.4, 0, {1: 1.3, 3: 1.5}),
    'c5.och.054': P('', .85, .04, 1.4, -.5),                             # as her landlady
    'c7.lo.091': P('', .8, -.02, 1.0, -2.5, push={1: .06}),              # a confession
}


def act(line_id, text, fix):
    """The engine's query for a line. fix(text, moras) sets the pitch of dialect words."""
    p = ACT[line_id]
    q = post('/audio_query', text=text, speaker=STYLE)
    q.update(speedScale=round(p['speed'] * SLOW, 4), pitchScale=round(p['pitch'] + SHIFT, 3), intonationScale=round(p['lively'] * LIVELY, 4),
             prePhonemeLength=.08, postPhonemeLength=.12, outputSamplingRate=RATE, outputStereo=False)
    phrases = q['accent_phrases']
    ms = [m for ph in phrases for m in ph['moras']]
    fix(text, ms)
    for i, k in p['long'].items():
        ms[i]['vowel_length'] *= k
    for i, s in p['pause'].items():
        phrases[i]['pause_mora']['vowel_length'] = s * p['speed']
    for i, up in p['push'].items():
        haru.push(phrases[i], up)
    if len(ms) > 4:  # shorter words creak if they are stretched or sunk any further
        for ph in phrases:
            ph['moras'][-1]['vowel_length'] *= 1.4
        last = ms[-1]
        last['vowel_length'] *= 1.25
        if last['pitch'] > 0:
            last['pitch'] -= .08
    return {**q, 'parts': [{'q': q, 'loud': p['loud'], 'before': p['before']}]}


def record(q):
    return haru.record(q, STYLE, TAKES)
