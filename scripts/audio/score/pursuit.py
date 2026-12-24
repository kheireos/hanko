"""HANKO!'s score, part three: the title and the chase.

title, ronpa (rebuttal), tsuikyu (closing in), saigo (the last cross-examination), osaka.
Each returns (track, {stem: buses}); CUES pairs it with its intro.
"""
from __future__ import annotations
import band as Q
import synth as S
from synth import n
from band import parse, grid, mono, poly, gtr_lr, dia, ride

IV = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'maj7': (0, 4, 7, 11), 'm7b5': (0, 3, 6, 10), 'dim7': (0, 3, 6, 9),
      '9': (0, 4, 10, 14), 'm9': (0, 3, 10, 14), '6': (0, 4, 7, 9), 'm6': (0, 3, 7, 9), '7sus4': (0, 5, 7, 10), 'dim': (0, 3, 6)}


def ch(sym):
    s, _, b = sym.partition('/')
    i = 2 if s[1:2] in ('#', 'b') else 1
    r = n(s[:i] + '4') % 12
    return r, IV[s[i:]], (n(b + '4') % 12 if b else r)


def bars(text):
    return [b.split() for b in text.split('|') if b.strip()]


def spans(prog, start=0):
    for i, cs in enumerate(prog):
        per = 4 / len(cs)
        for j, c in enumerate(cs):
            yield (start + i) * 4 + j * per, per, c


def low(pc, lo):
    while lo % 12 != pc:
        lo += 1
    return lo


def voice(sym, lo, hi):
    r, iv, _ = ch(sym)
    t = [(r + x) % 12 for x in iv]
    if len(t) > 3:
        t = t[1:]
    return [p for p in range(lo, hi + 1) if p % 12 in t][:max(3, len(t))]


def third_below(ev, scale):
    return [(b, p, d, v - 14) for b, p, d, v in dia(ev, -2, scale)]


def stamps(t, bar, beats=(0, 1, 2), v=112):
    """pon, pon, PON"""
    for k, b in enumerate(beats):
        t.drum('stamp', Q.hanko(v + (8 if k == 2 else 0), 1.0 if k == 2 else 0), bar * 4 + b)


def mk(name, bpm, nbars, buses, **kw):
    t = S.Track(name, bpm, nbars, **kw)
    for nm, k in buses.items():
        t.bus(nm, **k)
    return t


HP = lambda f: (lambda x: S.hp(x, f))
BUS = dict(kick=dict(send=0), snare=dict(send=.10), hats=dict(send=.03, eq=HP(350)), stamp=dict(send=.14), toms=dict(send=.16), clack=dict(send=.25), taiko=dict(send=.16),
           bass=dict(send=0, duck=.35, eq=HP(38)), gtr=dict(send=.05, duck=.22, eq=lambda x: S.peak(x, 2300, .7, -3)), shami=dict(send=.12, pan_=.32, delay=(.75, .3, .10)),
           koto=dict(send=.18, pan_=-.35), saws=dict(send=.16, duck=.5, eq=lambda x: S.peak(S.hp(x, 220), 2300, .8, -3)), brass=dict(send=.16, duck=.2, pan_=-.2, eq=HP(170)),
           strs=dict(send=.22, duck=.3, eq=HP(200)), organ=dict(send=.12, duck=.4, pan_=-.3, eq=HP(220)), ep=dict(send=.16, duck=.2, pan_=.3, eq=lambda x: S.peak(S.hp(x, 190), 2400, .7, -4)),
           lead2=dict(send=.14, pan_=-.3), lead=dict(send=.13, delay=(.75, .33, .15)))


def pick(*names, **over):
    return {k: {**BUS[k], **over.get(k, {})} for k in names}


def bassline(t, beat, per, c, pat, slap_=.25, mute=.25, stop=99, hi=.7):
    r, iv, bs = ch(c)
    root = low(bs, n('E1'))
    for st, x, d, v in pat:
        if st / 4 >= min(per, stop):
            continue
        if x == 'x':  # the chord's own colour note: b7 or 6
            x = 10 if (iv[1] == 3 or 10 in iv) else 9
        if x == 7 and 6 in iv:
            x = 6
        t.play('bass', Q.bass2, beat + st / 4, d, root + x, v, slap_=hi if x == 12 else slap_, mute=mute)


# step, interval above the bass note ('x' = b7 in minor and seventh chords, 6 in major), beats, velocity
B_PUSH = ((0, 0, .5, 116), (3, 0, .25, 88), (6, 12, .4, 104), (8, 0, .4, 100), (10, 7, .4, 90), (12, 12, .4, 100), (14, 7, .4, 92))
B_STRUT = ((0, 0, .5, 114), (3, 0, .25, 86), (6, 12, .4, 104), (8, 7, .4, 94), (11, 0, .25, 86), (12, 'x', .4, 90), (14, 12, .4, 98))
B_CREEP = ((0, 0, .7, 108), (6, 0, .3, 82), (10, 7, .3, 88), (14, 12, .3, 94))
B_EIGHTHS = ((0, 0, .42, 114), (2, 0, .42, 90), (4, 0, .42, 96), (6, 12, .42, 106), (8, 0, .42, 96), (10, 0, .42, 90), (12, 12, .42, 106), (14, 0, .42, 92))


def gallop(t, beat, per, c, acc=(0, 6, 12), chug=(2, 3, 4, 8, 10, 11, 14), stop=99, v=106):
    r, iv, _ = ch(c)
    g = low(r, n('E2'))
    five = 6 if 6 in iv else 7
    for k in range(int(per * 4)):
        if k / 4 >= stop:
            break
        if k in acc:
            gtr_lr(t, 'gtr', beat + k / 4, .4, [g, g + five, g + 12], v, mute=0)
        elif k in chug:
            gtr_lr(t, 'gtr', beat + k / 4, .2, [g, g + five], v - 24, mute=1)


def chords(t, bus, fn, beat, c, hits, v, lo_='E4', hi_='F5', **kw):
    for b, d in hits:
        for p in voice(c, n(lo_), n(hi_)):
            t.play(bus, fn, beat + b, d, p, v, **kw)


def tutti(t, beats, names, lo='E1', v=114):
    """Unison hits for the whole band, no chord."""
    for k, (b, x) in enumerate(zip(beats, names)):
        d = .9 if k == len(beats) - 1 else .38
        p = low(n(x + '4') % 12, n(lo))
        t.play('bass', Q.bass2, b, d, p, v, slap_=.6)
        gtr_lr(t, 'gtr', b, d, [p + 12, p + 24], v - 4, mute=0)
        for o in (36, 48):
            if 'brass' in t.buses:
                q = p + o if p + o < 79 else p + o - 12
                t.play('brass', Q.brs, b, d, q, v, a=.012)
        t.drum('kick', Q.kick2(118), b, side=1)
        t.drum('snare', Q.gate_snare(104), b)


