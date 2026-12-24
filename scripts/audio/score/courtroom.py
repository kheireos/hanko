"""HANKO!'s score, part one: the courtroom and the people in it.

jinmon (cross-examination), kaitei (the court sits), hitori (reading alone), jihaku (after the shock), haru.
Composed in code on the game's own instruments (synth.py); render.py renders them.
"""
from __future__ import annotations

import numpy as np

import synth as s
import band as r2
from synth import Track, n, SR

NOTE = s.NOTE
QUAL = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'maj7': (0, 4, 7, 11), 'm7': (0, 3, 7, 10), 'm7b5': (0, 3, 6, 10),
        '7sus4': (0, 5, 7, 10), 'sus4': (0, 5, 7), '9': (0, 4, 7, 10, 14), 'm9': (0, 3, 7, 10, 14), 'maj9': (0, 4, 7, 11, 14),
        '7b9': (0, 4, 7, 10, 13), '6': (0, 4, 7, 9), 'm6': (0, 3, 7, 9), 'add9': (0, 4, 7, 14), '5': (0, 7), 'q': (0, 5, 10), 'dim7': (0, 3, 6, 9), '13': (0, 4, 10, 14, 21)}


def ch(sym):
    """'Am/G' -> (root pc, intervals, bass pc)"""
    sym, _, b = sym.partition('/')
    i = 2 if sym[1:2] in ('#', 'b') else 1
    pc = lambda q: (NOTE[q[0]] + (1 if q[1:] == '#' else -1 if q[1:] == 'b' else 0)) % 12
    r = pc(sym[:i])
    return r, QUAL[sym[i:]], pc(b) if b else r


def prog(text):
    return [b.split() for b in text.split('|') if b.strip()]


def spans(p, start=0, bpb=4):
    for i, cs in enumerate(p):
        d = bpb / len(cs)
        for j, c in enumerate(cs):
            yield (start + i) * bpb + j * d, d, c


def at(pc, low):
    """Lowest pitch of a class at or above low."""
    p = low
    while p % 12 != pc % 12:
        p += 1
    return p


def voice(sym, low, high, rootless=True):
    r, iv, _ = ch(sym)
    t = [(r + x) % 12 for x in iv]
    if rootless and len(t) >= 4:
        t = t[1:]
    out = sorted(at(x, low) for x in t)
    while out[-1] > high:
        out = sorted([out[-1] - 12] + out[:-1])
    return out


# the soundfont's orchestra, where it measures better than the engine
PIANO, GMSTR, SLOWSTR, HORN, GMBR, FLUTE, CELESTA, GLOCK, VIBES, TRUMPET, CLAR, CELLO, TIMP, PIZZ, HARP = (s.GM(k) for k in (0, 48, 49, 60, 61, 73, 8, 9, 11, 56, 71, 42, 47, 45, 46))



# ---------- shared players ----------
def kit(t, bar, count, pat, bus='kit', duck=.0):
    """pat: {instrument: [(beat, vel)]}"""
    P = {'clap': .15, 'hat': .32, 'ohat': .32, 'ride': -.35, 'shaker': -.45, 'stick': .12, 'wood': -.4, 'wood2': .4}
    for b in range(count):
        for k, hits in pat.items():
            for beat, v in hits:
                v = v * (1 + .05 * t.rng.normal())
                y = {'kick': lambda: r2.kick2(v, knock=.8), 'snare': lambda: s.snare(v), 'ghost': lambda: s.snare(v, snap=.7, length=.09), 'clap': lambda: s.clap(v),
                     'hat': lambda: s.hat(v), 'ohat': lambda: s.hat(v, .6), 'ride': lambda: s.ride(v), 'bell': lambda: s.ride(v, 1), 'shaker': lambda: s.shaker(v),
                     'stick': lambda: s.wood(v, 1180) * .9 + s.wood(v, 460) * .7, 'crash': lambda: s.crash(v), 'taiko': lambda: r2.taiko2(v), 'shime': lambda: r2.taiko2(v, 172, .5),
                     'tsuzumi': lambda: s.tsuzumi(v), 'wood': lambda: s.wood(v, 980), 'wood2': lambda: s.wood(v, 740), 'brush': lambda: s.shaker(v * 1.3) , 'tom': lambda: r2.tom2(v)}[k]()
                t.drum(bus, y, (bar + b) * t.bpb + beat, pan_=P.get(k, 0), side=(v / 110 if k == 'kick' else 0))


