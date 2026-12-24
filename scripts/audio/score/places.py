"""The rest of HANKO!'s score: the places, the night, and the win.

investigation, omotenashi, snow, night, lobby, muzai. Same instruments and the same motif as courtroom.py.
"""
from __future__ import annotations

import random

import numpy as np

import synth as s
import band as r2
from synth import Track, n, SR
from courtroom import (prog, spans, at, ch, voice, kit, groove_bass, PIANO, GMSTR, SLOWSTR, HORN, FLUTE, CELESTA, GLOCK, VIBES, TRUMPET, CLAR, CELLO, PIZZ, HARP)

MUTED, UPRIGHT, MUSICBOX, SHAKU = s.GM(59), s.GM(32), s.GM(10), s.GM(77)


# ---------- brushes ----------
def swirl(vel, secs=1.0):
    """A brush drawn round the head: breath that swells and thins."""
    v = vel / 127
    k = int(secs * SR)
    t = np.arange(k) / k
    return s.bp(s.noise(k, 61), 1500, 6200) * np.sin(np.pi * t) ** 1.4 * (.75 + .25 * np.sin(2 * np.pi * 2 * t)) * v * .16


def tap(vel, long_=0.0):
    v = vel / 127
    k = int(.3 * SR)
    t = np.arange(k) / SR
    y = s.bp(s.noise(k, 62), 700, 7000) * np.exp(-t / (.028 + .05 * long_)) + np.sin(2 * np.pi * 212 * t) * np.exp(-t / .03) * .45
    return y * v * .42


def brushes(t, bar, count, pat, bus='kit'):
    P = {'ride': -.35, 'swirl': .1, 'tap': .1, 'slap': .1, 'pedal': .3, 'kick': 0}
    F = {'ride': lambda v: s.ride(v), 'swirl': lambda v: swirl(v), 'tap': lambda v: tap(v), 'slap': lambda v: tap(v, 1), 'pedal': lambda v: s.hat(v), 'kick': lambda v: r2.kick2(v, tone=56, length=.2, knock=.45)}
    for b in range(count):
        for k, hits in pat.items():
            for beat, v in hits:
                v = v * (1 + .06 * t.rng.normal())
                t.drum(bus, F[k](v), (bar + b) * t.bpb + beat, pan_=P[k])


# ---------- players ----------
def near(pc, ref, low, high):
    return min((p for p in range(low, high + 1) if p % 12 == pc % 12), key=lambda p: abs(p - ref))


def growl(p, dur, vel):
    """Only what a small speaker can play of a plucked bass: the harmonics from 300 Hz to 1.6 kHz."""
    y = s.bass(p, dur, vel)
    T = np.arange(len(y)) / SR
    return s.bp(np.tanh(y * 3), 300, 1600) * np.exp(-T / .28)


def upright(t, bus, beat, dur, p, v):
    """The soundfont's double bass, with the engine's string under it so a phone hears the line."""
    t.play(bus, UPRIGHT, beat, dur, p, v)
    t.play(bus + '2', growl, beat, dur * .9, p, v)


def walk(t, bus, p, start, low=n('E1'), high=n('C3'), vel=82, seed=3):
    rng = random.Random(seed)
    seq = list(spans(p, start))
    prev = n('A1')
    for i, (beat, per, c) in enumerate(seq):
        root_, iv, _ = ch(c)
        npc = ch(seq[(i + 1) % len(seq)][2])[0]
        root = near(root_, prev, low, high)
        q = root
        for k in range(int(per)):
            if k == 0:
                q = root
            elif k == int(per) - 1:
                target = near(npc, q, low, high)
                q = target + rng.choice((-1, 1)) if rng.random() < .7 else near(npc + 7, q, low, high)
            else:
                q = near(root_ + rng.choice(iv[1:3]), q, low, high)
            upright(t, bus, beat + k, .9, q, vel + (6 if k == 0 else 0))
            prev = q


def two(t, bus, p, start=0, low=n('E1'), high=n('C3'), vel=78, pickup=True):
    seq = list(spans(p, start))
    prev = n('A1')
    for i, (beat, per, c) in enumerate(seq):
        b = ch(c)[2]
        q = near(b, prev, low, high)
        upright(t, bus, beat, min(per, 2) * .9, q, vel + 4)
        if per >= 4:
            upright(t, bus, beat + 2, 1.4, near(b + 7, q, low, high), vel - 4)
            if pickup:
                upright(t, bus, beat + 3.5, .4, near(ch(seq[(i + 1) % len(seq)][2])[2], q, low, high) - 1, vel - 12)
        prev = q