def crash(t, *bs):
    for b in bs:
        t.drum('hats', S.crash(112), b, .8)


def toms(t, beat, seq, v=94):
    for k, tn in enumerate(seq):
        t.drum('toms', Q.tom2(v + 4 * k, tn), beat + k / 4, 1, -.45 + .9 * k / max(1, len(seq) - 1))


HAT = lambda v: S.hat(v)
OPEN = lambda v: S.hat(v, .33)
SHK = lambda v: S.shaker(v)
CLAP = lambda v: S.clap(v)
RIM = lambda v: S.wood(v, 760)
TOP16 = 'o-x-|o-x-|o-x-|o-x-'
OFFS = '..x.|..x.|..x.|..x.'

# ====================================================================== TITLE  138 BPM, 32 bars
T_PROG = bars('F | G | E7/G# | Am | F | G | C | C | '
              'Am | G | F | E7 | Am | G | F | D7 | '
              'G | A | F#7/A# | Bm | G | A | D | D | '
              'Bm7 | E7 | Am7 | D7 | Dm7 | G7 | C | C7')
T_HOOK = ('A4/.5! C5/.5! G4/1! r/.5 A4/.5! E5/1.5! D5/.5 C5/.5 D5/.5 B4/1 r/1 | '
          'B4/.5! D5/.5! G#4/1! r/.5 B4/.5! F5/1.5! E5/.5 D5/.5 C5/.5 A4/1 r/1 | '
          'A4/.5! C5/.5! G4/1! r/.5 A4/.5! G5/1.5! F5/.5 E5/.5 D5/.5 E5/.5 D5/1 r/.5 | '
          'C5/.5! E5/.5! C5/.5 D5/.5 E5/1! D5/.5 C5/.5 | G4/.5! r/.5 B4/.5! r/.5 C5/1! r/1')
T_VERSE = ('E5/.5! E5/.25 D5/.25 C5/.5 A4/.5 C5/.5 D5/.5 E5/.5 C5/.5 | D5/1! B4/.5 D5/.5 G4/1 r/1 | '
           'C5/.5! C5/.25 B4/.25 A4/.5 F4/.5 A4/.5 B4/.5 C5/.5 A4/.5 | B4/1! G#4/.5 B4/.5 E4/1 r/1 | '
           'E5/.5! E5/.25 D5/.25 C5/.5 E5/.5 A5/1! G5/.5 E5/.5 | D5/.5! G5/.5 B5/.5 G5/.5 D5/1 r/1 | '
           'C5/.5! F5/.5 A5/1! G5/.5 F5/.5 E5/.5 C5/.5 | F#5/.5! D5/.5 C5/.5 A4/.5 r/2')
T_COUNTER = 'F4/2 A4/2 | B4/2 G4/2 | G#4/2 D5/2 | C5/2 E4/2 | F4/2 A4/2 | B4/2 G4/2 | G4/2 E4/2 | r/4'
T_TURN_SHAMI = 'B4/.5! D5/.5! A4/1 r/2 | r/4 | A4/.5! C5/.5! G4/1 r/2 | r/4'
T_TURN_KOTO = 'r/4 | r/2 B4/.5! D5/.5! G#4/1 | r/4 | r/2 A4/.5! C5/.5! F#4/1'
T_TURN_LEAD = 'D5/.5! F5/.5! C5/1 r/.5 D5/.5 F5/.5 A5/.5 | G5/1.5! F5/.5 D5/.5 B4/.5 G4/.5 B4/.5 | C5/.5! E5/.5 G5/.5! r/.5 E5/.5 r/.5 C5/.5 r/.5 | Bb4/.5! r/.5 Bb4/.5! r/.5 C5/1! r/1'