def motif_pluck(t, bus, fn, p, start, vel=66, low=n('G3'), **kw):
    """The accompaniment built on the seal motif's own shape: root, third, and the seventh below."""
    seq = [('r', 74), ('3', 58), ('7', 66), ('3', 56), ('r', 70), ('5', 58), ('7', 64), ('3', 54)]
    for beat, d, c in spans(p, start):
        r, iv, _ = ch(c)
        third = next((x for x in iv if x in (3, 4)), 5)
        R = at(r, low)
        R = R - 12 if R > low + 9 else R
        tone = {'r': R, '3': R + third, '7': R - 2, '5': R + 7}
        for k in range(int(d * 2)):
            name, v = seq[k % 8]
            t.play(bus, fn, beat + k * .5, .5, tone[name], v * vel / 66, **kw)


def groove_bass(t, bus, fn, p, start, pat, low=n('E1'), **kw):
    """pat: [(beat, dur, 'r'|'o'|'5'|'a', vel)], 'a' = chromatic approach to the next root."""
    seq = list(spans(p, start))
    for i, (beat, d, c) in enumerate(seq):
        b = ch(c)[2]
        nx = at(ch(seq[(i + 1) % len(seq)][2])[2], low)
        r = at(b, low)
        for off, dur, what, v in pat:
            if off < d:
                q = {'r': r, 'o': r + 12, '5': r + 7, 'a': nx - 1 if nx > r else nx + 1, 'd': r - 12 if r - 12 >= n('E1') else r}[what]
                t.play(bus, fn, beat + off, dur, q, v, **kw)