def arp(t, bus, fn, p, start, pattern, rate=.5, low=n('C4'), high=n('C6'), vel=60, dur=None, accent=8, **kw):
    for beat, per, c in spans(p, start):
        root, iv, _ = ch(c)
        tones = [q for q in range(low, high + 1) if (q - root) % 12 in [x % 12 for x in iv]]
        for k in range(int(round(per / rate))):
            t.play(bus, fn, beat + k * rate, dur or rate * 1.6, tones[min(pattern[k % len(pattern)], len(tones) - 1)], vel + (accent if k == 0 else 0), **kw)


def comp(t, bus, fn, p, start, hits, low=n('C4'), high=n('B4'), vel=52, strum=0.0):
    for beat, per, c in spans(p, start):
        for off, d in hits:
            if off < per:
                for j, q in enumerate(voice(c, low, high)):
                    t.play(bus, fn, beat + off + j * strum, min(d, per - off), q, vel)


def wrap(y, rate):
    """Replay a rendered note with a moving pitch."""
    return np.interp(np.cumsum(rate), np.arange(len(y)), y, right=0)


def bent(pitch, dur, vel, by=1, secs=.1):
    """A koto string pushed down behind the bridge: struck low, pulled up to the note."""
    y = s.koto(pitch - by, dur, vel)
    T = np.arange(len(y)) / SR
    return wrap(y, 2 ** (by / 12 * np.clip((T - .045) / secs, 0, 1)))


def shaken(pitch, dur, vel):
    """A long koto note with the left hand rocking the string."""
    y = s.koto(pitch, dur, vel)
    T = np.arange(len(y)) / SR
    return wrap(y, 1 + .007 * np.sin(2 * np.pi * 5.2 * T) * np.clip((T - .35) / .3, 0, 1) * np.exp(-T / 1.6))


def koto_line(t, bus, beat, text, vel):
    """Like Track.line, with ^ for a bent note; notes of two beats or more are shaken."""
    for tok in text.split():
        name, d = tok.split('/')
        v = vel + 16 * d.count('!') - 20 * d.count('?')
        d = float(d.rstrip('!?'))
        if name != 'r':
            fn = bent if name.endswith('^') else shaken if d >= 2 else s.koto
            t.play(bus, fn, beat, d, n(name.rstrip('^')), v)
        beat += d
    return beat


