"""How the cast says its lines. Haru and Detective Ban have files of their own, haru.py and ban.py.

Each voice and way of speaking was chosen by ear, out of five or more. On top of that, every line has
its own direction: a line is spoken as WAYS says, changed by what ACT says.
"""
from __future__ import annotations

import io

import numpy as np
from scipy.io import wavfile

import lib
from haru import push
from lib import RATE
from voice import post

# The voice, its style, pitch shift, and way of speaking.
CAST = {
    'JUDGE': ('麒ヶ島宗麟', 53, -.05, 'grave'),  # slow and weighty
    'AMAGI': ('黒沢冴白', 100, -.08, 'smooth'),  # elegant and silky
    'KANDA': ('玄野武宏', 11, .06, 'nervous'),  # ordinary and restless
    'NADIA': ('中部つるぎ', 94, 0, 'crisp'),  # cool and firm
    'OKAMI': ('九州そら', 16, -.04, 'smooth'),  # polished and gracious
    'HOSHI': ('ちび式じい', 42, -.01, 'lively'),  # a little old man, bright as a button
    'KOTA': ('黒沢冴白', 100, 0, 'smooth'),  # a charmer
    'JOY': ('ブイブイ・コバコ', 127, 0, 'lively'),  # quirky and bright
    'KINOSHITA': ('東北イタコ', 109, 0, 'sweet'),  # motherly
    'KANZAKI': ('黒沢冴白', 100, -.02, 'rough'),  # loud and smug
    'NISHI': ('白上虎太郎', 12, .04, 'nervous'),  # a nervous teenager
    'SHIRAISHI': ('中部つるぎ', 94, -.03, 'crisp'),  # strict manager
    'SOPHIE': ('九州そら', 15, -.06, 'smooth'),  # airy and elegant
    'MIO': ('雨晴はう', 10, 0, 'nervous'),  # full of energy
    'SAKAKI': ('†聖騎士 紅桜†', 51, -.15, 'grand'),  # pompous
    'OTA': ('麒ヶ島宗麟', 53, .03, 'lively'),  # the neighbourhood uncle
    'KUZE': ('青山龍星', 13, .06, 'grave'),  # heavy and slow
    'KIRISHIMA': ('離途', 101, 0, 'cold'),  # transparent, no feeling at all
    'CALLUM': ('†聖騎士 紅桜†', 51, -.12, 'lively'),  # outdoorsy and big
    'ARAI': ('麒ヶ島宗麟', 53, -.03, 'grand'),  # old-fashioned radio play
    'TSUJI': ('白上虎太郎', 12, .01, 'nervous'),  # jumpy
    'CONSTABLE': ('青山龍星', 13, .03, 'warm'),  # heavy, not unkind; the judge has the old man's voice
    'SAKAI': ('九州そら', 16, -.13, 'frail'),  # gentle, a little breathless
    'ADE': ('麒ヶ島宗麟', 53, .02, 'lively'),  # seasoned entertainer
    'KITANO': ('No.7', 31, -.06, 'warm'),  # warm storyteller
    'KURODA': ('青山龍星', 82, .04, 'rough'),  # barrel-chested and gruff
}
# A longer throat than the voice's own (below 1): a bigger man, at the same pitch.
BODY = {'KURODA': .88}
# speed, liveliness, length of each phrase's last mora, how far the last note sinks, pauses, loudness, push on the high notes, tremble
WAYS = {
    'crisp':   (1.05, 1.0, .88, 0, .85, 0, 0, 0),
    'cold':    (.98, .65, .92, 0, 1.1, 0, 0, 0),
    'grave':   (.86, .95, 1.15, .04, 1.4, 0, 0, 0),
    'lazy':    (.9, .9, 1.35, .06, 1.2, 0, 0, 0),
    'quiet':   (.88, .85, 1.1, .02, 1.3, -1.5, 0, 0),
    'smooth':  (.93, 1.2, 1.2, 0, 1.1, 0, 0, 0),
    'warm':    (.95, 1.3, 1.12, 0, 1.0, 0, .03, 0),
    'sweet':   (1.0, 1.4, 1.1, 0, 1.0, 0, .04, 0),
    'lively':  (1.08, 1.5, 1.0, 0, .85, .5, .08, 0),
    'grand':   (.93, 1.55, 1.25, 0, 1.2, .5, .1, 0),
    'rough':   (1.03, 1.3, .85, .03, .85, .5, .04, 0),
    'nervous': (1.13, 1.25, .92, 0, .8, 0, .03, .012),
    'frail':   (.82, .95, 1.25, .03, 1.3, -.5, 0, .02),
}
# Other styles of the same speaker, for the lines where the mood changes.
MOODS = {
    '白上虎太郎': {'happy': 32, 'scared': 33, 'angry': 34, 'cry': 35},
    '玄野武宏': {'happy': 39, 'angry': 40, 'sad': 41},
    '青山龍星': {'hot': 81, 'angry': 82, 'happy': 83, 'soft': 84, 'sad': 85},
    '離途': {'sad': 101},
    'ずんだもん': {'sad': 76},
    '中国うさぎ': {'scared': 63},
}
PACE = {57: .72, 15: 1.55, 51: .85, 40: .85}  # styles that are far quicker or slower than the rest