# ======================================================================
def jinmon():
    """Cross-examination. The motif is the engine; it only ever asks."""
    t = Track('jinmon', 116, 40, hall_=(1.3, .9), seed=3)
    t.bus('sham', gain=1.15, pan_=.06, send=.17, delay=(.75, .3, .10))
    t.bus('koto', gain=.62, pan_=-.38, send=.22)
    t.bus('answer', gain=.95, pan_=-.3, send=.26)
    t.bus('bass', gain=.62, send=.02, duck=.25)
    t.bus('ep', gain=.5, pan_=.4, send=.16)
    t.bus('kit', gain=.78, send=.09)
    t.bus('str', gain=.5, send=.34, eq=lambda x: s.peak(x, 2400, .7, -4))
    t.bus('taiko', gain=.85, send=.2)
    A = prog('Am | Am | F | G | Am | Am | Dm7 | E7')
    A2 = prog('Am | Am | F | G | Am | Am | Dm7 | E7sus4 E7')
    B = prog('Am | Am/G | D/F# | Fmaj7 | Am/E | Dm7 | Bm7b5 | E7')
    C = prog('F | G | Em7 | Am | F | G | E7sus4 | E7')
    q = lambda beat, a, b, c, d=1, k=1.0: (t.play('sham', s.shamisen, beat, .46, n(a), 88 * k), t.play('sham', s.shamisen, beat + .5, .46, n(b), 108 * k), t.play('sham', s.shamisen, beat + 1, d * .8, n(c), 80 * k))
    # A: question on beats 2-3, answer phrase in the next bar
    ans = {1: 'E5/.5 D5/.5 C5/.5 A4/.5', 3: 'E5/.5 D5/.5 B4/.5 G4/.5', 5: 'A5/.5 G5/.5 E5/.5 C5/.5'}
    for rep, base in ((0, 0), (1, 8)):
        q(base * 4 + 1, 'A4', 'C5', 'G4'); q((base + 2) * 4 + 1, 'A4', 'C5', 'F5'); q((base + 4) * 4 + 1, 'C5', 'E5', 'B4')
        for b, txt in ans.items():
            for i, tok in enumerate(txt.split()):
                p = n(tok.split('/')[0]); v = (82, 78, 74, 70)[i]
                if rep:
                    t.play('answer', s.koto, (base + b) * 4 + i * .5, .5, p, v + 8)
                else:
                    t.play('sham', s.shamisen, (base + b) * 4 + i * .5, .42, p, v)
    t.line('sham', s.shamisen, 24, 'r/.5 D5/.5 F5/.5 E5/.5 D5/.5 C5/.5 A4/1', 80, .85)
    t.line('sham', s.shamisen, 28, 'G#4/1 B4/1 D5/1.5 r/.5', 84, .85)
    t.line('sham', s.shamisen, 56, 'r/1 D5/.5 F5/.5! C5/1 r/1 B4/.5 C5/.5 D5/.5 E5/.5 G#4/2', 84, .85)
    # C: the question climbs
    for b, (a, m, c, k) in enumerate((('A4', 'C5', 'G4', 1), ('B4', 'D5', 'A4', 1), ('E4', 'G4', 'D4', 1), ('A4', 'C5', 'G4', 1), ('A4', 'C5', 'G4', 1.1), ('B4', 'D5', 'A4', 1.16))):
        q((32 + b) * 4, a, m, c, 1, k)
        q((32 + b) * 4 + 2, a, m, c, 1, k * .8) if b in (4, 5) else None
    t.line('sham', s.shamisen, 38 * 4, 'A4/4 G#4/2 B4/2', 92, .9)
    for k in range(6):  # a tremolo under the held notes, as a shamisen would keep a long note alive
        t.play('sham', s.shamisen, 38 * 4 + 1 + k * .5, .4, n('A4'), 58 + k * 4)
    # accompaniment
    motif_pluck(t, 'koto', s.koto, A + A2, 0, 66)
    motif_pluck(t, 'koto', s.koto, C, 32, 70)
    motif_pluck(t, 'koto', s.koto, B + B, 16, 50, low=n('A3'))
    bp_ = [(0, .5, 'r', 100), (1.5, .25, 'r', 76), (2, .45, 'o', 84), (3, .4, '5', 80), (3.5, .4, 'a', 72)]
    groove_bass(t, 'bass', s.bass, A + A2, 0, bp_)
    groove_bass(t, 'bass', s.bass, C, 32, bp_)
    for i, p in enumerate(('A1', 'G1', 'F#1', 'F1', 'E1', 'D2', 'B1', 'E1') * 2):
        for h in (0, 2):
            t.play('bass', s.bass, (16 + i) * 4 + h, 1.8, n(p), 84 - h * 3)
    for beat, d, c in spans(A + A2, 0):
        for off in ((2.5, 4 - .02) if d > 2 else (.5,)):
            if off < d:
                for p in voice(c, n('C4'), n('B4')):
                    t.play('ep', s.ep, beat + off, .3, p, 58)
    for beat, d, c in spans(B + B, 16):
        for p in voice(c, n('B3'), n('B4')):
            t.play('ep', s.ep, beat, d * .95, p, 62)
            t.play('ep', s.ep, beat + 2.5, .4, p, 50)
            t.play('str', SLOWSTR, beat, d, p + 12 if p < n('E4') else p, 88)
    # the witness thinks: one line in the strings, half answers from the koto
    t.line('answer', GMSTR, 16 * 4, 'E5/3 D5/1 C5/2 B4/2 A4/2 C5/2 A4/4 G4/2 C5/2 F5/2 E5/2 D5/2 F5/2 E5/1 D5/1 B4/2', 74, 1.0)
    t.line('answer', GMSTR, 24 * 4, 'E5/3 D5/1 G5/2 E5/2 F#5/2 D5/2 E5/4 C5/2 E5/2 A5/2 F5/2 D5/2 A4/2 B4/2 G#4/2', 78, 1.0)
    for b in (19, 27):
        t.line('koto', s.koto, b * 4, 'E5/.5 G5/.5 D5/1', 78, 1.0)
    for beat, d, c in spans(C, 32):
        for p in voice(c, n('C4'), n('C5')):
            t.play('ep', s.ep, beat + (1.5 if d > 2 else .5), .3, p, 60)
            t.play('str', GMSTR, beat, d, p, 66)
    H = [(i * .5, 62 if i % 2 == 0 else 48) for i in range(8)]
    main = {'kick': [(0, 100), (2.5, 84)], 'stick': [(1, 76), (3, 76)], 'hat': H}
    kit(t, 0, 16, main)
    for b in (3, 7, 11, 15):
        kit(t, b, 1, {'ohat': [(3.5, 56)]})
    kit(t, 16, 16, {'kick': [(0, 78)], 'stick': [(1, 64), (3, 64)], 'hat': [(b, v - 6) for b, v in H]})
    kit(t, 32, 7, {'kick': [(0, 104), (1.5, 74), (2.5, 88)], 'stick': [(1, 84), (3, 84)], 'hat': H})
    kit(t, 39, 1, {'kick': [(0, 104)] + [(2 + k * .5, 64 + k * 7) for k in range(4)], 'stick': [(1, 84)], 'snare': [(2 + k * .5, 60 + k * 8) for k in range(4)], 'hat': H[:4]})
    kit(t, 32, 8, {'taiko': [(0, 96), (2, 80)]}, bus='taiko')

    t.levels = dict(sham=0, answer=-2, koto=-9, bass=-4, ep=-9.5, kit=-5, str=-11, taiko=-6)
    t.balance()
    # intro, two bars, played once at each cross-examination
    i = Track('jinmon', 116, 40, hall_=(1.3, .9), seed=4)
    for b in t.buses.values():
        i.bus(b.name, gain=b.gain, pan_=b.pan, send=b.send, duck=b.duck, eq=b.eq, delay=b.delay)
    kit(i, 0, 1, {'taiko': [(0, 120), (.5, 90), (1, 110)]}, bus='taiko')
    sc = [p for p in range(n('A3'), n('A5') + 1) if p % 12 in (9, 0, 2, 4, 7)]
    run = (sc * 2)[:len(sc)]
    for k in range(16):
        p = run[min(len(run) - 1, round(k * (len(run) - 1) / 15))]
        i.play('koto', s.koto, 2 + k * .125, .5, p, 74 + k * 1.8)
    i.play('bass', s.bass, 4, 3.8, n('E1'), 96)
    i.line('sham', s.shamisen, 4, 'E4/.5 G4/.5! D4/1 r/2', 92, .85)
    kit(i, 1, 1, {'kick': [(0, 100), (3, 60), (3.5, 74)], 'snare': [(3 + k * .25, 60 + k * 8) for k in range(4)]})
    return t, (i, 2)