# ======================================================================
def investigation():
    """Looking around. Ollie's agency is a shamisen, the city a muted trumpet; they trade the tune.
    Eight bars at the end leave the floor to the rhythm section, so an hour of looking doesn't nag."""
    t = Track('investigation', 104, 40, swing=.6, hall_=(1.1, .8), seed=11)
    t.bus('sham', gain=1, pan_=.22, send=.18, delay=(.75, .25, .07))
    t.bus('tpt', gain=.8, pan_=-.3, send=.26)
    t.bus('bass', gain=.7, send=.05)
    t.bus('bass2', gain=.3, send=.02)
    t.bus('ep', gain=.5, pan_=-.35, send=.16, eq=lambda x: s.peak(x, 420, .8, -3))
    t.bus('kit', gain=.8, send=.1)
    A = prog('Am7 | Am7 | D9 | D9 | Am7 | Am7 | Bm7b5 E7b9 | Am7 E7b9')
    B = prog('Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7b9 | Am7 | Am7')
    C = prog('Fmaj7 | E7b9 | Am7 | D9 | Fmaj7 | E7b9 | Am7 | E7b9')
    D = prog('Am7 | Am7 | D9 | D9 | Fmaj7 | E7b9 | Am7 | E7b9')
    form = A + A + B + C + D
    sh = lambda b, txt, v=92, tr=0: t.line('sham', s.shamisen, b, txt, v, .86, tr=tr)
    tp = lambda b, txt, v=88: t.line('tpt', MUTED, b, txt, v, .92)
    for base, up in ((0, 0), (32, 12)):
        sh(base, 'A4/.5! C5/.5 G4/1 r/.5 E4/.5 G4/.5 A4/.5 C5/.5 D5/.5 C5/.5 A4/.5 G4/1 r/1', 90, up)
        tp(base + 8, 'r/.5 F#4/.5 A4/.5 C5/1 B4/.5 A4/1 r/.5 F#4/.5 A4/.5 E4/2 r/.5')
        sh(base + 16, 'A4/.5! C5/.5 G4/.5 A4/.5 r/.5 C5/.5 D5/.5 E5/.5 G5/.5 E5/.5 D5/.5 C5/.5 A4/1 r/1')
        tp(base + 24, 'D5/.5 C5/.5 B4/.5 A4/.5 G#4/1 F4/.5 E4/.5 r/.5 A4/.5 C5/.5 B4/.5 G#4/2')
    tp(64, 'F4/1 A4/.5 C5/.5 r/.5 D5/.5 C5/1 B4/.5 G4/.5 r/1 D4/.5 F4/.5 G4/1 E5/1.5 D5/.5 C5/1 B4/1 A4/3 r/1 '
           'D5/.5 F5/.5 A5/1 G5/.5 F5/.5 D5/1 G#4/.5 B4/.5 D5/.5 F5/.5 E5/1 r/1 A4/1! C5/1 G4/2 r/4', 90)
    for beat, per, c in spans(B, 16):
        for off, v in ((1.5, 70), (3, 66)):
            for p in voice(c, n('E4'), n('E5'))[-2:]:
                t.play('sham', s.shamisen, beat + off, .22, p, v)
    sh(96, 'A4/.5 C5/.5 G4/1 F4/.5 A4/.5 r/1'); tp(100, 'G#4/.5 B4/.5 F4/1 E4/1 r/1')
    sh(104, 'E5/.5 G5/.5 D5/1 C5/.5 A4/.5 r/1'); tp(108, 'F#4/.5 A4/.5 E4/1 D4/1 r/1')
    sh(112, 'A4/.5 C5/.5 G4/.5 A4/.5 C5/.5 D5/.5 E5/1'); tp(116, 'F5/1 E5/.5 D5/.5 B4/1 G#4/1')
    sh(120, 'A4/.5! C5/.5 G4/1 r/2', 96); tp(120, 'A4/.5! C5/.5 G4/1 r/2')
    sh(124, 'B4/.5 G#4/.5 E4/.5 F4/.5 G#4/1 r/1', 88)
    walk(t, 'bass', form, 0)
    comp(t, 'ep', s.ep, form[:32], 0, ((0, .8), (1.5, .45), (3.5, .3)), vel=48)
    # the open bars: the piano leans on the off-beats and drops two small thoughts of its own
    comp(t, 'ep', s.ep, D, 32, ((.5, .4), (2, .9), (3.5, .3)), vel=54)
    t.line('ep', s.ep, 34 * 4 + 1.5, 'F#5/.5 E5/1 C5/1', 56)
    t.line('ep', s.ep, 38 * 4 + 1.5, 'G5/.5 E5/1 D5/.5 r/.5', 56)
    groove = {'ride': [(0, 40), (1, 34), (1.5, 24), (2, 36), (3, 34), (3.5, 24)], 'pedal': [(1, 50), (3, 50)], 'swirl': [(0, 54), (2, 48)], 'kick': [(0, 46)]}
    brushes(t, 0, 31, groove)
    brushes(t, 31, 1, {'ride': [(0, 40), (1, 34)], 'slap': [(2, 62), (2.5, 52), (3, 68), (3.5, 74)], 'kick': [(0, 46), (3.5, 56)]})
    brushes(t, 32, 7, {'swirl': [(0, 66), (1, 50), (2, 60), (3, 50)], 'tap': [(1, 56), (2.5, 34), (3, 58)], 'pedal': [(1, 44), (3, 44)], 'kick': [(0, 50), (2.5, 34)]})
    brushes(t, 39, 1, {'swirl': [(0, 60)], 'tap': [(1, 56)], 'slap': [(2, 56), (2.5, 48), (3, 64), (3.5, 74)], 'kick': [(0, 50), (3.5, 58)]})
    t.levels = dict(sham=0, tpt=-1.5, bass=-5, bass2=-7, ep=-8, kit=-8)
    t.balance()
    r2.ride(t, ['ep', 'bass2', 'kit'], 32, 40, 3.5)
    i = clone(t, 12)
    brushes(i, 0, 1, {'slap': [(1.5, 50), (2, 62), (3, 70), (3.5, 78)], 'swirl': [(0, 50)]})
    i.line('sham', s.shamisen, 2.5, 'E4/.5 G4/.5 A4/.5', 84, .8)
    for b, p in ((2, 'E2'), (3, 'G#1')):
        upright(i, 'bass', b, .9, n(p), 86)
    return t, (i, 1), -17.5