# speed, pitch, liveliness, loudness in dB, and a mood for some
ACT = {
    # JUDGE
    'c1.court.701': (.95, 0, 1.1, .5),
    'c1.x3.001': (1, .01, 1.25, 0),
    'c1.x3.022': (.95, 0, 1.15, 0),
    'c1.x3.023': (.92, -.01, 1.3, 0),
    'c2.court.701': (.95, 0, 1.1, .5),
    'c3.court.701': (.95, 0, 1.1, .5),
    'c4.court.701': (.95, 0, 1.1, .5),
    'c5.court.701': (.95, 0, 1.1, .5),
    'c6.court.701': (.93, -.01, 1.1, .3),
    'c7.court.701': (.95, 0, 1.1, .5),
    'c8.court.001': (.88, -.02, 1.1, 0),
    'c8.call.006': (.88, -.02, 1.1, -1.5),
    # AMAGI
    'c1.court.009': (1, 0, 1, 0),
    'c1.court.012': (1, 0, 1, 0),
    'c1.x1.044': (1, 0, 1, 0),
    'c1.back.004': (.95, 0, 1.3, -1),
    'c1.who.012': (.95, -.01, 1, 0),
    'c1.x3.004': (.97, 0, 1.05, 0),
    'c1.epi.005': (.97, .02, 1.25, 0),
    'c2.x1.042': (1, .01, 1.15, 0),
    'c2.x3.044': (1, 0, 1, 0),
    'c2.x3.050': (.98, 0, 1.05, 0),
    'c2.price.030': (.88, -.02, .95, -1),
    'c2.price.031': (.9, -.01, 1, -.5),
    'c2.epi.009': (.93, 0, 1.1, -.5),
    'c3.x1.043': (.95, .01, 1.15, 0),
    'c3.what.012': (.92, -.01, 1.1, 0),
    'c3.x2.043': (1.03, .02, 1.3, .3),
    'c3.x2.047': (.92, -.01, 1, -.5),
    'c3.knife.013': (.95, 0, 1.1, 0),
    'c3.epi.013': (.86, -.02, 1.05, -1.5),
    'c4.x1.045': (1, .01, 1.15, 0),
    'c4.x2.043': (.93, -.01, 1, 0),
    'c4.why.701': (.93, -.01, 1, 0),
    'c4.epi.007': (.92, .02, 1.3, -.5),
    'c5.x1.051': (1, .01, 1.1, 0),
    'c5.who.008': (.9, -.01, 1.1, -1),
    'c5.epi.008': (.92, .01, 1.15, -.5),
    'c6.court.007': (1, 0, 1, 0),
    'c6.x1.046': (1, 0, 1, 0),
    'c6.x2.047': (.92, -.01, 1, 0),
    'c6.haru.007': (.95, 0, 1, 0),
    'c6.haru.013': (.95, .01, 1.2, 0),
    'c7.x1.048': (.88, -.01, 1, -.5),
    'c7.key.013': (.9, -.01, 1, 0),
    'c7.x3.045': (.88, -.01, 1, -.5),
    'c7.epi.011': (.9, .01, 1.15, -.5),
    'c8.court.004': (.85, -.03, .95, -1),
    'c8.x1.s1': (.95, -.01, .95, 0),
    'c8.x1.s2': (.93, -.02, .95, 0),
    'c8.x1.s3': (.9, -.02, 1, 0),
    'c8.x1.s4': (.88, -.02, .95, -1),
    'c8.x1.s5': (.88, -.02, .95, 0),
    'c8.x1.043': (.85, -.03, .9, -1.5),
    'c8.x.046': (.88, -.01, 1.05, 0),
    'c8.x.042': (.82, -.03, 1, -1.5),
    'c8.epi.001': (.8, -.03, 1, -2.5),
    # KANDA
    'c1.x3.003': (1.03, .02, 1.25, 0),
    'c1.x3.s1': (1, .01, 1.15, 0),
    'c1.x3.s2': (1.05, .03, 1.3, 0),
    'c1.x3.s3': (1, 0, 1.15, 0),
    'c1.x3.s4': (.97, -.01, 1.15, 0),
    'c1.x3.s5': (1, .01, 1.15, 0),
    'c1.x3.012': (.95, 0, 1.1, 0),
    'c1.x3.013': (1.03, .02, 1.2, 0),
    'c1.x3.014': (1, .01, 1.2, -.5),
    'c1.x3.015': (1, 0, 1.2, 0),
    'c1.x3.016': (1.03, .02, 1.25, 0),
    'c1.x3.045': (1.08, .03, 1.2, 0, 'scared'),
    'c1.x4.s1': (.95, 0, 1.1, 0),
    'c1.x4.s2': (.97, .01, 1.15, 0),
    'c1.x4.s3': (1, .01, 1.15, 0),
    'c1.x4.s4': (1.05, .03, 1.25, .3),
    'c1.x4.045': (.85, .02, 1.1, -.5),
    'c1.x4.046': (.88, 0, 1.1, -.5, 'cry'),
    # NADIA
    'c2.open.020': (.97, 0, 1.15, 0),
    # OKAMI
    'c2.inn.001': (.98, .03, 1.3, 0),
    'c2.inn.110': (.98, .01, 1.15, 0),
    'c2.inn.014': (.95, 0, 1.1, 0),
    'c2.inn.044': (.97, .01, 1.15, 0),
    'c2.kiri.003': (.97, 0, 1.1, 0),
    'c2.kiri.007': (.97, 0, 1.05, 0),
    'c2.x1.s1': (1, 0, 1.05, 0),
    'c2.x1.s2': (1, 0, 1.05, 0),
    'c2.x1.s3': (1, 0, 1.05, 0),
    'c2.x1.s4': (1, 0, 1.05, 0),
    'c2.x1.s5': (.93, -.01, 1.05, 0),
    'c2.x1.050': (.85, -.03, .95, -2),
    'c2.price.022': (.88, -.02, 1, -1),
    'c2.price.025': (.88, -.02, 1.1, -1),
    # HOSHI
    'c2.inn.006': (1, .05, 1.5, 1),
    'c2.inn.016': (.95, 0, 1.2, 0),
    'c2.x1.043': (1.02, .05, 1.5, 1),
    'c2.x2.011': (1.05, .04, 1.4, .5),
    # KOTA
    'c2.x2.s1': (1, .01, 1.15, 0),
    'c2.x2.s2': (1, .01, 1.15, 0),
    'c2.x2.s3': (1, 0, 1.1, 0),
    'c2.x2.s4': (.93, -.01, 1.1, -.5),
    'c2.x3.s1': (1, 0, 1.1, 0),
    'c2.x3.s2': (1.03, .02, 1.25, 0),
    'c2.x3.s3': (1, .01, 1.2, 0),
    'c2.x3.s4': (1.03, .02, 1.3, 0),
    'c2.x3.s5': (1, .01, 1.2, 0),
    'c2.x3.048': (1.08, .05, 1.4, .5, 'angry'),
    'c2.x4.s1': (1.03, .02, 1.25, .3),
    'c2.x4.s2': (1, .01, 1.2, 0),
    'c2.x4.s3': (1, .01, 1.15, 0),
    'c2.x4.s4': (1.05, .03, 1.3, 0),
    'c2.price.015': (.82, -.02, .9, -2, 'sad'),
    'c2.price.016': (.82, -.03, .95, -2),
    'c2.price.090': (.85, -.02, 1, -1.5, 'sad'),
    # JOY
    'c3.open.701': (.95, 0, 1.2, 0),
    'c3.open.018': (.93, -.01, 1.2, 0),
    'c3.epi.004': (1, .04, 1.5, .5),
    'c3.epi.012': (.95, .02, 1.35, 0),
    # KINOSHITA
    'c3.fl.020': (.97, .01, 1.25, 0),
    'c3.fl.001': (1, .02, 1.25, 0),
    'c3.fl.006': (.98, .01, 1.2, 0),
    'c3.fl.010': (1.05, .02, 1.2, 0),
    'c3.fl.014': (.97, -.01, 1.15, -.5),
    'c3.x1.s1': (1, .01, 1.15, 0),
    'c3.x1.s2': (1, .01, 1.2, 0),
    'c3.x1.s3': (1, .01, 1.15, 0),
    'c3.x1.s4': (1, 0, 1.1, 0),
    'c3.x1.s5': (.95, -.01, 1.1, -.3),
    'c3.x1.015': (.9, 0, 1.2, -1),
    'c3.x1.044': (1.05, .05, 1.45, .5),
    'c3.x2.s2': (.95, -.01, 1.1, 0),
    'c3.x2.s3': (1, .01, 1.15, 0),
    'c3.x2.s4': (1, 0, 1.1, 0),
    'c3.x2.s5': (1, .01, 1.15, 0),
    'c3.x2.015': (.97, .01, 1.25, 0),
    'c3.epi.010': (1.03, .06, 1.6, 1),
    # KANZAKI
    'c4.open.002': (1.05, .05, 1.45, 1),
    'c4.th.060': (1.03, .04, 1.45, .5),
    'c4.th.063': (1.05, .03, 1.45, .5),
    'c4.x2.044': (1.03, .04, 1.4, .5),
    'c4.x3.s1': (1, 0, 1.2, 0),
    'c4.x3.s2': (1, 0, 1.2, 0),
    'c4.x3.s3': (1, .01, 1.25, 0),
    'c4.x3.s4': (1, .01, 1.2, 0),
    'c4.x3.s5': (1.03, .02, 1.3, .3),
    'c4.x4.s1': (.97, 0, 1.15, 0),
    'c4.x4.s2': (1, 0, 1.2, 0),
    'c4.x4.s3': (1.03, .02, 1.25, .3),
    'c4.x4.s4': (1.08, .06, 1.45, 1, 'angry'),
    'c4.x4.s5': (1.03, .03, 1.3, .5),
    'c4.why.013': (.82, -.02, .95, -1.5),
    'c4.why.014': (.8, -.03, .85, -2, 'sad'),
    # NISHI
    'c4.th.050': (1, .02, 1.3, 0),
    'c4.th.052': (1.08, .02, 1.3, 0),
    'c4.x1.s1': (1, 0, 1.15, 0),
    'c4.x1.s2': (1.03, .02, 1.3, 0),
    'c4.x1.s3': (1.03, .03, 1.35, 0),
    'c4.x1.s4': (1, .01, 1.2, 0),
    'c4.x1.s5': (1, 0, 1.1, 0),
    'c4.x1.015': (1.05, .01, 1.2, 0),
    'c4.x1.044': (.88, 0, 1.2, -1),
    # SHIRAISHI
    'c4.x2.s1': (1, 0, 1.15, 0),
    'c4.x2.s2': (1, 0, 1.2, 0),
    'c4.x2.s3': (1, 0, 1.1, 0),
    'c4.x2.s4': (1, 0, 1.15, 0),
    'c4.x2.s5': (1.02, .01, 1.1, 0),
    'c4.x2.046': (.95, .02, 1.45, 0),
    # SOPHIE
    'c5.open.007': (.93, .01, 1.2, -1),
    'c5.x4.707': (.9, .01, 1.25, -1),
    'c5.epi.003': (.97, .03, 1.4, 0),
    # MIO
    'c5.och.001': (.97, .02, 1.3, 0),
    'c5.och.030': (1.05, .02, 1.35, 0),
    'c5.och.033': (.97, .01, 1.25, 0),
    'c5.och.038': (1, 0, 1.2, 0),
    'c5.och.042': (.97, .01, 1.2, 0),
    'c5.x1.s1': (1, 0, 1.1, 0),
    'c5.x1.s2': (.97, 0, 1.15, 0),
    'c5.x1.s3': (1, .01, 1.15, 0),
    'c5.x1.s4': (1.02, .01, 1.1, 0),
    'c5.x1.s5': (1, 0, 1.1, 0),
    'c5.x1.043': (.88, .01, 1.35, -1),
    'c5.who.003': (.88, .01, 1.15, -1),
    'c5.who.005': (1.05, .04, 1.4, .5),
    'c5.who.007': (.93, 0, 1.1, -.5),
    'c5.x4.704': (.85, -.01, 1.1, -1.5),
    'c5.epi.006': (1.03, .04, 1.5, .5),
    # SAKAKI
    'c5.och.062': (1.03, .04, 1.5, .5),
    'c5.och.064': (.95, .01, 1.35, 0),
    'c5.och.066': (.95, .01, 1.35, 0),
    'c5.x2.s1': (1, 0, 1.15, 0),
    'c5.x2.s2': (1, 0, 1.1, 0),
    'c5.x2.s3': (1, .01, 1.2, 0),
    'c5.x2.s4': (.97, .01, 1.35, 0),
    'c5.x2.s5': (1, 0, 1.15, 0),
    'c5.x2.053': (1.08, .05, 1.45, .5, 'angry'),
    'c5.x4.s1': (1, 0, 1.1, 0),
    'c5.x4.s2': (1, .02, 1.3, .3),
    'c5.x4.s3': (1, 0, 1.2, 0),
    'c5.x4.s4': (1.03, .02, 1.25, .3),
    'c5.x4.s5': (1.03, .02, 1.2, 0),
    'c5.x4.044': (.82, -.03, .95, -2, 'sad'),
    # OTA
    'c6.sh.062': (.95, 0, 1.15, 0),
    'c6.x2.001': (1.05, .04, 1.45, 1),
    'c6.x2.s1': (1, .01, 1.15, 0),
    'c6.x2.s2': (1.02, .02, 1.2, 0),
    'c6.x2.s3': (1, 0, 1.15, 0),
    'c6.x2.s4': (.98, 0, 1.15, 0),
    'c6.x2.s5': (1.08, .04, 1.35, 0),
    'c6.x3.s1': (1, 0, 1.1, 0),
    'c6.x3.s2': (1.05, .02, 1.25, 0),
    'c6.x3.s3': (1.05, .02, 1.25, 0),
    'c6.x3.s4': (1, 0, 1.1, 0),
    'c6.x3.s5': (1, 0, 1.15, 0),
    'c6.x3.043': (.8, -.03, .9, -2, 'sad'),
    # KUZE
    'c6.x1.001': (.95, -.01, 1.05, 0),
    'c6.x1.s1': (.97, 0, 1, 0),
    'c6.x1.s2': (.97, 0, 1, 0),
    'c6.x1.s3': (.97, 0, 1.05, 0),
    'c6.x1.s4': (.97, 0, 1, 0),
    'c6.x1.s5': (.92, -.01, 1.15, .3),
    'c6.x1.044': (.85, -.02, 1, -1.5),
    # KIRISHIMA
    'c8.x2.s1': (.97, 0, 1, 0),
    'c8.x2.s2': (.95, 0, 1, 0),
    'c8.x2.s3': (.92, 0, 1.05, 0),
    'c8.x2.s4': (.88, -.01, 1, -.5),
    'c8.x2.s5': (.82, -.02, .95, -2),
    'c8.x2.047': (.85, -.02, .95, -1.5),
    # CALLUM
    'c7.open.021': (.92, .02, 1.3, 0),
    'c7.open.024': (1, 0, 1.15, 0),
    'c7.epi.004': (1.07, .05, 1.55, 1, 'happy'),
    # ARAI
    'c7.lo.060': (.85, -.02, 1.3, 0),
    'c7.lo.063': (.98, .03, 1.5, .5, 'hot'),
    'c7.x1.s1': (.95, -.01, 1.2, 0),
    'c7.x1.s2': (1, 0, 1.15, 0),
    'c7.x1.s3': (1.05, .04, 1.45, .5),
    'c7.x1.s4': (1.03, .02, 1.35, .3),
    'c7.x1.s5': (.88, -.02, 1.1, -.5),
    'c7.x1.015': (1.08, .05, 1.5, 1),
    'c7.x1.042': (.82, -.02, 1, -2),
    'c7.x1.043': (.88, -.02, 1.15, -1),
    # TSUJI
    'c7.x2.s1': (1, .01, 1.15, 0),
    'c7.x2.s2': (1, .01, 1.15, 0),
    'c7.x2.s3': (1.03, .03, 1.35, 0),
    'c7.x2.s4': (1, .01, 1.15, 0),
    'c7.x2.s5': (1, 0, 1.1, 0),
    'c7.x2.015': (1.05, .04, 1.4, 0),
    'c7.x3.s1': (1, .01, 1.1, 0),
    'c7.x3.s2': (1.03, .02, 1.2, 0),
    'c7.x3.s3': (1.03, .02, 1.2, 0),
    'c7.x3.s4': (1.05, .03, 1.25, 0),
    'c7.x3.s5': (1.08, .02, 1.2, 0, 'scared'),
    'c7.boots.014': (.82, -.01, 1, -2, 'scared'),
    # CONSTABLE
    'c8.open.002': (1, .02, 1.35, 0),
    # SAKAI
    'c1.x2.s1': (1, 0, 1, 0),
    'c1.x2.s2': (1, 0, 1.1, 0),
    'c1.x2.s3': (1.05, .03, 1.3, 0),
    'c1.x2.s4': (.97, .01, 1.15, 0),
    'c1.x2.s5': (.98, .02, 1.35, .5),
    'c1.x2.043': (.88, -.03, .9, -1.5),
    # ADE
    'c4.open.008': (.97, 0, 1.2, 0),
    'c4.open.014': (1.08, .06, 1.5, 1),
    'c4.open.016': (.93, .01, 1.35, -.5),
    'c4.open.023': (.95, .01, 1.35, 0),
    'c4.x1.042': (.92, 0, 1.35, -.5),
    'c4.epi.003': (1.08, .04, 1.55, .5),
    'c4.epi.090': (1.08, .04, 1.45, .5),
    # KITANO
    'c7.lo.023': (.95, 0, 1.2, 0),
    'c7.lo.024': (.97, 0, 1.25, 0),
    'c7.lo.025': (.97, .01, 1.25, 0),
    'c7.lo.050': (.93, .02, 1.3, 0),
    'c7.lo.705': (.85, -.02, 1, -1.5),
    'c7.epi.005': (.92, 0, 1.2, 0),
    # KURODA
    'c3.mk.004': (.95, 0, 1.15, 0),
    'c3.mk.007': (1.05, .05, 1.5, 1, 'hot'),
    'c3.x3.090': (1.03, .03, 1.35, .5),
    'c3.x4.s1': (1, 0, 1.15, 0),
    'c3.x4.s2': (1, .01, 1.2, 0),
    'c3.x4.s3': (1, 0, 1.15, 0),
    'c3.x4.s4': (.97, .01, 1.25, .3),
    'c3.x4.s5': (1, .01, 1.25, 0),
    'c3.knife.015': (.8, -.03, 1, -1.5, 'soft'),
}