def kaitei():
    """The court sits: horns and low strings, taiko for its authority."""
    t = Track('kaitei', 88, 16, hall_=(2.3, .8), seed=8)
    t.bus('horn', gain=.72, pan_=-.2, send=.4)
    t.bus('str', gain=.55, send=.36)
    t.bus('low', gain=.8, send=.22)
    t.bus('bass', gain=.55, send=.06)
    t.bus('taiko', gain=.95, send=.28)
    t.bus('koto', gain=.42, pan_=.4, send=.3)
    P = prog('Am | F | Dm | E | Am | F | G | E7 | F | G | Am | Am/G | Dm7 | Bb | E7sus4 | E7')
    mel = 'A4/1 C5/1! G4/2 A4/2 F4/2 D5/2 C5/1 A4/1 B4/3 r/1 A4/1 C5/1! G4/2 A4/1 C5/1 F5/2 D5/2 B4/2 G#4/4'
    t.line('horn', HORN, 0, mel, 92, .95)
    t.line('str', GMSTR, 0, mel, 84, .98, tr=12)
    t.line('low', CELLO, 32, 'F3/2 A3/2 G3/2 B3/2 C4/2 E4/2 G3/4', 100, .98)
    for beat, d, c in list(spans(P))[8:13]:
        for p in voice(c, n('E4'), n('E5'), False)[-2:]:
            t.play('horn', HORN, beat, d * .98, p, 62)
    t.line('horn', HORN, 52, 'Bb4/2 D5/2 A4/4 G#4/2 B4/2', 96, .96)
    t.line('str', GMSTR, 48, 'F5/2 A5/2 Bb5/2 D6/2 A5/4 G#5/2 B5/2', 86, .98)
    for b_, r_ in ((0, 'A2'), (4, 'A2'), (8, 'F2'), (12, 'D2')):
        t.play('low', TIMP, b_ * 4, 1.5, n(r_), 88)
    for beat, d, c in spans(P):
        r = at(ch(c)[2], n('E2'))
        t.play('low', CELLO, beat, d, r, 88)
        t.play('bass', s.bass, beat, d * .9, r - 12 if r - 12 >= n('E1') else r, 78)
        v = voice(c, n('A3'), n('A4'), False)
        for k in range(int(d * 2)):  # quiet clock of plucked chord tones
            t.play('koto', s.koto, beat + k * .5, .5, v[k % len(v)] + 12 * (k % 4 == 3), 48 + 8 * (k % 4 == 0))
        for p in v:
            t.play('low', SLOWSTR, beat, d, p, 50)
    kit(t, 0, 16, {'taiko': [(0, 110), (2, 86)]}, bus='taiko')
    for b in range(1, 16, 2):
        kit(t, b, 1, {'taiko': [(3.5, 70)]}, bus='taiko')
    kit(t, 15, 1, {'shime': [(2 + k * .25, 46 + k * 6) for k in range(8)]}, bus='taiko')
    t.levels = dict(horn=0, str=-6, low=-5, bass=-8, taiko=-4.5, koto=-13)
    t.balance()
    i = Track('kaitei', 88, 16, hall_=(2.3, .8), seed=9)
    for b in t.buses.values():
        i.bus(b.name, gain=b.gain, pan_=b.pan, send=b.send)
    kit(i, 0, 1, {'taiko': [(0, 120), (1.5, 90), (2, 110)]}, bus='taiko')
    i.line('horn', HORN, 0, 'A3/1 C4/1! G3/2', 104, .95)
    i.line('horn', HORN, 0, 'A4/1 C5/1! G4/2', 96, .95)
    for p in ('A1', 'A2'):
        i.play('low', CELLO, 0, 3.9, n(p), 104)
    i.play('bass', s.bass, 0, 3.6, n('A1'), 96)
    return t, (i, 1)