def clone(t, seed, bars=None):
    """An empty track with the same buses, for an intro."""
    i = Track(t.id, t.bpm, bars or t.bars, swing=t.swing, hall_=t.hall, seed=seed)
    for b in t.buses.values():
        i.bus(b.name, gain=b.gain, pan_=b.pan, send=b.send, duck=b.duck, eq=b.eq, delay=b.delay, width=b.width)
    return i


def omotenashi():
    """Being looked after: an inn in Hakone, a tea room in Gion. Two kotos in D minor, and an E flat
    that says the welcome has rules. Strings are bent up into the note, as a player's left hand would."""
    t = Track('omotenashi', 84, 24, swing=.3, hall_=(2.0, .9), seed=19)
    t.bus('koto', gain=1, pan_=.12, send=.32)
    t.bus('low', gain=.6, pan_=-.4, send=.3)
    t.bus('bass', gain=.6, send=.08)
    t.bus('bass2', gain=.3, send=.02)
    t.bus('str', gain=.4, send=.45)
    t.bus('kit', gain=.5, send=.25)
    t.bus('bell', gain=.6, pan_=-.15, send=.6)
    P = prog('Dm | Dm | Gm7 | Ebmaj7 A7 | Bbmaj7 | Gm7 | Ebmaj7 | A7sus4 A7 | Dm | Dm | Gm7 | Ebmaj7 A7 | Fmaj7 | Gm7 | Ebmaj7 A7 | Dm | '
             'Bbmaj7 | C | Am7 | Dm | Gm7 | C7 | Ebmaj7 | A7sus4 A7')
    koto_line(t, 'koto', 0, 'A4/1! C5^/1 G4/1.5 A4/.25 G4/.25 r/1 F4/1 A4/1 D5/1 Bb4/1 D5/1 G4/2 G4/1 Bb4/1 A4/1.5 r/.5 '
                            'F5/1 D5/1 A4/2 Bb4/1 D5/1 G5/1.5 F5/.5 Eb5^/1.5 D5/.5 Bb4/1 G4/1 A4/1.5 Bb4/.25 A4/.25 C#5/1 r/1', 84)
    koto_line(t, 'koto', 32, 'A4/1! C5^/1 G4/1.5 A4/.25 G4/.25 r/1 F4/1 D5/1 E5/1 F5^/1.5 D5/.5 Bb4/1 G4/1 Eb5/1 D5/1 C#5/1 E5/1 '
                             'A4/1 C5/1 F5/1.5 E5/.5 D5/1 Bb4/1 G4/2 G4/1 Bb4/1 A4/.5 Bb4/.5 C#5/1 D5/3 r/1', 84)
    koto_line(t, 'koto', 64, 'D5/2? F5/1 A5/1 G5^/1.5 E5/.5 C5/2 E5/1 G5/1 C5/1 A4/1 D5/3 r/1 Bb4/1 D5/1 G5/1 Bb5/1 '
                             'A5^/1.5 G5/.5 E5/1 C5/1 Eb5/1 Bb5/1 A5/.5 G5/.5 Eb5/1 D5/2 C#5/1 A4/1', 78)
    arp(t, 'low', s.koto, P, 0, (0, 2, 1, 3), rate=1, low=n('D3'), high=n('E4'), vel=52, dur=1.5)
    two(t, 'bass', P, vel=68, pickup=False)
    for beat, d, c in spans(P):
        for p in voice(c, n('F3'), n('F4')):
            t.play('str', SLOWSTR, beat, d, p, 46)
    for b in range(24):
        for beat, v, w in ((0, 34, 'wood'), (2, 30, 'wood'), (1, 25, 'wood2'), (3, 25, 'wood2'), (3.5, 16, 'wood')):
            t.drum('kit', s.wood(v, 880 if w == 'wood' else 660), b * 4 + beat, pan_=-.3 if w == 'wood' else .3)
        brushes(t, b, 1, {'swirl': [(0, 40), (2, 34)]})
    for b in (0, 8, 16):  # the temple down the hill
        t.play('bell', lambda p, d, v: s.bell(p, d, v, ratio=1.41, index=1.6, decay=3.4), b * 4, 8, n('D3'), 74)
        t.play('bell', lambda p, d, v: s.bell(p, d, v, ratio=2.76, index=.8, decay=2.2), b * 4, 6, n('A3'), 40)
    t.levels = dict(koto=0, low=-8, bass=-6, bass2=-9, str=-12, kit=-14, bell=-6)
    return t.balance(), None, -18.0