def title():
    t = mk('title', 138, 32, pick('kick', 'snare', 'hats', 'stamp', 'toms', 'bass', 'gtr', 'brass', 'koto', 'shami', 'saws', 'strs', 'lead', 'lead2'), hall_=(1.1, 1.0), seed=2)
    A, A2 = parse(T_HOOK), parse(T_HOOK, 64, tr=2)
    for ev in (A, A2):
        mono(t, 'lead', Q.lead2, ev)
        poly(t, 'shami', Q.shami, [(b, p, d, v - 6) for b, p, d, v in ev if v > 105])
    mono(t, 'lead2', Q.lead2, third_below(A2, 'D E F# G A B C#'), bright=.8)
    poly(t, 'shami', Q.shami, parse(T_VERSE, 32, 104))
    poly(t, 'koto', Q.koto, parse(T_VERSE, 32, 92, -12))
    for st, tr in ((0, 0), (64, 2)):
        for o in (0, -12):
            poly(t, 'strs', Q.strs, parse(T_COUNTER, st, 84, tr + o), legato=.98)
    poly(t, 'shami', Q.shami, parse(T_TURN_SHAMI, 96, 104))
    poly(t, 'koto', Q.koto, parse(T_TURN_KOTO, 96, 110))
    mono(t, 'lead', Q.lead2, parse(T_TURN_LEAD, 112))
    for beat, per, c in spans(T_PROG):
        bar = int(beat // 4)
        if bar in (7, 23, 31):
            continue
        bassline(t, beat, per, c, B_STRUT, stop=2 if bar == 15 else 99)
        if bar < 24 and bar != 15:
            chords(t, 'brass', Q.brs, beat, c, ((1.5, .3), (3, .3)) if not 8 <= bar < 16 else ((.5, .2), (1.5, .2), (2.5, .2), (3.5, .2)), 92, a=.012)
        if bar < 8 or bar >= 16:
            chords(t, 'saws', Q.ssaw, beat, c, ((0, 3.8),), 72, 'E4', 'E5', lo=500)
            gallop(t, beat, per, c, (0, 6), (3, 8, 11, 14))
    for bar, u in ((7, 'G B C'), (23, 'A C# D'), (31, 'Bb Bb C')):
        tutti(t, [bar * 4 + x for x in (0, 1, 2)], u.split())
        stamps(t, bar)
    toms(t, 127, (150, 130, 110, 90))  # the one fill, at the loop point
    for bar in range(32):
        b = bar * 4
        if bar in (7, 23, 31):
            continue
        if 8 <= bar < 16:
            grid(t, 'kick', b, 'X...|..x.|x...|..x.' if bar < 15 else 'X...|..x.|....|....', Q.kick2, side=1)
            grid(t, 'snare', b, '....|x...|....|x...' if bar < 15 else '....|x...|....|....', CLAP)
            grid(t, 'hats', b, 'x.o.|x.o.|x.o.|x.o.' if bar < 15 else 'x.o.|x.o.|....|....', HAT, 1, .2)
            if bar < 15:
                grid(t, 'stamp', b, '..o.|..x.|..o.|..xo' if bar % 2 else '....|..x.|....|..x.', lambda v: Q.hanko(v))
            else:
                stamps(t, bar, (2, 2.5, 3))
                t.drum('stamp', Q.ding(112), b + 3.5, .6, .3)
        elif 24 <= bar < 28:
            grid(t, 'kick', b, 'X..x|..x.|x...|..x.', Q.kick2, side=1)
            grid(t, 'snare', b, '....|x...|....|x..-', CLAP)
            grid(t, 'hats', b, 'x-o-|x-o-|x-o-|x-o-', HAT, 1, .2)
        else:
            grid(t, 'kick', b, 'X..x|..x.|x..x|..x.' if bar < 16 else 'X...|X...|X...|X.x.', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X..-|....|X.-.', Q.gate_snare)
            grid(t, 'snare', b, '....|x...|....|x...', CLAP, .8)
            grid(t, 'hats', b, OFFS, OPEN, .8, .2)
            grid(t, 'hats', b, TOP16, SHK, 1, -.35)
    crash(t, 0, 32, 64, 112)
    Q.balance(t, {'lead': (1, 'p'), 'lead2': (-7, 'p'), 'shami': (-3, 'p'), 'koto': (-6, 'p'), 'strs': (-8.5, 'p'), 'saws': (-11, 'p'), 'brass': (-6.5, 'p'), 'gtr': (-9.5, 'p'), 'bass': (-1, 'f'),
                  'kick': (-1.5, 'f'), 'snare': (-3.5, 'p'), 'hats': (-13, 'p'), 'toms': (-7, 'p'), 'stamp': (-5, 'p')})
    ride(t, ['lead', 'lead2', 'shami', 'brass', 'saws'], 16, 24, 1.5)
    return t, {'all': list(t.buses)}


def title_intro(src):
    """Two bars: Ollie asks, the desk answers."""
    t = mk('title_i', 138, 4, {k: vars_of(b) for k, b in src.buses.items()}, hall_=src.hall, seed=2)
    for b in t.buses.values():
        b.gain *= 1.7
    poly(t, 'shami', Q.shami, parse('A4/.5 C5/.5! G4/1? r/2', 0, 104))
    poly(t, 'koto', Q.koto, parse('A3/.5 C4/.5! G3/1? r/2', 0, 100))
    stamps(t, 0, (2, 2.5, 3), 116)
    toms(t, 5, (170, 170, 140, 140, 115, 115, 90, 90, 90, 90), 88)
    t.drum('hats', S.riser(3 * 60 / 138, 100), 5, .8)
    return t, 2


def vars_of(b):
    return dict(gain=b.gain, pan_=b.pan, send=b.send, duck=b.duck, eq=b.eq, delay=b.delay, width=b.width)


# ====================================================================== RONPA  126 BPM, 24 bars, one-bar intro
R_PROG = bars('Am | F | Dm7 | E7 | Am | F | Dm7 | G7 | '
              'C | Em7 | F | G | Am | F | G7sus4 | G7 | '
              'Am7 | Fmaj7 | Dm7 | G | Am7 | Fmaj7 | Bm7b5 | E7')
R_A = ('A4/.5 C5/.5! G4/.5? r/.5 A4/.25 C5/.25 D5/.5! C5/.5 A4/.5 | C5/.75! A4/.75 F4/.5 G4/.5 A4/.5 r/1 | '
       'D5/.5 F5/.5! C5/.5? r/.5 D5/.25 F5/.25 G5/.5! F5/.5 D5/.5 | E5/.75! D5/.75 B4/.5 G#4/.5 B4/.5 r/1 | '
       'A4/.5 C5/.5! G4/.5? r/.5 A4/.25 C5/.25 D5/.5! C5/.5 D5/.5 | F5/.75! E5/.75 C5/.5 A4/.5 C5/.5 r/1 | '
       'D5/.5! E5/.5 F5/.5 A5/1! G5/.5 F5/.5 E5/.5 | D5/.75! F5/.75 B4/.5 D5/.5! G5/.5! r/1')
R_B = ('A4/.5! C5/.5! G5/1.5! E5/.5 D5/.5 C5/.5 | D5/.75! E5/.75 G4/.5 B4/1 r/1 | '
       'A4/.5! C5/.5! A5/1.5! G5/.5 F5/.5 C5/.5 | D5/.75! G5/.75 F5/.5 D5/1 r/1 | '
       'E5/.5! C5/.5 A4/.5 C5/.5 E5/.5! G5/.5 A5/.5 G5/.5 | F5/.75! A5/.75 G5/.5 F5/.5 E5/.5 D5/.5 C5/.5 | '
       'A4/.5 E5/2.5! D5/.5 C5/.5 | B4/1.5! D5/.5 G4/1 r/1')
R_FILL = 'r/4 | r/3 C5/.25! D5/.25 E5/.25 G5/.25 | r/4 | r/3 B4/.25! D5/.25 F5/.25 E5/.25 | r/4 | r/3 A5/.25! G5/.25 F5/.25 C5/.25'
R_COUNTER = ('r/1 E4/.5! G4/.5 C5/1 E5/1 | G4/2 r/1 D5/.5! E5/.5 | r/1 F4/.5! A4/.5 C5/1 F5/1 | B4/2 r/1 B4/.5! D5/.5 | '
             'C5/2 E5/1 C5/1 | A4/2 C5/1 A4/1 | r/1 D4/.5! F4/.5 G4/1 C5/1 | D5/1.5! B4/.5 G4/1 r/1')
R_TAIL_SHAMI = ('A4/.5 C5/.5! G4/.5? r/2.5 | r/4 | r/2 D5/.25! C5/.25 A4/.25 C5/.25 D5/.5 r/.5 | r/4 | '
                'A4/.5 C5/.5! G4/.5? r/2.5 | r/4 | r/2 F5/.25! D5/.25 B4/.25 D5/.25 A4/.5 r/.5 | r/4')


def ronpa():
    t = mk('ronpa', 126, 24, pick('kick', 'snare', 'hats', 'stamp', 'toms', 'bass', 'gtr', 'brass', 'shami', 'saws', 'ep', 'lead', 'lead2'), hall_=(1.0, .9), seed=5)
    mono(t, 'lead', Q.lead2, parse(R_A))
    B = parse(R_B, 32, 100)
    mono(t, 'lead', Q.lead2, B)
    mono(t, 'lead2', Q.lead2, third_below([e for e in B if e[0] < 56], 'C D E F G A B'), bright=.8)
    poly(t, 'shami', Q.shami, parse(R_FILL, 0, 102))
    poly(t, 'brass', Q.brs, parse(R_COUNTER, 32, 96), a=.02)
    poly(t, 'shami', Q.shami, parse(R_TAIL_SHAMI, 64, 100))
    for beat, per, c in spans(R_PROG):
        bar = int(beat // 4)
        tail = bar >= 16
        bassline(t, beat, per, c, B_CREEP if tail else B_PUSH, mute=.35 if tail else .25)
        if not tail:
            gallop(t, beat, per, c)
            chords(t, 'saws', Q.ssaw, beat, c, ((0, 1.3), (1.5, .8), (3, .8)), 84)
        else:
            chords(t, 'ep', S.ep, beat, c, ((.5, .3), (2.5, .3), (3, .5)), 78, 'C4', 'C5')
            g = low(ch(c)[0], n('E2'))
            for st, v in ((0, 88), (3, 70), (6, 80), (10, 74), (13, 70)):
                gtr_lr(t, 'gtr', beat + st / 4, .15, [g, g + (6 if 'b5' in c else 7)], v, mute=1, drive=4)
    for bar in range(24):
        b = bar * 4
        if bar < 8:
            grid(t, 'kick', b, 'X..x|..x.|x..x|..x.', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X..-|.-..|X.-.', Q.gate_snare)
            grid(t, 'hats', b, 'x-o-|x-o-|x-o-|x-o-', HAT, 1, .2)
        elif bar < 16:
            grid(t, 'kick', b, 'X...|X...|X...|X.x.', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X..-|.-..|X..-', Q.gate_snare)
            grid(t, 'snare', b, '....|x...|....|x...', CLAP, .9)
            grid(t, 'hats', b, OFFS, OPEN, .9, .2)
            grid(t, 'hats', b, TOP16, SHK, 1, -.35)
        else:  # Ollie explains: stamps and a clap, no lead
            grid(t, 'kick', b, 'X...|..x.|..x.|....', Q.kick2, side=1)
            grid(t, 'snare', b, '....|o...|....|o...', CLAP)
            grid(t, 'stamp', b, '....|....|....|..o.' if bar % 2 == 0 else '....|....|...o|..x.', lambda v: Q.hanko(v), .8)
            grid(t, 'hats', b, 'o.-.|o.-.|o.-.|o.-.', HAT, 1, .2)
    grid(t, 'snare', 92, '....|....|x.x.|xxXX', lambda v: S.snare(v), .7)  # the one fill
    crash(t, 0, 32)
    Q.balance(t, {'lead': (0, 'p'), 'lead2': (-7, 'p'), 'shami': (-2.5, 'p'), 'brass': (-6, 'p'), 'saws': (-9.5, 'p'), 'ep': (-8, 'p'), 'gtr': (-8, 'p'), 'bass': (-1, 'f'),
                  'kick': (-1.5, 'f'), 'snare': (-3.5, 'p'), 'hats': (-13, 'p'), 'stamp': (-7, 'p')})
    ride(t, ['lead', 'lead2', 'brass', 'saws', 'hats', 'snare'], 8, 16, 1.5)
    ride(t, ['shami', 'ep', 'gtr', 'bass', 'snare', 'stamp', 'hats'], 16, 24, 3.5)
    return t, {'all': list(t.buses)}


def ronpa_intro(src):
    """The sting: A, C, G for the whole band, then a silent beat, then the pick-up."""
    t = mk('ronpa_i', 126, 3, {k: vars_of(b) for k, b in src.buses.items()}, hall_=src.hall, seed=5)
    tutti(t, (0, .5, 1), ('A', 'C', 'G'), v=120)
    stamps(t, 0, (0, .5, 1), 118)
    grid(t, 'snare', 0, '....|....|....|xxXX', lambda v: S.snare(v), .8)
    t.play('shami', Q.shami, 3, .2, n('E5'), 108); t.play('shami', Q.shami, 3.5, .2, n('G5'), 112)
    return t, 1


# ====================================================================== TSUIKYU  144 BPM, 32 bars
K_PROG = bars('Am | Am | Bb | Bb | C7 | C7 | Dm | Dm | '
              'Am | Am | Bb | Bb | C7 | C7 | Dm | E7 | '
              'Am | Am | Bb | Bb | Am | Am | Bb | E7 | '
              'E | F/E | F#dim/E | G/E | G#dim/E | Am/E | Bb/E | E7')
K_RIFF = ('A4/.25 C5/.25! G4/.5 r/.5 A4/.25 C5/.25! G4/.5 r/.5 Bb4/.5! A4/.5 | '
          'A4/.25 C5/.25! G4/.5 r/.5 A4/.25 C5/.25! G4/.5 r/.5 D5/.5! C5/.5')
K_SCALE = 'A Bb C D E F G'
K_LEAD = ('r/1 E5/1! F5/1 E5/1 | C5/1.5! D5/.5 E5/1 r/1 | r/1 F5/1! G5/1 F5/1 | D5/1.5! E5/.5 F5/1 r/1 | '
          'r/1 G5/1! A5/1 G5/1 | E5/1.5! F5/.5 G5/1 r/1 | A5/1.5! G5/.5 F5/1 D5/1 | G#5/1! F5/1 D5/1 B4/1')
K_QUIET = ('A4/.25 C5/.25! G4/.5? r/3 | r/4 | Bb4/.25 D5/.25! A4/.5? r/3 | r/4 | A4/.25 C5/.25! G4/.5? r/3 | r/2 A4/.25 C5/.25! G4/.5? r/1 | '
           'Bb4/.25 D5/.25! A4/.5? r/1 Bb4/.25 D5/.25! A4/.5? r/1 | A4/.25 C5/.25! G#4/.5! r/.5 A4/.25 C5/.25! G#4/.5! r/.5 G#4/.5! G#4/.5!')
K_CLIMB = ('E5', 'F5', 'F#5', 'G5', 'G#5', 'A5', 'Bb5')
K_RUN = 'E5/.25! F5/.25 G#5/.25 B5/.25 E5/.25 G#5/.25 B5/.25 D6/.25 G#5/.25 B5/.25 E6/.5! r/1'


def climb_events():
    out = []
    for i, p in enumerate(K_CLIMB):
        b = 96 + 4 * i
        if i < 4:
            out += [(b, n(p), .5, 112), (b + 1, n(p), .5, 112), (b + 2, n(p), 1.0, 120)]
        else:
            out += [(b + s / 4, n(p) - k % 2, .4, 118 - 14 * (k % 2)) for k, s in enumerate((0, 3, 6, 9, 12, 14))]
    return out + parse(K_RUN, 124)


def tsuikyu():
    t = mk('tsuikyu', 144, 32, pick('kick', 'snare', 'hats', 'stamp', 'clack', 'taiko', 'bass', 'gtr', 'brass', 'shami', 'organ', 'strs', 'lead', shami=dict(pan_=.22)), hall_=(1.1, .9), seed=3)
    for i, step in enumerate((0, 1, 2, 3, 0, 1, 2, 3)):
        ev = dia(parse(K_RIFF, i * 8, 100), step, K_SCALE)
        if i == 7:  # bar 16 is E7: the riff stops and lets the lead turn
            ev = [e for e in ev if e[0] < 60]
        poly(t, 'shami', Q.shami, ev, legato=.8)
        for b, p, d, v in ev:
            gtr_lr(t, 'gtr', b, d * .8, [p - 24, p - 17], v - 4, mute=0 if v > 108 else 1, drive=6)
            t.play('bass', Q.bass2, b, d * .85, p - 36 if p - 36 >= n('E1') else p - 24, v + 4, slap_=.35, mute=.3)
    poly(t, 'shami', Q.shami, parse(K_QUIET, 64, 104), legato=.8)
    mono(t, 'lead', Q.lead2, parse(K_LEAD, 32, 98))
    L = climb_events()
    mono(t, 'lead', Q.lead2, L, glide=False)
    poly(t, 'shami', Q.shami, [(b, p - 12, d, v) for b, p, d, v in L], legato=.8)
    for beat, per, c in spans(K_PROG):
        bar = int(beat // 4)
        if bar == 15:
            bassline(t, beat, per, c, B_EIGHTHS)
            gallop(t, beat, per, c)
        if 16 <= bar < 24:
            root = low(ch(c)[2], n('E1'))
            for k in range(8):
                t.play('bass', Q.bass2, beat + k / 2, .3, root, 108 if k % 4 == 0 else 82, slap_=.1, mute=.5)
        if bar >= 24:
            for k in range(16 if bar < 31 else 11):
                if bar >= 28 or k % 4 != 3:
                    t.play('bass', Q.bass2, beat + k / 4, .2, n('E1') + (12 if k % 8 == 6 else 0), 112 if k % 4 == 0 else 88, slap_=.25, mute=.4)
                    gtr_lr(t, 'gtr', beat + k / 4, .18, [n('E2'), n('B2')], 102 if k % 4 == 0 else 80, mute=1)
            if bar < 31:
                chords(t, 'organ', S.organ, beat, c, ((0, 3.9),), 84 + 3 * (bar - 24))
                for p in voice(c, n('E4'), n('F5')):
                    t.play('strs', Q.strs, beat, 3.9, p + 12, 86 + 4 * (bar - 24), trem=144 / 60 * 4)
        elif 8 <= bar < 16:
            chords(t, 'organ', S.organ, beat, c, ((0, .3), (1.5, .3), (3, .3)), 86)
            chords(t, 'strs', Q.strs, beat, c, ((0, 3.8),), 76)
    for bar in range(32):
        b = bar * 4
        if bar < 16:
            grid(t, 'kick', b, 'X.x.|..X.|x...|X.x.', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X..-|.-..|X..-', Q.gate_snare, 1 if bar >= 8 else .8)
            grid(t, 'hats', b, 'x-o-|x-o-|x-o-|x-o-', HAT, 1, .2)
            if bar >= 8:
                grid(t, 'hats', b, OFFS, OPEN, .8, .2)
            if bar % 2 == 0:
                t.drum('taiko', Q.taiko2(112, rim=.4), b)
            else:
                grid(t, 'taiko', b, '....|....|....|x.x.', lambda v: Q.taiko2(v, rim=.4))
        elif bar < 24:
            grid(t, 'kick', b, 'X...|....|x...|....', Q.kick2, side=1)
            grid(t, 'taiko', b, 'X...|....|....|..x.' if bar % 2 else 'X...|....|....|....', lambda v: Q.taiko2(v, rim=.4))
            grid(t, 'clack', b, '....|x...|....|x...', lambda v: S.wood(v, 1180), .6, .2)
            grid(t, 'hats', b, 'o---|o---|o---|o---', HAT, 1, .2)
        elif bar < 31:
            grid(t, 'kick', b, 'X...|X...|X...|X...', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X...|....|X...' if bar < 28 else 'x...|X...|x...|X...', Q.gate_snare)
            grid(t, 'taiko', b, 'X..x|..x.|X..x|..x.', lambda v: Q.taiko2(v, rim=.5))
            grid(t, 'hats', b, OFFS, OPEN, .9, .2)
            grid(t, 'hats', b, 'x---|x---|x---|x---', SHK, 1, -.35)
            for x in {24: (3,), 25: (3,), 26: (1, 3), 27: (1, 3), 28: (1, 2, 3), 29: (.5, 1.5, 2.5, 3.5), 30: [x / 2 for x in range(8)]}[bar]:
                t.drum('clack', S.wood(76 + 6 * (bar - 24), 1180), b + x, 1.0, .2)
        else:  # the one fill: a run, a dead stop, one clack
            grid(t, 'kick', b, 'X...|X...|X.X.|....', Q.kick2, side=1)
            grid(t, 'snare', b, 'xxxx|xxxx|XXX.|....', lambda v: S.snare(v), .75)
            t.drum('clack', S.wood(122, 1180), b + 3, 1.2)
    crash(t, 0, 32, 96)
    t.drum('hats', S.riser(8 * 60 / 144, 100), 88, .7)
    Q.balance(t, {'lead': (0, 'p'), 'strs': (-7, 'p'), 'organ': (-9, 'p'), 'gtr': (-7, 'p'), 'shami': (-2, 'p'), 'bass': (-.5, 'f'), 'kick': (-1.5, 'f'), 'taiko': (-6, 'p'),
                  'snare': (-3.5, 'p'), 'hats': (-13.5, 'p'), 'clack': (-9, 'p')})
    ride(t, ['lead', 'shami', 'strs', 'organ', 'snare'], 24, 32, 1.5)
    ride(t, ['kick', 'bass', 'gtr'], 24, 32, -2)
    ride(t, ['taiko'], 24, 32, -2)
    ride(t, ['shami', 'clack', 'taiko', 'bass', 'hats'], 16, 24, 3)
    ride(t, ['strs', 'organ'], 28, 32, .8)
    return t, {'bed': ['kick', 'snare', 'hats', 'clack', 'taiko', 'bass', 'gtr', 'shami'], 'lead': ['organ', 'strs', 'lead', 'brass', 'stamp']}


def tsuikyu_intro(src):
    """The sting again, but the third stab jams a semitone high."""
    t = mk('tsuikyu_i', 144, 3, {k: vars_of(b) for k, b in src.buses.items()}, hall_=src.hall, seed=3)
    t.buses['brass'].gain = src.buses['lead'].gain * .8
    t.buses['stamp'].gain = src.buses['clack'].gain
    tutti(t, (0, .5, 1), ('A', 'C', 'G#'), v=120)
    stamps(t, 0, (0, .5, 1), 118)
    grid(t, 'taiko', 0, '....|....|x.x.|xxXX', lambda v: Q.taiko2(v, rim=.5))
    return t, 1


# ====================================================================== SAIGO  152 BPM, 40 bars, two-bar intro
G_PROG = bars('Bm | Bm | G | A | Bm | Bm | Em | F#7 | '
              'Em7 | F#m7 | G | A | '
              'D | A | Bm | F#7/A# | G | D/F# | Em7 | A | '
              'Bm | G | D | A | Bm | G | Em7 | F#7 | '
              'Em7 | F#m7 | G | B7 | '
              'E | B | C#m | G#7/C | A | E/G# | F#m7 | F#7')
G_SCALE = 'B C# D E F# G A'
G_RIFF = ('B4/.25 D5/.25! A4/.5 r/.5 B4/.25 D5/.25! A4/.5 r/.5 C#5/.5! B4/.5 | '
          'B4/.25 D5/.25! A4/.5 r/.5 B4/.25 D5/.25! A4/.5 r/.5 E5/.5! D5/.5')
G_PRE = 'G4/.5 B4/.5! E5/1 r/.5 D5/.5 E5/.5 G5/.5 | F#5/1.5! E5/.5 C#5/1 A4/1 | B4/.5 D5/.5! G5/1 r/.5 F#5/.5 G5/.5 B5/.5 | A5/1.5! G5/.5 E5/1 C#5/1'
G_PRE2 = 'G4/.5 B4/.5! E5/1 r/.5 D5/.5 E5/.5 G5/.5 | F#5/1.5! E5/.5 C#5/1 A4/1 | B4/.5 D5/.5! G5/1 r/.5 F#5/.5 G5/.5 B5/.5 | A5/1! F#5/1 D#5/1! r/1'
G_CHORUS = ('B4/.5 D5/.5! A4/1 B4/.5 F#5/1.5! | E5/.75! F#5/.25 E5/.5 D5/.5 C#5/1 r/1 | '
            'B4/.5 D5/.5! A4/1 B4/.5 A5/1.5! | G5/.5! F#5/.5 E5/.5 C#5/.5 A#4/1 r/1 | '
            'B4/.5 D5/.5! G5/1! F#5/.5 D5/.5 B4/.5 D5/.5 | F#5/1.5! E5/.5 D5/1 A4/1 | '
            'G5/.75! F#5/.75 E5/.5 B4/.5 D5/.5 E5/.5 F#5/.5')
G_END1 = 'E5/2! C#5/1 A4/1'
G_END2 = 'E5/.5! r/.5 E5/.5! r/.5 E5/1! r/1'
G_COUNTER = ('r/2.5 D4/.5! F#4/.5 A4/.5 | A4/2 r/1 E4/.5! A4/.5 | r/2.5 B3/.5! D4/.5 F#4/.5 | A#3/1 C#4/1 E4/1 F#4/1 | '
             'D4/2 G4/2 | A4/1.5! G4/.5 F#4/2 | B4/2 G4/1 B4/1')
G_BREAK = ('B4/.5 D5/.5! A4/.5? r/2.5 | r/4 | r/2 A4/.25! B4/.25 D5/.25 E5/.25 F#5/.5 r/.5 | r/4 | '
           'B4/.5 D5/.5! A4/.5? r/2.5 | r/4 | r/2 G5/.25! E5/.25 D5/.25 B4/.25 E5/.5 r/.5 | r/4')


def saigo():
    t = mk('saigo', 152, 40, pick('kick', 'snare', 'hats', 'stamp', 'clack', 'taiko', 'bass', 'gtr', 'brass', 'shami', 'saws', 'strs', 'ep', 'lead', 'lead2', shami=dict(pan_=.22)), hall_=(1.1, .95), seed=4)
    riffs = [(0, 0), (8, -2), (16, 0), (24, 3)]  # start beat, scale steps: Bm, G, Bm, Em
    for s, step in riffs:
        ev = dia(parse(G_RIFF, s, 100), step, G_SCALE)
        if s == 8:
            ev = [e for e in ev if e[0] < 12] + [(b + 4, p, d, v) for b, p, d, v in dia(parse(G_RIFF.split('|')[1], 8, 100), -1, G_SCALE)]
        if s == 24:
            ev = [e for e in ev if e[0] < 28] + parse('F#4/.25 A#4/.25! E4/.5 r/.5 F#4/.25 A#4/.25! E4/.5 r/.5 C#5/.5! A#4/.5', 28, 100)
        poly(t, 'shami', Q.shami, ev, legato=.8)
        for b, p, d, v in ev:
            gtr_lr(t, 'gtr', b, d * .8, [p - 24, p - 17] if p - 24 >= n('E2') else [p - 12, p - 5], v - 4, mute=0 if v > 108 else 1, drive=6)
    mono(t, 'lead', Q.lead2, parse(G_PRE, 32, 92))
    mono(t, 'lead', Q.lead2, parse(G_PRE2, 112, 94))
    C1 = parse(G_CHORUS + ' | ' + G_END1, 48, 98)
    C2 = parse(G_CHORUS + ' | ' + G_END2, 128, 102, tr=2)
    for ev in (C1, C2):
        mono(t, 'lead', Q.lead2, ev)
    mono(t, 'lead2', Q.lead2, third_below(C2[:-3], 'E F# G# A B C# D#'), bright=.85)
    poly(t, 'shami', Q.shami, [(b, p, d, v - 4) for b, p, d, v in C2 if v > 110])
    for st, tr in ((48, 0), (128, 2)):
        poly(t, 'brass', Q.brs, parse(G_COUNTER, st, 94, tr), a=.02)
    poly(t, 'shami', Q.shami, parse(G_BREAK, 80, 100))
    for beat, per, c in spans(G_PROG):
        bar = int(beat // 4)
        if bar == 39:
            continue
        brk = 20 <= bar < 28
        bassline(t, beat, per, c, B_CREEP if brk else B_EIGHTHS if bar < 8 else B_PUSH, mute=.35 if brk else .25)
        if 8 <= bar < 20 or bar >= 28:
            gallop(t, beat, per, c, stop=3 if bar == 31 else 99)
        if 12 <= bar < 20 or bar >= 32:
            chords(t, 'saws', Q.ssaw, beat, c, ((0, 1.3), (1.5, .8), (3, .8)), 86)
            chords(t, 'strs', Q.strs, beat, c, ((0, 3.9),), 74, 'B4', 'B5')
        elif 8 <= bar < 12 or 28 <= bar < 32:
            chords(t, 'strs', Q.strs, beat, c, ((0, 3.8),), 70 + 4 * ((bar - 8) % 20))
        if brk:
            chords(t, 'ep', S.ep, beat, c, ((.5, .3), (2.5, .3), (3, .5)), 80, 'B3', 'B4')
    tutti(t, (156, 157, 158), ('F#', 'F#', 'F#'), v=118)
    stamps(t, 39)
    chords(t, 'brass', Q.brs, 158, 'F#7', ((0, .9),), 104, a=.012)
    for bar in range(39):
        b = bar * 4
        if bar < 8:
            grid(t, 'kick', b, 'X...|x.x.|..x.|x...', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X..-|.-..|X..-', Q.gate_snare, .85)
            grid(t, 'hats', b, 'x-o-|x-o-|x-o-|x-o-', HAT, 1, .2)
            if bar % 2 == 0:
                t.drum('taiko', Q.taiko2(108, rim=.4), b)
        elif bar < 12 or 28 <= bar < 32:
            k = (bar - 8) % 20
            grid(t, 'kick', b, 'X...|X...|X...|X...' if bar != 31 else 'X...|X...|X...|....', Q.kick2, side=1)
            grid(t, 'snare', b, ('x...|x...|x...|x...', 'x...|x...|x...|x...', 'x.x.|x.x.|x.x.|x.x.', 'xxxx|xxxx|XXXX|....')[k], lambda v: S.snare(v, snap=.8), .5 + .08 * k)
            grid(t, 'hats', b, 'o.x.|o.x.|o.x.|o.x.', HAT, 1, .2)
        elif bar < 20 or bar >= 32:
            grid(t, 'kick', b, 'X...|X...|X...|X.x.', Q.kick2, side=1)
            grid(t, 'snare', b, '....|X..-|.-..|X..-', Q.gate_snare)
            grid(t, 'snare', b, '....|x...|....|x...', CLAP, .9)
            grid(t, 'hats', b, OFFS, OPEN, .9, .2)
            grid(t, 'hats', b, TOP16, SHK, 1, -.35)
            if bar >= 32:
                grid(t, 'taiko', b, 'X..x|..x.|X..x|..x.', lambda v: Q.taiko2(v, rim=.5))
        else:
            grid(t, 'kick', b, 'X...|..x.|..x.|....', Q.kick2, side=1)
            grid(t, 'clack', b, '....|x...|....|x...', lambda v: S.wood(v, 1180), .6, .2)
            grid(t, 'stamp', b, '....|....|....|..o.' if bar % 2 == 0 else '....|....|...o|..x.', lambda v: Q.hanko(v), .8)
            grid(t, 'hats', b, 'o.-.|o.-.|o.-.|o.-.', HAT, 1, .2)
    crash(t, 0, 48, 128)
    t.drum('hats', S.riser(16 * 60 / 152, 100), 112, .7)
    Q.balance(t, {'lead': (0, 'p'), 'lead2': (-7, 'p'), 'brass': (-6, 'p'), 'strs': (-9, 'p'), 'saws': (-9.5, 'p'), 'ep': (-8, 'p'), 'gtr': (-7.5, 'p'), 'shami': (-2.5, 'p'), 'bass': (-1, 'f'), 'kick': (-1.5, 'f'),
                  'taiko': (-7, 'p'), 'snare': (-3.5, 'p'), 'hats': (-13, 'p'), 'clack': (-10, 'p'), 'stamp': (-7, 'p')})
    ride(t, ['lead', 'brass', 'saws', 'snare', 'hats'], 12, 20, 1.0)
    ride(t, ['lead', 'lead2', 'brass', 'saws', 'snare', 'hats', 'strs'], 32, 40, 2.2)
    ride(t, ['snare'], 28, 32, -2)
    ride(t, ['kick', 'bass', 'taiko'], 32, 40, -2.5)
    ride(t, ['shami', 'ep', 'bass', 'stamp', 'clack', 'hats', 'kick'], 20, 28, 3)
    return t, {'bed': ['kick', 'snare', 'hats', 'stamp', 'clack', 'taiko', 'bass', 'gtr', 'shami', 'ep'], 'lead': ['brass', 'saws', 'strs', 'lead', 'lead2']}


def saigo_intro(src):
    """Tsuikyu's riff, one bar in A, then a whole step up."""
    t = mk('saigo_i', 152, 4, {k: vars_of(b) for k, b in src.buses.items()}, hall_=src.hall, seed=4)
    for s, tr in ((0, -2), (4, 0)):
        ev = parse(G_RIFF.split('|')[0], s, 104, tr)
        poly(t, 'shami', Q.shami, ev, legato=.8)
        for b, p, d, v in ev:
            gtr_lr(t, 'gtr', b, d * .8, [p - 24, p - 17], v, mute=0 if v > 108 else 1, drive=6)
            t.play('bass', Q.bass2, b, d * .85, p - 36 if p - 36 >= n('E1') else p - 24, v + 4, slap_=.35, mute=.3)
        grid(t, 'kick', s, 'X.x.|..X.|x...|X...', Q.kick2, side=1)
    grid(t, 'taiko', 4, 'X...|x...|x.x.|xxXX', lambda v: Q.taiko2(v, rim=.5))
    crash(t, 0)
    return t, 2


# ====================================================================== OSAKA  120 BPM shuffle, 28 bars (the existing tune, rearranged)
O_PROG = bars('F | D7 | Gm7 | C7 | F | D7 | G7 | C7 | F | D7 | Gm7 | C7 | Am7 | D7 | Gm7 C7 | F | '
              'Bb | Bdim7 | F | D7 | G7 | C7 | F D7 | Gm7 C7 | Bb | C7 | F | C7')
O_STRUT = 'D5/.5! r/.5 F5/.5! r/.5 C5/1! r/.5 A4/.5 '
O_CL = ((0, O_STRUT + 'F4/.5 A4/.5 C5/.5 D5/.5 C5/1 r/1 ' + O_STRUT + 'G4/.5 Bb4/.5 D5/.5 E5/.5 C5/2'),
        (32, O_STRUT + 'F4/.5 A4/.5 C5/.5 Eb5/.5 D5/1 r/1 E5/.5 G5/.5 D5/1 C5/.5 A4/.5 Bb4/.5 G4/.5 A4/2 r/2'),
        (64, 'D5/1 F5/1 Bb5/2 B4/1 D5/1 Ab5/2 A5/1.5 F5/.5 C5/1 A4/1 F#5/1 D5/1 C5/2 G5/1 F5/.5 D5/.5 B4/1 G4/1 C5/.5 Bb4/.5 G4/.5 E4/.5 C4/2 ' + O_STRUT),
        (96, 'Bb4/.5 D5/.5 F5/.5 G5/.5 A5/1 r/1 C5/.5 E5/.5 G5/.5 Bb5/.5 A5/1 r/1 F5/1! r/3'))
O_SHAMI = ('r/1 C5/.5! D5/.5 F5/.5 r/.5 F5/.5! r/.5 | r/1 C5/.5 D5/.5 F#5/.5! r/.5 D5/.5 r/.5 | r/1 D5/.5! F5/.5 G5/.5 F5/.5 D5/.5 B4/.5 | C5/.5! r/.5 C5/.5! r/.5 C5/1! r/1')  # bars 5-8
O_BONE = ('E4/.5! r/.5 G4/.5 r/.5 C5/1.5! r/.5 | D5/.5! C5/.5 A4/.5 F#4/.5 D4/1 r/1 | Bb3/.5! D4/.5 F4/.5 r/.5 E4/.5! G4/.5 Bb4/.5 r/.5 | A4/.5! r/.5 A4/.5! r/.5 F4/1! r/1')  # bars 13-16


def osaka():
    t = mk('osaka', 120, 28, dict(don=dict(send=.06), chin=dict(send=.10, pan_=.35), shime=dict(send=.08, pan_=-.25), snare=dict(send=.08), hats=dict(send=.03), bass=dict(send=.04, eq=HP(38)),
                                  shami=dict(send=.12, pan_=.3), banjo=dict(send=.10, pan_=-.35), bone=dict(send=.14, pan_=-.15), clar=dict(send=.16), stamp=dict(send=.12)), swing=.95, hall_=(.8, .9), seed=9)
    for st, txt in O_CL:
        mono(t, 'clar', Q.clar, parse(txt, st, 98), human=.008)
    poly(t, 'shami', Q.shami, parse(O_SHAMI, 16, 106), human=.006)
    poly(t, 'bone', Q.brs, parse(O_BONE, 48, 100), a=.03)
    t.play('bone', S.brass, 107, .5, n('F4'), 112, fall=.35)  # the pratfall
    rng = __import__('random').Random(7)
    prev = n('F1')
    seq = list(spans(O_PROG))
    for i, (beat, per, c) in enumerate(seq):
        r, iv, bs = ch(c)
        nxt = ch(seq[(i + 1) % len(seq)][2])[2]
        root = min((p for p in range(n('E1'), n('C3')) if p % 12 == bs), key=lambda p: abs(p - prev))
        five = root + (7 if 6 not in iv else 6)
        five = five if five < n('C3') else five - 12
        if per == 4:
            tgt = min((p for p in range(n('E1'), n('C3')) if p % 12 == nxt), key=lambda p: abs(p - root))
            w = (root, root + iv[1] if root + iv[1] < n('C3') else five, five, tgt + (1 if five > tgt else -1))
        else:
            tgt = min((p for p in range(n('E1'), n('C3')) if p % 12 == nxt), key=lambda p: abs(p - root))
            w = (root, tgt + (1 if root > tgt else -1))
        for k, p in enumerate(w):
            t.play('bass', Q.bass2, beat + k, .62, p, 104 if k % 2 == 0 else 94, mute=.35, human=.006)
        prev = w[-1]
        for k in range(1, int(per), 2):
            for p in voice(c, n('F4'), n('F5'))[-2:]:
                t.play('banjo', Q.shami, beat + k, .12, p, 88)
    for bar in range(28):
        b = bar * 4
        if bar == 27:  # ba-dum ... tss
            t.drum('snare', S.snare(100, 210), b + 2, .9); t.drum('don', Q.tom2(108, 95), b + 2.5); t.drum('don', Q.kick2(100), b + 3); t.drum('chin', Q.kane(118), b + 3, 1.2); t.drum('hats', S.crash(100, .5), b + 3, .6)
            continue
        for x, v in ((0, 104), (2, 96)):
            t.drum('don', Q.tom2(v, 82), b + x)  # don
        for x, v, m in ((0, 104, 0), (1, 92, 0), (1.5, 74, 1), (2, 100, 0), (3, 92, 0), (3.5, 78, 1)):
            t.drum('chin', Q.kane(v, m), b + x)  # chin, chin-ki, chin, chin-ki
        for x, v in ((1, 88), (1.5, 60), (3, 92), (3.5, 66)) if bar % 4 != 3 else ((1, 88), (2, 80), (2.5, 84), (3, 96), (3.5, 90)):
            t.drum('shime', Q.shime(v), b + x)
        for x, v in ((1, 80), (3, 86)):
            t.drum('snare', S.snare(v, 220, .8, .1), b + x)
    Q.balance(t, {'clar': (0, 'p'), 'shami': (-1.5, 'p'), 'bone': (-2, 'p'), 'banjo': (-8, 'p'), 'bass': (-1, 'f'), 'don': (-4, 'f'), 'chin': (-10, 'p'), 'shime': (-9, 'p'), 'snare': (-10, 'p'), 'hats': (-14, 'p')})
    ride(t, ['clar'], 24, 27, 1.0)
    return t, {'all': list(t.buses)}


CUES = {'title': (title, title_intro), 'ronpa': (ronpa, ronpa_intro), 'tsuikyu': (tsuikyu, tsuikyu_intro), 'saigo': (saigo, saigo_intro), 'osaka': (osaka, None)}
SECTIONS = {'title': [('chorus C', 0, 8), ('verse Am', 8, 16), ('chorus D', 16, 24), ('turn', 24, 32)],
            'ronpa': [('A Am', 0, 8), ('B C', 8, 16), ('tail', 16, 24)],
            'tsuikyu': [('riff', 0, 8), ('riff+lead', 8, 16), ('quiet', 16, 24), ('climb', 24, 32)],
            'saigo': [('verse', 0, 8), ('pre', 8, 12), ('chorus D', 12, 20), ('break', 20, 28), ('pre 2', 28, 32), ('chorus E', 32, 40)],
            'osaka': [('A', 0, 8), ("A'", 8, 16), ('B', 16, 24), ('tag', 24, 28)]}
MELODIES = {
    'title lead': (parse(T_HOOK) + parse(T_HOOK, 64, tr=2) + parse(T_TURN_LEAD, 112), T_PROG),
    'title shamisen/koto': (parse(T_VERSE, 32) + parse(T_TURN_SHAMI, 96) + parse(T_TURN_KOTO, 96), T_PROG),
    'title counter': (parse(T_COUNTER) + parse(T_COUNTER, 64, tr=2), T_PROG),
    'ronpa lead': (parse(R_A) + parse(R_B, 32), R_PROG),
    'ronpa counter': (parse(R_COUNTER, 32), R_PROG),
    'ronpa shamisen': (parse(R_FILL) + parse(R_TAIL_SHAMI, 64), R_PROG),
    'tsuikyu lead': (parse(K_LEAD, 32), K_PROG),
    'tsuikyu riff': (sum((dia(parse(K_RIFF, i * 8), s, K_SCALE) for i, s in enumerate((0, 1, 2, 3))), []) + parse(K_QUIET, 64), K_PROG),
    'saigo lead': (parse(G_PRE, 32) + parse(G_CHORUS + '|' + G_END1, 48) + parse(G_PRE2, 112) + parse(G_CHORUS + '|' + G_END2, 128, tr=2), G_PROG),
    'saigo counter': (parse(G_COUNTER, 48) + parse(G_COUNTER, 128, tr=2), G_PROG),
    'osaka answers': (parse(O_SHAMI, 16) + parse(O_BONE, 48), O_PROG),
}