def hitori():
    """Reading alone. No thirds, no answers: a clock, a pedal and the motif backwards."""
    t = Track('hitori', 80, 24, hall_=(3.2, .9), seed=12)
    t.bus('ped', gain=.6, send=.1)
    t.bus('pad', gain=1.0, send=.4)
    t.bus('koto', gain=1.0, pan_=.18, send=.5, delay=(1.5, .45, .22))
    t.bus('osti', gain=.8, pan_=-.25, send=.32)
    t.bus('tick', gain=.55, send=.22)
    root = ['E'] * 24
    for b in (4, 5, 12, 13, 18, 19):
        root[b] = 'F'
    b = 0
    while b < 24:
        e = b
        while e < 24 and root[e] == root[b]:
            e += 1
        d = (e - b) * 4
        for o, v in (('1', 70), ('2', 66)):
            f = n(root[b] + o)
            t.play('ped', lambda p, dur, vel: s.lp(s.organ(p, dur, vel, bars=(0, 1, .55, .3, .12, 0)), 700) * s.env(int((dur + .08) * SR), .6, 1, .95, .5, dur)[:int((dur + .08) * SR)], b * 4, d, f, v)
        if b not in (8, 20):
            tri = ('E4', 'A4', 'D5') if root[b] == 'E' else ('F4', 'B4', 'E5')
            quiet = range(b, e)
            for p in tri:
                for q in quiet:
                    pass
                t.play('pad', s.pad, b * 4, d, n(p), 58, bright=.35)
        b = e
    for b, txt, v in ((2, 'A5/.5 F#5/.5 B5/2', 70), (6, 'G5/.5 C6/.5 A5/2', 66), (10, 'A5/.5 F#5/.5', 70), (14, 'A4/.5 C5/.5! G4/1', 76)):
        t.line('koto', s.koto, b * 4, txt, v, 1.0)

    def pulled(p, dur, vel):  # B5 drawn down a semitone over 300 ms
        y = s.koto(p, dur, vel)
        T = np.arange(len(y)) / SR
        rate = 2 ** (-np.clip((T - .35) / .3, 0, 1) / 12)
        pos = np.cumsum(rate)
        return np.interp(pos, np.arange(len(y)), y, right=0)
    t.play('koto', pulled, 41, 2.4, n('B5'), 76)
    for b in range(24):
        for k in range(4):
            t.drum('tick', s.wood(34 if k % 2 == 0 else 26, 980 if k % 2 == 0 else 735), b * 4 + k, pan_=-.3 if k % 2 else .3)
    for b in range(16, 24):
        if b not in (20, 21):
            t.line('osti', s.shamisen, b * 4, 'E4/.5! r/.5 B4/.5 E4/.5 F4/.5 r/.5 E4/.5 B3/.5', 66, .8)
    t.levels = dict(koto=0, ped=-5, pad=-7, osti=-4, tick=-13)
    return t.balance(), None