def snow():
    """The lodge. Glass on top, a cello underneath, and a lot of air between them."""
    t = Track('snow', 92, 24, hall_=(3.0, 1.0), seed=37)
    t.bus('ce', gain=.6, pan_=.3, send=.4)
    t.bus('mb', gain=.6, pan_=-.35, send=.5)
    t.bus('hp', gain=.6, pan_=-.1, send=.4)
    t.bus('vc', gain=1, pan_=-.05, send=.36)
    t.bus('pad', gain=.3, send=.5)
    t.bus('air', gain=.3, send=.5)
    P = prog('Am | Fmaj7 | C | G | Am | Fmaj7 | Dm7 | E7sus4 E7 | Am | Fmaj7 | C | G | Dm7 | Am | Bm7b5 | E7 | Fmaj7 | G | Em7 | Am | Dm7 | G | E7sus4 | E7')
    arp(t, 'ce', CELESTA, P, 0, (0, 2, 4, 2, 1, 3, 2, 3), low=n('A4'), high=n('E6'), vel=48, dur=.9)
    for b, txt, v in ((16, 'E6/1 D6/1 C6/1 B5/1 A5/2 r/2', 58), (48, 'C6/1 B5/1 A5/1 G5/1 E5/2 r/2', 56), (80, 'A5/1 C6/1 G5/2 r/4', 60)):
        t.line('mb', MUSICBOX, b, txt, v)
    for beat, per, c in spans(P):
        for j, p in enumerate([at(ch(c)[2], n('A1'))] + voice(c, n('A2'), n('A3'), False)):
            t.play('hp', HARP, beat + j * .08, per, p, 54)
        for p in voice(c, n('A3'), n('A4')):
            t.play('pad', s.pad, beat, per, p, 40, bright=.2)
    for b, txt, v in ((0, 'A3/2! C4/2 G3/4 r/4 B3/2 G3/2 A3/4 G3/4 D3/4 E3/4', 84), (32, 'A3/2! C4/2 G3/4 r/4 G3/2 B3/2 A3/4 E3/4 D3/4 G#3/4', 82), (64, 'A3/2! C4/2 G3/4 B3/2 D4/2 A3/4 F3/4 D3/2 G3/2 E3/8', 86)):
        t.line('vc', CELLO, b, txt, v, .98)
    rng = random.Random(6)
    for b in range(0, 24, 2):  # powder coming off the eaves
        for k in range(9):
            t.play('air', lambda p, d, v: s.bell(p, d, v, ratio=2.31, index=.7, decay=.5), b * 4 + (0 if b % 4 == 0 else 2) + k * .11, .3, n('E7') - k * 2 + rng.choice((0, 1)), 34 - k * 2)
    t.levels = dict(vc=0, ce=-4.5, mb=-4, hp=-8, pad=-15, air=-15)
    return t.balance(), None, -18.5


def rain(N, seed=4):
    """Rain on a window, exactly as long as the loop."""
    rng = np.random.default_rng(seed)
    F = np.fft.rfft(rng.standard_normal(N))
    f = np.fft.rfftfreq(N, 1 / SR)
    F *= (f / 900) ** 1.2 / (1 + (f / 900) ** 2.4) * (f < 9000)
    x = np.fft.irfft(F, N)
    x = x / np.sqrt(np.mean(x ** 2)) * .02
    y = np.stack([x, np.roll(x, 7001)], 1)
    k = np.arange(500)
    for i in rng.integers(0, N, int(N / SR * 7)):
        d = np.exp(-k / 70) * np.sin(2 * np.pi * rng.uniform(1500, 3800) * k / SR) * rng.uniform(.01, .05)
        a = rng.uniform(.2, .8)
        idx = (i + k) % N
        y[idx, 0] += d * a
        y[idx, 1] += d * (1 - a)
    return y