def act(line_id, who, text, fix):
    """The style and the engine's query for a line. fix(text, moras) sets the pitch of dialect words."""
    name, base, shift, way = CAST[who]
    speed, lively, ends, sink, pause, loud, up, shake = WAYS[way]
    d = (*ACT[line_id], None)[:5]
    style = MOODS.get(name, {}).get(d[4], base)
    q = post('/audio_query', text=text, speaker=style)
    q.update(speedScale=round(speed * d[0] * PACE.get(base, 1), 4), pitchScale=round(shift + d[1], 4), intonationScale=round(min(2.0, lively * d[2]), 4),
             prePhonemeLength=.08, postPhonemeLength=.12, outputSamplingRate=RATE, outputStereo=False)
    phrases = [p for p in q['accent_phrases'] if p['moras']]
    ms = [m for p in phrases for m in p['moras']]
    fix(text, ms)
    if up:
        for p in phrases:
            if any(m['pitch'] > 0 for m in p['moras']):
                push(p, up)
    if len(ms) > 4:  # short words creak if they are stretched or sunk
        for p in phrases:
            p['moras'][-1]['vowel_length'] *= ends
        if ms[-1]['pitch'] > 0:
            ms[-1]['pitch'] -= sink
    for p in phrases:
        if p.get('pause_mora'):
            p['pause_mora']['vowel_length'] *= pause
    for i, m in enumerate(ms):
        if shake and m['pitch'] > 0:
            m['pitch'] += shake * (-1) ** i
    size = {'body': BODY[who]} if who in BODY else {}
    return style, {**q, **size, 'parts': [{'q': q, 'loud': loud + d[3], 'before': 0.0}]}


