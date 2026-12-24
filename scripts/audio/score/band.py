"""The band: louder, harder instruments for the pursuit cues, and the tools every cue is finished with.

kick2, tom2, taiko2, bass2, gtr2 and lead2 are built to survive a phone speaker; hanko() is the office
stamp played as a drum. stem_mix(), master_stems(), finish() and splice() mix, master and join a cue.
"""
from __future__ import annotations
import math
from functools import lru_cache
import numpy as np
from scipy.signal import resample_poly
import synth as S
from synth import SR, hz, n, lp, hp, bp, peak, sat, noise, saw, pulse, sweep_lp, env, pan


def os_tanh(x, k=1.0, up=4):
    """tanh at 4x the rate: hard drive without fold-back whistles."""
    return resample_poly(np.tanh(resample_poly(x, up, 1) * k), 1, up)[:len(x)]


# ---------- drums that survive a phone ----------
def kick2(vel, tone=50, length=.26, knock=1.0):
    v = vel / 127
    n_ = int((length + .1) * SR)
    t = np.arange(n_) / SR
    f = tone + 190 * np.exp(-t / .014) + 55 * np.exp(-t / .05)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (length * .45))
    # the knock is a falling chirp in the band a phone does play, 1500 -> 430 Hz
    fk = 430 + 1100 * np.exp(-t / .007)
    kn = np.sin(2 * np.pi * np.cumsum(fk) / SR) * np.exp(-t / .024) * .95
    bt = bp(noise(n_, 1), 900, 5200) * np.exp(-t / .004) * .7
    return (sat(sub, 2.0) * .78 + (kn + bt) * knock * .62) * v * .7


def tom2(vel, tone=110):
    v = vel / 127
    n_ = int(.6 * SR)
    t = np.arange(n_) / SR
    p = np.cumsum(tone * (1 + .5 * np.exp(-t / .03))) / SR
    y = np.sin(2 * np.pi * p) * np.exp(-t / .16) + .55 * np.sin(2 * np.pi * p * 2.3) * np.exp(-t / .08) + .5 * np.sin(2 * np.pi * p * 4.1) * np.exp(-t / .045)
    y += bp(noise(n_, 23), 500, 2600) * np.exp(-t / .02) * .9
    return sat(y, 1.7) * v * .52


def taiko2(vel, tone=78, rim=0.0):
    v = vel / 127
    n_ = int(1.3 * SR)
    t = np.arange(n_) / SR
    p = np.cumsum(tone * (1 + .16 * v * np.exp(-t / .03))) / SR
    y = sum(a * np.sin(2 * np.pi * p * r) * np.exp(-t / d) for r, a, d in ((1, .9, .34), (1.59, .55, .2), (2.14, .45, .14), (2.65, .35, .1), (5.4, .5, .05), (7.1, .42, .04), (9.3, .3, .03)))
    y += bp(noise(n_, 24), 420, 2000) * np.exp(-t / .028) * 2.0 * v
    if rim:
        y += (np.sin(2 * np.pi * 820 * t) + np.sin(2 * np.pi * 1490 * t)) * np.exp(-t / .022) * rim * 1.3
    return sat(y * .62, 1.8) * v * .68


def hanko(vel, big=0.0):
    """The office stamp as a drum: wood block on a desk, then paper. big adds the desk's thump."""
    v = vel / 127
    n_ = int(.4 * SR)
    t = np.arange(n_) / SR
    y = np.sin(2 * np.pi * np.cumsum(520 * (1 + .5 * np.exp(-t / .006))) / SR) * np.exp(-t / .03)
    y += .55 * np.sin(2 * np.pi * 1310 * t) * np.exp(-t / .012) + .3 * np.sin(2 * np.pi * 2240 * t) * np.exp(-t / .007)
    y += bp(noise(n_, 41), 1700, 6500) * np.exp(-t / .012) * .55  # paper
    y += (np.sin(2 * np.pi * np.cumsum(92 + 70 * np.exp(-t / .02)) / SR) * np.exp(-t / .11) + bp(noise(n_, 42), 380, 1100) * np.exp(-t / .035) * 1.2) * big
    return sat(y, 1.5) * v * .55