def night():
    """After hours at the firm: rain, an electric piano, and the vibraphone thinking aloud."""
    t = Track('night', 80, 20, swing=.45, hall_=(1.8, .8), seed=13)
    t.bus('vib', gain=1, pan_=.25, send=.32, delay=(1.5, .3, .10))
    t.bus('ep', gain=.7, pan_=-.2, send=.22, eq=lambda x: s.peak(x, 420, .8, -2))
    t.bus('bass', gain=.7, send=.05)
    t.bus('bass2', gain=.3, send=.02)
    t.bus('kit', gain=.6, send=.12)
    t.bus('rain', gain=1, send=0)
    P = prog('Fmaj9 | Em7 A7 | Dm9 | Gm9 13C | Fmaj9 | Bbmaj7 | Am7 D7b9 | Gm9 13C | Bbmaj7 | Am7 | Gm9 | 13C | Fmaj9 | Dm9 | Gm9 | 13C | Am7 | D7b9 | Gm9 | 13C'.replace('13C', 'C13'))
    for beat, per, c in spans(P):
        v = voice(c, n('E3'), n('E4'))
        for j, p in enumerate(v):
            t.play('ep', s.ep, beat + j * .03, per * .6, p, 52)
            if per >= 4:
                t.play('ep', s.ep, beat + 2.5 + j * .02, 1.2, p, 40)
    two(t, 'bass', P, vel=74)
    t.line('vib', VIBES, 0, 'D5/1 F5/1 C5/2 r/1 A4/.5 C5/.5 D5/1 E5/1 F5/2 E5/1 D5/1 r/4 D5/1 F5/1 C5/2 A4/2 Bb4/1 D5/1 E5/1 C5/1 F#5/1.5 Eb5/.5 D5/1 F5/1 E5/2', 72, 1.0)
    t.line('vib', VIBES, 32, 'F5/1 A5/1 E5/2 D5/1 C5/1 A4/2 Bb4/1 D5/1 G5/2 F5/1 E5/1 C5/2 D5/1 F5/1 C5/2 r/2 A4/1 C5/1 '
                             'Bb4/1 D5/1 F5/1 E5/1 D5/4 E5/1 D5/1 C5/1 A4/1 C5/2 r/2 r/1 Bb4/.5 D5/.5 G5/2 E5/3 r/1', 68, 1.0)
    brushes(t, 0, 20, {'kick': [(0, 52), (2.5, 36)], 'slap': [(1, 48), (3, 52)], 'swirl': [(0, 44), (2, 40)], 'pedal': [(k * .5, 30 if k % 2 == 0 else 20) for k in range(8)]})
    t.buses['rain'].buf += rain(t.N)
    t.levels = dict(vib=0, ep=-5, bass=-6, bass2=-9, kit=-11, rain=-19)
    return t.balance(), None, -18.5