def clear(x):
    """Clearness, as in haru.py, but measured from 60 Hz up: half this cast are men."""
    import parselmouth
    v = parselmouth.Sound(x.astype(np.float64), RATE).to_harmonicity(time_step=.01, minimum_pitch=60).values
    v = v[v > -100]
    return float(np.median(v) + np.percentile(v, 20)) if v.size > 5 else -99.0


def body(x, ratio):
    """The same voice from a bigger man: the throat gets longer, the pitch stays."""
    import parselmouth
    s = parselmouth.praat.call(parselmouth.Sound(x.astype(np.float64), RATE), 'Change gender', 60, 500, ratio, 0, 1, 1)
    return s.values[0].astype(np.float32)


def record(q, style):
    p, best = q['parts'][0], None
    for up in (0, -.015, .015, -.03, .03):  # the clearest take, but a clean one will do
        _, x = wavfile.read(io.BytesIO(post('/synthesis', {**p['q'], 'pitchScale': p['q']['pitchScale'] + up}, speaker=style)))
        x = x.astype(np.float32) / 32768
        c = clear(x)
        if best is None or c > best[0]:
            best = (c, x)
        if best[0] > 13:
            break
    x = best[1]
    if q.get('body'):
        x = body(x, q['body'])
    return lib.softclip(x * 10 ** ((-19 + p['loud'] - lib.lufs(x)) / 20), knee_db=-5, ceiling_db=-1.5)