def jihaku():
    """After the shock: the question alone at the piano, never answered."""
    t = Track('jihaku', 66, 16, hall_=(2.6, .6), seed=16)
    t.bus('pno', gain=1.0, pan_=.05, send=.3)
    t.bus('lh', gain=.85, pan_=-.15, send=.26)
    t.bus('vc', gain=.7, pan_=-.25, send=.36)
    t.bus('str', gain=.42, send=.45)
    P = prog('Fmaj7 | Em7 | Am | G | Fmaj7 | Em7 | Dm7 | E7sus4 E7 | F | G | Em7 | Am | Dm7 | G | Cmaj7 Fmaj7 | E7sus4 E7')
    mel = ('A4/1 C5/1! G4/2 r/1 E4/1 G4/1 B4/1 C5/2 B4/1 A4/1 G4/3 r/1 A4/1 C5/1! G4/2 r/1 G4/1 B4/1 E5/1! D5/2 C5/1 A4/1 B4/2 G#4/2 '
           'A5/2! G5/1 F5/1 E5/2 D5/1 B4/1 G5/2 E5/1 B4/1 C5/4 F5/1 E5/1 D5/1 C5/1 B4/2 D5/1 G4/1 E5/1 C5/1 A4/1 C5/1 B4/3 r/1')
    t.line('pno', PIANO, 0, mel, 66, 1.05)
    for beat, d, c in spans(P):
        r = at(ch(c)[2], n('C2'))
        t.play('lh', PIANO, beat, d * 1.02, r, 46)
        v = voice(c, n('G3'), n('G4'))
        for k in range(int(d)):
            for j, p in enumerate(v if k == 0 else v[(k % len(v)):(k % len(v)) + 1]):
                t.play('lh', PIANO, beat + k + j * .02, 1.6, p, 44 if k == 0 else 38)
        for p in v:
            t.play('str', SLOWSTR, beat, d, p, 50)
    t.line('vc', CELLO, 32, 'F3/2 C4/2 B3/2 G3/2 E3/2 G3/2 A3/4 D4/2 F3/2 G3/2 B3/2 C4/2 A3/2 E3/4', 78, 1.0)
    t.levels = dict(pno=0, lh=-7, vc=-7, str=-13)
    return t.balance(), None


def haru():
    """Haru's own tune: the answer's rising fifth. She never plays the question."""
    t = Track('haru', 76, 16, hall_=(2.0, .9), seed=21)
    t.bus('fl', gain=.9, pan_=.1, send=.32)
    t.bus('gl', gain=.42, pan_=.35, send=.4)
    t.bus('pno', gain=.62, pan_=-.2, send=.24)
    t.bus('piz', gain=.5, pan_=-.35, send=.26)
    t.bus('str', gain=.4, send=.4)
    P = prog('D | Gmaj7/D | Bm7 | Em7 A7 | D | F#m7 | Gmaj7 | A7sus4 | Bm | F#m7 | Gmaj7 | D/F# | Em7 | A/C# | Gmaj7 | A7sus4')
    t.line('fl', FLUTE, 0, 'D5/.5 A5/1.5! F#5/1 E5/1 D5/1 F#5/1 B4/2 A4/.5 B4/.5 D5/1 F#5/1 E5/1 G5/2 E5/1 C#5/1 '
                             'D5/.5 A5/1.5! B5/1 A5/1 F#5/1 E5/1 C#5/2 D5/1 B4/1 F#5/2 E5/3 r/1 '
                             'B4/.5 F#5/1.5! D5/1 C#5/1 A5/2 E5/2 G5/1 F#5/1 D5/1 B4/1 A4/2 D5/2 '
                             'E5/1 G5/1 B5/2 A5/2 C#5/1 E5/1 F#5/1 D5/1 B4/2 A4/4', 80, .97)
    for b in (0, 4, 8, 12):
        t.play('gl', GLOCK, b * 4, .5, n('A6'), 62)
        t.play('gl', GLOCK, b * 4 + .5, .5, n('D7'), 46)
    for beat, d, c in spans(P):
        r = at(ch(c)[2], n('D2'))
        v = voice(c, n('A3'), n('B4'), False)
        t.play('pno', PIANO, beat, d, r, 50)
        pat = (0, 1, 2, 1, 2, 1, 0, 1)
        for k in range(int(d * 2)):
            t.play('pno', PIANO, beat + k * .5, .9, v[min(pat[k], len(v) - 1)], 44 + 6 * (k % 4 == 0))
        for k in range(1, int(d), 2):
            for p in v[-2:]:
                t.play('piz', PIZZ, beat + k, .25, p, 60)
        for p in v:
            t.play('str', SLOWSTR, beat, d, p, 48)
    t.levels = dict(fl=0, gl=-13, pno=-7, piz=-14, str=-14)
    return t.balance(), None


CUES = {f.__name__: f for f in (jinmon, kaitei, hitori, jihaku, haru)}