def lobby():
    """The defendant's lobby: ten minutes, one bench, and a clock on the wall."""
    t = Track('lobby', 72, 16, hall_=(2.3, .7), seed=5)
    t.bus('mel', gain=1, pan_=.08, send=.32)
    t.bus('rh', gain=.6, pan_=.2, send=.3)
    t.bus('lh', gain=.6, pan_=-.2, send=.26)
    t.bus('str', gain=.4, send=.5)
    t.bus('tick', gain=.4, send=.3)
    P = prog('Dm | Bbmaj7 | Gm6 | A7sus4 A7 | Dm | Gm6 | Em7b5 | A7b9 | Fmaj7 | C | Dm | Bbmaj7 | Gm | A7sus4 | Dm | A7')
    for beat, per, c in spans(P):
        r = at(ch(c)[2], n('D2'))
        t.play('lh', PIANO, beat, per * .97, r, 54)
        if per >= 4:
            t.play('lh', PIANO, beat + 2, 1.95, r + 7, 44)
        for p in voice(c, n('D3'), n('D4')):
            t.play('str', SLOWSTR, beat, per, p, 46)
    arp(t, 'rh', PIANO, P, 0, (0, 1, 2, 1, 3, 2, 1, 2), low=n('A3'), high=n('A4'), vel=42, dur=.95, accent=6)
    for b, txt, v in ((0, 'D5/1! F5/1 C5/2 r/2 D5/.5 E5/.5 F5/1 G5/1.5 F5/.5 E5/2 r/2 C#5/1 E5/1', 66), (16, 'A5/1.5 G5/.5 F5/1 E5/1 D5/2 r/2 Bb4/1 D5/1 E5/1 G5/1 F5/2 E5/2', 62),
                      (32, 'C5/1 E5/1 G5/2 A5/2 G5/1 E5/1 D5/1! F5/1 C5/2 r/2 D5/.5 F5/.5 Bb5/1', 64), (48, 'A5/2 G5/1 Bb5/1 A5/2 E5/2 F5/1.5 E5/.5 D5/1 A4/1 C#5/3 r/1', 60)):
        t.line('mel', PIANO, b, txt, v, 1.03)
    for b in range(16):
        for k in range(4):
            t.drum('tick', s.wood(30 if k % 2 == 0 else 24, 1180 if k % 2 == 0 else 930) * .8, b * 4 + k, pan_=.35 if k % 2 else -.1)
    t.levels = dict(mel=0, rh=-7, lh=-7, str=-11, tick=-17)
    return t.balance(), None, -18.0


