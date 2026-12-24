"""How Haru says each of her lines. Her voice is VOICEVOX:満別花丸, chosen by ear.

Its bright style (70) has the liveliest melody but sounds rough at Haru's pitch. So a bright line
takes its melody and timing from style 70 and is spoken by the normal style (69), which is clean.
Each line is recorded five times, almost alike, and the clearest take is kept.
"""
from __future__ import annotations

import io

import numpy as np
from scipy.io import wavfile

import lib
from lib import RATE
from voice import post

STYLE = 69
MELODY = {'bright': 70, 'plain': 69, 'quiet': 69}
SHIFT = -0.12  # this voice is high: brought down to Haru's
TAKES = [(0, 1), (-.02, 1), (.02, 1), (0, .97), (0, 1.03)]  # pitch and speed: too small to notice


def P(mood, speed, pitch, lively, loud, long={}, pause={}, push={}, before=0.0):
    """mood; speed; pitch; liveliness; loudness in dB; longer moras; pauses in seconds after a phrase;
    phrases whose high moras are pushed up; silence before, in seconds."""
    return dict(mood=mood, speed=speed, pitch=pitch, lively=lively, loud=loud, long=long, pause=pause, push=push, before=before)


# One entry for each sentence that is acted on its own.
ACT = {
    'c1.leo.012': [P('bright', 1.1, .05, 1.7, 1, {1: 2.0, 4: 2.6}, {0: .16}, {1: .06})],   # an umpire
    'c1.store.027': [P('bright', 1.0, .04, 1.7, 1, {8: 1.9, 9: 1.5}, {}, {1: .14})],       # despair, over rice
    'c2.open.090': [P('bright', .95, 0, 1.4, 0)],                                           # still in mourning
    'c2.inn.004': [P('plain', .95, 0, 1.15, 0)],                                            # her best manners
    'c2.inn.089': [P('plain', 1.0, .02, 1.2, 0)],                                           # on the phone
    'c2.epi.090': [P('bright', 1.1, .05, 1.7, 1, {1: 2.4})],
    'c3.open.090': [P('bright', 1.0, .02, 1.5, 0)],
    'c3.shop.022': [P('bright', 1.0, .02, 1.4, 0)],
    'c3.epi.090': [P('bright', 1.08, .04, 1.6, .5, {7: 1.2, 9: 1.3}, {}, {1: .1})],        # teasing
    'c4.th.033': [P('bright', 1.05, .02, 1.5, 0, {15: 1.2}, {0: .2}, {1: .05}),             # the fool of the act
                  P('bright', 1.02, .04, 1.6, .5, {}, {}, {0: .08}, .5)],
    'c4.night.703': [P('quiet', .82, -.04, .9, -3, {1: 1.3, 12: 1.6})],                     # remembering
    'c4.epi.011': [P('quiet', .88, 0, 1.2, -1.5)],
    'c5.night.005': [P('plain', .9, .02, 1.3, 0)],                                          # playing the Kyoto host
    'c5.night.008': [P('plain', .9, .02, 1.35, 0)],
    'c5.epi.090': [P('bright', 1.02, .03, 1.5, 0)],
    'c6.open.009': [P('plain', .95, 0, 1.15, 0)],                                           # reading aloud
    'c6.haru.003': [P('plain', .88, 0, 1.15, 0)],                                           # in the dock, for herself
    'c6.haru.004': [P('plain', .88, -.01, 1.15, 0)],
    'c6.haru.005': [P('quiet', .84, -.03, .95, -2, {6: 1.2}), P('plain', .9, .02, 1.35, .5, {}, {0: .3}, {1: .08}, .45)],
    'c6.haru.006': [P('quiet', .85, -.02, 1.05, -1)],
    'c6.haru.012': [P('quiet', .74, -.05, .85, -3.2, {4: 1.4}, before=.35)],                # almost under her breath
    'c6.epi.008': [P('quiet', .88, .01, 1.25, -1.5, {3: 1.2, 7: 1.3}, {0: .28}, before=.25)],
    'c7.epi.091': [P('bright', 1.05, .03, 1.5, 0)],
    'c8.firm.005': [P('plain', .92, -.01, 1.05, -.5)],                                      # reading aloud
    'c8.epi.009': [P('bright', 1.02, 0, 1.5, .5)],                                          # as Grandma
    'c8.epi.014': [P('bright', 1.1, .05, 1.65, 1, {7: 1.2, 9: 1.4}, {}, {1: .12})],         # proud
    'c8.open.004': [P('plain', .92, .12, 1.15, 0)],                                         # nine years younger
}


def act(line_id, text, fix):
    """The engine's queries for a line. fix(text, moras) sets the pitch of はし and of dialect words."""
    said = text.lstrip('…')
    parts = ACT[line_id]
    texts = [said] if len(parts) == 1 else [t + '。' for t in said.split('。') if t]
    assert len(texts) == len(parts), f'{line_id}: {texts}'
    out = []
    for t, p in zip(texts, parts):
        q = post('/audio_query', text=t, speaker=MELODY[p['mood']])
        q.update(speedScale=p['speed'], pitchScale=round(p['pitch'] + SHIFT, 3), intonationScale=round(max(.8, p['lively'] * .8), 3) if p['lively'] > 1 else p['lively'],
                 prePhonemeLength=.08, postPhonemeLength=.12, outputSamplingRate=RATE, outputStereo=False)
        ms = [m for ph in q['accent_phrases'] for m in ph['moras']]
        fix(t, ms)
        for i, k in p['long'].items():
            ms[i]['vowel_length'] *= k
        for i, s in p['pause'].items():
            q['accent_phrases'][i]['pause_mora']['vowel_length'] = s * p['speed']
        for i, up in p['push'].items():
            push(q['accent_phrases'][i], up)
        out.append({'q': q, 'loud': p['loud'], 'before': p['before']})
    return {**out[0]['q'], 'accent_phrases': [ph for o in out for ph in o['q']['accent_phrases']], 'parts': out}


def push(phrase, up):
    """Raise a phrase's high moras, and leave its low ones where they are."""
    part = [m for m in phrase['moras'] if m['pitch'] > 0]
    lo, hi = min(m['pitch'] for m in part), max(m['pitch'] for m in part)
    for m in part:
        m['pitch'] += up * (m['pitch'] - lo) / max(hi - lo, .01)


def clear(x):
    """Clearness of the voiced parts: the middle and the rough fifth, in dB, added up."""
    import parselmouth
    v = parselmouth.Sound(x.astype(np.float64), RATE).to_harmonicity(time_step=.01, minimum_pitch=120).values
    v = v[v > -100]
    return float(np.median(v) + np.percentile(v, 20)) if v.size > 5 else -99.0


def takes(q, style, tries):
    for up, fast in tries:
        _, x = wavfile.read(io.BytesIO(post('/synthesis', {**q, 'pitchScale': q['pitchScale'] + up, 'speedScale': q['speedScale'] * fast}, speaker=style)))
        yield x.astype(np.float32) / 32768


def record(q, style=STYLE, tries=TAKES):
    out = []
    for p in q['parts']:
        x = max(takes(p['q'], style, tries), key=clear)
        x = lib.softclip(x * 10 ** ((-19 + p['loud'] - lib.lufs(x)) / 20), knee_db=-3, ceiling_db=-1.5)
        out += [np.zeros(int(p['before'] * RATE), np.float32), x]
    return np.concatenate(out)