def ding(vel, pitch=88):
    """A till bell: one bright, short partial pair. A joke, so use it once a loop."""
    v = vel / 127
    n_ = int(1.1 * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t / .28) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .12) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / .04)) * v * .22


def gate_snare(vel, tone=196):
    """Snare with a 110 ms gated room: size without a tail that covers the text."""
    y = S.snare(vel, tone=tone, snap=.85, length=.15)
    n_ = int(.30 * SR)
    t = np.arange(n_) / SR
    room = bp(noise(n_, 43), 500, 5200) * np.where(t < .11, np.exp(-t / .2), np.exp(-(t - .11) / .012) * math.exp(-.55)) * .16 * vel / 127
    out = np.zeros((max(n_, len(y)), 2))
    out[:len(y)] += y[:, None]
    out[:n_, 0] += room
    out[:n_, 1] += np.roll(room, 211)
    return out


# ---------- bass and guitar ----------
def bass2(pitch, dur, vel, slap_=0.0, mute=0.0):
    """slap_ and mute really change the tone here: every layer follows the mute, and the pop is its own layer."""
    v = vel / 127
    n_ = int((dur + .16) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    T = 1.3 ** (1 - mute) * .045 ** mute  # 1.3 s open, 45 ms fully muted
    st = S._string(pitch, n_ / SR, .22 + .3 * v + .45 * slap_, 2.6 ** (1 - mute) * .12 ** mute, .13, 21)[:n_]
    body = (np.sin(2 * np.pi * f * t) * .7 + np.sin(4 * np.pi * f * t) * .45) * np.exp(-t / T)
    y = lp(st, 2400 + 3000 * slap_) * .8 + body
    # growl: harmonics 3 and up from a hard drive, held in the band a small speaker plays
    gr = bp(os_tanh(st * .8 + body * .7, 6), 380, 1900) * np.exp(-t / (T * .9 + .02))
    y = sat(y, 1.3 + .9 * v) * np.exp(-t / (T * 2)) * .72 + gr * .80
    if slap_:
        pop = np.tanh(hp(st, 900) * 9) * np.exp(-t / .045) * .9 + bp(noise(n_, 2), 1500, 6000) * np.exp(-t / .009) * 1.3
        y = y + pop * slap_ * v
    y *= np.minimum(1, t / .0025) * np.where(t < dur, 1, np.exp(-(t - dur) / .022))
    return y * v ** 1.1 * .5


@lru_cache(maxsize=2048)
def _amp(pitches, n_, vq, mute, drive, seed):
    v = vq / 127
    y = np.zeros(n_)
    for i, p in enumerate(pitches):
        d = int(i * .004 * SR)
        s = S._string(p, n_ / SR, .5 + .3 * v, .30 if mute > .5 else 5.0, .12, seed + i)[:n_ - d]
        y[d:d + len(s)] += s
    y = hp(y, 120)
    y = os_tanh(y, drive * (.6 + .6 * v))
    y = os_tanh(peak(y, 850, .8, 5), 1.6)
    y = lp(hp(y, 95), 4300, 4)
    return peak(peak(y, 2300, 1.1, 3), 420, 1.0, -3)


def gtr2(pitches, dur, vel, mute=1.0, drive=7.0, seed=31):
    n_ = int((dur + .25) * SR)
    t = np.arange(n_) / SR
    y = _amp(tuple(pitches), n_, int(round(vel / 4)) * 4, mute, drive, seed)
    y = y * np.where(t < dur, 1, np.exp(-(t - dur) / (.02 if mute > .5 else .07)))
    if mute > .5:
        y = y * np.exp(-t / .16)
    return y * vel / 127 * .34


def gtr_lr(trk, bus, beat, dur, pitches, vel, mute=1.0, drive=7.0):
    """Two takes, hard left and right: different strings and 9 ms apart, so mono never cancels."""
    d = dur * 60 / trk.bpm
    trk.buses[bus].put(beat, gtr2(pitches, d, vel, mute, drive, 31), 1, -.9)
    trk.buses[bus].put(beat + .009 * trk.bpm / 60, gtr2(pitches, d, vel - 4, mute, drive * .85, 57), 1, .9)


# ---------- lead ----------
def lead2(pitch, dur, vel, glide=None, bright=1.0, air=1.0):
    """The hook voice: two saws 9 cents apart and a narrow pulse, an octave ghost, and a fixed 1.5 kHz formant
    so it reads the same on every note. No sub octave: that belongs to the bass."""
    v = vel / 127
    n_ = int((dur + .2) * SR)
    t = np.arange(n_) / SR
    f = np.full(n_, hz(pitch))
    if glide is not None:
        f = f * (hz(glide) / hz(pitch)) ** np.exp(-t / .016)
    f = f * (1 + .0075 * np.sin(2 * np.pi * 5.9 * t) * np.clip((t - .16) / .16, 0, 1))
    ph = np.cumsum(f) / SR
    y = saw(ph * 1.0026 + .13, f / SR) * .5 + saw(ph * .9974 + .61, f / SR) * .5 + pulse(ph + .3, f / SR, .24) * .6 + .16 * air * saw(ph * 2, 2 * f / SR)
    y = sweep_lp(y, 1400, 7800 * bright, np.exp(-t / .16) * .55 + .42)
    y = peak(peak(y, 1500, .8, 4.5), 3100, 1.2, -2.5)
    y = os_tanh(y, 1.5, 2)
    return y * env(n_, .003, .22, .8, .045, dur) * v * .4


# ---------- evenness ----------
_EV = {}


def even(fn, key=None, **kw):
    """Wrap a pitched instrument so neighbouring notes match in loudness (measured, K-weighted, smoothed over an octave)."""
    k0 = (key or fn.__name__, tuple(sorted(kw.items())))

    def lev(p):
        k = (k0, p)
        if k not in _EV:
            y = fn(p, .3, 100, **kw)
            y = y if y.ndim == 2 else np.stack([y, y], 1)
            _EV[k] = S.lufs(np.concatenate([y, np.zeros((SR // 2, 2))]))
        return _EV[k]

    def g(pitch, dur, vel, **k2):
        around = [lev(p) for p in range(pitch - 6, pitch + 7)]
        return fn(pitch, dur, vel, **{**kw, **k2}) * 10 ** ((float(np.mean(around)) - lev(pitch)) / 20)
    g.__name__ = 'even_' + k0[0]
    return g


shami = even(S.shamisen)
koto = even(S.koto)
ssaw = even(S.supersaw)
strs = even(S.strings)
epad = even(S.pad)
brs = even(S.brass)

# ---------- writing ----------
VEL = {'X': 118, 'x': 100, 'o': 78, '-': 48}


def grid(trk, bus, start, text, make, gain=1.0, pan_=0.0, side=0.0, sw=0.0, scale=1.0):
    """'X..x|....' : one character per sixteenth. X 118, x 100, o 78, - 48."""
    for i, c in enumerate(text.replace('|', '').replace(' ', '')):
        if c in VEL:
            trk.drum(bus, make(VEL[c] * scale), start + i / 4 + (sw if i % 2 else 0), gain, pan_, side * (VEL[c] / 118 if side else 0))


def parse(text, start=0.0, vel=96, tr=0):
    """'A4/.5! r/.5 C5/1?' -> [(start, pitch, beats, velocity)]"""
    out, t = [], start
    for tok in text.replace('|', ' ').split():
        name, d = tok.split('/')
        v = vel + 16 * d.count('!') - 20 * d.count('?')
        d = float(d.rstrip('!?'))
        if name != 'r':
            out.append((t, n(name) + tr, d, min(124, v)))
        t += d
    return out


def mono(trk, bus, fn, ev, legato=.94, glide=True, human=.003, sw=0.0, **kw):
    """A one-voice line. A note that follows straight on from another slides in from it."""
    prev_end, prev = -9, None
    for b, p, d, v in ev:
        k = dict(kw)
        if glide and prev is not None and abs(b - prev_end) < .02 and prev != p and abs(prev - p) <= 7:
            k['glide'] = prev
        o = sw if abs((b * 4) % 2 - 1) < .01 else 0
        trk.play(bus, fn, b + o, d * legato, p, v, human=human, **k)
        prev_end, prev = b + d, p


def poly(trk, bus, fn, ev, legato=.92, human=.004, sw=0.0, **kw):
    for b, p, d, v in ev:
        o = sw if abs((b * 4) % 2 - 1) < .01 else 0
        trk.play(bus, fn, b + o, d * legato, p, v, human=human, **kw)


# ---------- layers ----------
def stem_mix(trk, groups):
    """{'read': [...buses], 'drive': [...]} -> a wet stem each. The stems sum to the full mix."""
    dry = trk.stems()
    dry.pop('reverb')
    ir = S.hall(*trk.hall)
    out = {}
    for g, names in groups.items():
        x = sum(dry[b] for b in names)
        send = sum(dry[b] * trk.buses[b].send for b in names)
        out[g] = x + S.ring_conv(send, ir)
    return out


def master_stems(stems, target=-16.0, ceiling=-1.2, glue=2.0, thr_pct=70):
    """One gain curve, worked out from the full mix, applied to every stem: they stay in balance and still sum to the master."""
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    rf = lambda x: S.ring_filter(lambda q: hp(q, 32), x)
    stems = {k: rf(v) for k, v in stems.items()}
    full = sum(stems.values())
    p = S.ring_filter(lambda q: lp(q, 6, 1), np.mean(full ** 2, axis=1)[:, None])[:, 0]
    lev = 10 * np.log10(np.maximum(p, 1e-9))
    G = 10 ** (-np.maximum(0, lev - np.percentile(lev, thr_pct)) * (1 - 1 / glue) / 20)
    c, w = 10 ** (ceiling / 20), int(.004 * SR)
    for _ in range(4):
        x = full * G[:, None]
        G = G * 10 ** ((target - S.lufs(x)) / 20)
        pk = np.max(np.abs(full * G[:, None]), axis=1)
        m = maximum_filter1d(np.concatenate([pk[-w:], pk, pk[:w]]), 2 * w + 1)
        g = uniform_filter1d(np.minimum(1, c / np.maximum(m, 1e-9)), w)[w:w + len(pk)]
        G = G * g
    return {k: np.clip(v * G[:, None], -c, c).astype(np.float32) for k, v in stems.items()}


def balance(trk, targets):
    """Set bus gains so each bus, soloed, sits at its target in LU relative to 0 = the lead.
    Kick and sub parts are weighed on the full range, everything else on the phone band."""
    for name, (lu, how) in targets.items():
        b = trk.buses[name]
        x = b.buf if not b.eq else S.ring_filter(b.eq, b.buf)
        if np.abs(x).max() < 1e-9:
            continue
        L = S.lufs(S.phone(x) if how == 'p' else x)
        b.gain = 10 ** ((-20 + lu - L) / 20)


# ====================================================================== street band (Osaka)
def clar(pitch, dur, vel, glide=None):
    """Clarinet: a reed driving a closed pipe, so odd harmonics lead and the even ones only appear when it is blown hard."""
    v = vel / 127
    n_ = int((dur + .16) * SR)
    t = np.arange(n_) / SR
    f = np.full(n_, hz(pitch))
    if glide is not None:
        f = f * (hz(glide) / hz(pitch)) ** np.exp(-t / .022)
    f = f * 2 ** (-.35 / 12 * np.exp(-t / .03)) * (1 + .0065 * np.sin(2 * np.pi * 5.6 * t) * np.clip((t - .2) / .2, 0, 1))
    w = 2 * np.pi * np.cumsum(f) / SR
    blow = np.minimum(1, t / .03) * (.8 + .2 * np.exp(-t / .12))
    y = np.zeros(n_)
    for k in range(1, 15):
        if hz(pitch) * k > 9000:
            break
        a = (1 / k ** .95 if k % 2 else .20 * v / k ** .6) * np.exp(-(k - 1) * .22 * (1.25 - v * blow))
        y += a * np.sin(w * k + .3 * k)
    y = peak(y, 1500, 1.0, 3)
    y += bp(noise(n_, 51), 1200, 6000) * (.02 + .10 * np.exp(-t / .02))
    return sat(y * .9, 1.4) * env(n_, .014, .2, .86, .035, dur) * v * .36


def kane(vel, mute=0.0):
    """The street band's little hand gong: 'chin' (open) or 'chiki' (mute=1)."""
    v = vel / 127
    n_ = int(.5 * SR)
    t = np.arange(n_) / SR
    d = .15 * (1 - mute) + .018 * mute
    y = sum(a * np.sin(2 * np.pi * f * t + i) * np.exp(-t / (d * q)) for i, (f, a, q) in enumerate(((1840, 1, 1), (2310, .5, .8), (3890, .6, .6), (5470, .4, .4), (7300, .25, .25))))
    return (y + bp(noise(n_, 52), 3000, 9000) * np.exp(-t / .002)) * v * .2


def shime(vel):
    """The small, tight side drum of a street band."""
    v = vel / 127
    n_ = int(.25 * SR)
    t = np.arange(n_) / SR
    y = np.sin(2 * np.pi * np.cumsum(410 * (1 + .25 * np.exp(-t / .006))) / SR) * np.exp(-t / .04) + .6 * np.sin(2 * np.pi * 655 * t) * np.exp(-t / .025) + bp(noise(n_, 53), 900, 5000) * np.exp(-t / .012) * .8
    return sat(y, 1.4) * v * .42


# ====================================================================== shape
def ride(trk, names, bar0, bar1, db, ramp=.25):
    """Raise or lower buses over whole bars (written into the dry signal, so reverb and delays follow)."""
    b0, b1 = (int(round(trk.sec(b * trk.bpb) * SR)) for b in (bar0, bar1))
    r = int(trk.sec(ramp) * SR)
    e = np.zeros(trk.N)
    e[b0:b1] = 1
    k = np.ones(r) / r
    e = np.convolve(np.concatenate([e[-r:], e, e[:r]]), k, 'same')[r:-r]
    for nm in names:
        trk.buses[nm].buf *= 10 ** (db * e / 20)[:, None]


def dia(ev, steps, scale):
    """Move a line by scale steps, keeping it in the key."""
    pcs = sorted(n(x + '4') % 12 for x in scale.split())
    out = []
    for b, p, d, v in ev:
        q, k = p, abs(steps)
        while k:
            q += 1 if steps > 0 else -1
            k -= q % 12 in pcs
        out.append((b, q, d, v))
    return out


def finish(trk, groups, phone_target=-17.5, max_full=-14.0, glue=1.6):
    """Stems -> mastered stems at a phone-speaker loudness. The game plays music at x0.3 (-10.5 dB), so -17.5 here is -28 in the game."""
    st = stem_mix(trk, groups)
    tgt = -16.0
    for _ in range(3):
        out = master_stems(st, tgt, glue=glue)
        full = sum(out.values())
        d = phone_target - S.lufs(S.phone(full))
        if abs(d) < .15 or (d > 0 and tgt >= max_full):
            break
        tgt = min(max_full, tgt + d)
    return out


def splice(intro_trk, groups, loop, gain, intro_bars, guard=1.0):
    """[intro][loop][first second of the loop again]. Returns audio, loopStart, loopEnd in seconds."""
    x = sum(stem_mix(intro_trk, {'a': list(intro_trk.buses)}).values()) * gain
    c = 10 ** (-1.2 / 20)
    x = np.tanh(x / c * .8) / np.tanh(.8) * c if np.abs(x).max() > c else x
    k = int(round(intro_trk.sec(intro_bars * 4) * SR))
    f = int(.012 * SR)
    head = x[:k].copy()
    head[:int(.002 * SR)] *= np.linspace(0, 1, int(.002 * SR))[:, None]
    tail = x[k:k + f] * np.linspace(1, 0, f)[:, None]
    g = int(guard * SR)
    a = np.concatenate([head, loop, loop[:g]]).astype(np.float32)
    a[k:k + f] += tail
    return a, k / SR, (k + len(loop)) / SR