def muzai():
    """Not guilty. The fanfare plays once; what follows is relief, not triumph: people talk over it."""
    t = Track('muzai', 120, 24, hall_=(1.5, .9), seed=17)
    t.bus('sham', gain=1, pan_=.15, send=.2)
    t.bus('clar', gain=.8, pan_=-.15, send=.26)
    t.bus('tpt', gain=.8, pan_=-.2, send=.28)
    t.bus('ep', gain=.6, pan_=.3, send=.18, eq=lambda x: s.peak(x, 420, .8, -3))
    t.bus('koto', gain=.6, pan_=.45, send=.3)
    t.bus('str', gain=.5, send=.34)
    t.bus('bass', gain=.7, send=.03, duck=.2)
    t.bus('kit', gain=.8, send=.12)
    t.bus('horns', gain=.8, pan_=0, send=.3)
    A = prog('C | Am7 | Fmaj7 | G7sus4 G | C | Am7 | Dm7 G7 | C')
    B = prog('Fmaj7 | Em7 | Dm7 | C | Fmaj7 | Em7 | Dm7 | G7sus4 G7')
    C = prog('Am7 | Fmaj7 | C/G | G | Am7 | D9 | Dm7 G7 | C')
    hook = 'A4/.5 C5/.5! G4/1 A4/.5 E5/1.5!'
    tune_a = hook + ' D5/.5 C5/.5 A4/.5 G4/.5 E4/2 F4/.5 A4/.5! E5/1 C5/.5 A4/1.5 G4/.5 C5/.5 D5/1 B4/.5 G4/1.5 ' + hook + ' G5/.5 E5/.5 D5/.5 C5/.5 A4/2 F4/.5 A4/.5 D5/.5 F5/.5 E5/.5 D5/.5 B4/1 C5/3 r/1'
    tune_c = hook + ' F5/.5 E5/.5 C5/.5 A4/.5 C5/2 G4/.5 C5/.5 E5/1 D5/.5 C5/1.5 D5/1 B4/1 G4/2 A4/.5 C5/.5! G4/1 A4/.5 A5/1.5! F#5/.5 E5/.5 C5/.5 A4/.5 D5/2 F5/1 D5/1 B4/1 G5/1 E5/2 r/2'
    t.line('sham', s.shamisen, 0, tune_a, 86, .86)
    t.line('clar', CLAR, 0, tune_a, 74, .96)
    t.line('tpt', TRUMPET, 64, tune_c, 84, .95)
    t.line('str', GMSTR, 64, tune_c, 66, .98, tr=12)
    t.line('ep', s.ep, 32, 'r/1 A4/1 C5/1 E5/1 D5/1.5 B4/.5 G4/2 r/1 F4/1 A4/1 C5/1 B4/1.5 G4/.5 E4/2 r/1 A4/1 C5/1 E5/1 G5/1.5 E5/.5 B4/2 D5/1 C5/1 A4/1 F4/1 G4/2 B4/2', 74, 1.0)
    comp(t, 'ep', s.ep, A, 0, ((0, 1.4), (2.5, .9)), low=n('B3'), high=n('B4'), vel=50, strum=.015)
    comp(t, 'ep', s.ep, B, 8, ((0, 3.6),), low=n('G3'), high=n('F4'), vel=48, strum=.03)
    comp(t, 'ep', s.ep, C, 16, ((0, 1.4), (2.5, .9)), low=n('B3'), high=n('B4'), vel=54, strum=.015)
    for beat, d, c in spans(A + B + C):
        if beat < 32 or beat >= 64:
            for p in voice(c, n('G3'), n('G4')):
                t.play('str', SLOWSTR, beat, d, p, 52)
    groove_bass(t, 'bass', s.bass, A, 0, [(0, 1.3, 'r', 92), (1.5, .4, 'r', 70), (2.5, .9, '5', 80), (3.5, .4, 'o', 72)])
    groove_bass(t, 'bass', s.bass, B, 8, [(0, 1.8, 'r', 84), (2, 1.6, '5', 74)])
    groove_bass(t, 'bass', s.bass, C, 16, [(0, 1.3, 'r', 94), (1.5, .4, 'r', 72), (2, .4, 'o', 80), (2.5, .9, '5', 82), (3.5, .4, 'a', 72)])
    half = {'kick': [(0, 92), (1.5, 62), (3.5, 58)], 'stick': [(2, 80)], 'hat': [(k * .5, 50 if k % 2 == 0 else 36) for k in range(8)], 'shaker': [(k * .5 + .25, 34) for k in range(8)]}
    kit(t, 0, 8, half)
    kit(t, 8, 8, {'shaker': [(k * .5, 40 if k % 2 == 0 else 26) for k in range(8)]})
    kit(t, 16, 7, {**half, 'snare': [(2, 66)]})
    kit(t, 23, 1, {'kick': [(0, 92)], 'snare': [(2, 60), (3, 54), (3.5, 70)], 'hat': half['hat'][:5]})
    for b in (7, 15, 23):  # a koto runs up the stairs into the next part
        sc = [p for p in range(n('G4'), n('G6') + 1) if p % 12 in (0, 2, 4, 7, 9)]
        for k, p in enumerate(sc):
            t.play('koto', s.koto, b * 4 + 2 + k * .16, .6, p, 60 + k * 2)
    t.levels = dict(sham=-1, clar=-3, tpt=0, ep=-6, koto=-9, str=-10, bass=-5, kit=-7, horns=0)
    t.balance()
    r2.ride(t, ['ep'], 8, 16, 5)
    r2.ride(t, ['bass'], 8, 16, 2)
    # the fanfare: the question over F, then the fifth it has been asking for
    i = clone(t, 18)
    i.buses['horns'].gain = 1.0
    for fn, tr, v in ((TRUMPET, 12, 100), (s.GM(61), 0, 112), (TRUMPET, 0, 92)):
        i.line('horns', fn, 0, 'A4/.5! C5/.5 G4/1 r/.5 A4/.5 C5/.5 E5/.5 G5/3.4!', v, .94, tr=tr)
    for beat, c in ((0, 'F'), (4, 'C')):
        for p in voice(c, n('G3'), n('G5'), False):
            i.play('str', GMSTR, beat, 3.8, p, 74)
        i.play('bass', s.bass, beat, 3.5, at(ch(c)[2], n('E1')), 98)
        i.drum('kit', s.crash(100 if beat else 86), beat)
    for k in range(8):
        i.play('horns', s.GM(47), k * .25 + 2, .3, n('C3'), 58 + k * 6)
    i.play('horns', s.GM(47), 4, 2, n('C3'), 112)
    for k, p in enumerate([p for p in range(n('C4'), n('C7') + 1) if p % 12 in (0, 2, 4, 7, 9)]):
        i.play('koto', s.koto, 4 + k / 16, 1.2, p, 92)
    i.drum('kit', r2.kick2(110), 0); i.drum('kit', r2.kick2(116), 4)
    kit(i, 1, 1, {'snare': [(3 + k * .25, 50 + k * 9) for k in range(4)]})
    return t, (i, 2), -17.5


MORE = {f.__name__: f for f in (investigation, omotenashi, snow, night, lobby, muzai)}
