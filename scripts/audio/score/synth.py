"""HANKO!'s own instruments: physical models and synths in numpy, no samples.

A Track is a ring: every note, echo and reverb tail that runs past the loop end
wraps round to the start, so the loop is seamless by construction.
"""
from __future__ import annotations

import math
from functools import lru_cache

import numpy as np
from scipy.signal import butter, lfilter, sosfilt, fftconvolve

SR = 44100
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def n(name: str) -> int:
    letter, rest, acc = name[0].upper(), name[1:], 0
    while rest and rest[0] in '#b':
        acc += 1 if rest[0] == '#' else -1
        rest = rest[1:]
    return 12 * (int(rest) + 1) + NOTE[letter] + acc


def hz(p: float) -> float:
    return 440.0 * 2 ** ((p - 69) / 12)


# ---------- small tools ----------
def env(n_, a, d, s, r, gate):
    """ADSR in seconds over n_ samples; gate is when the release starts."""
    t = np.arange(n_) / SR
    e = np.where(t < a, t / max(a, 1e-4), s + (1 - s) * np.exp(-(t - a) / max(d, 1e-4)))
    at_gate = gate / max(a, 1e-4) if gate < a else s + (1 - s) * math.exp(-(gate - a) / max(d, 1e-4))
    return np.where(t < gate, e, at_gate * np.exp(-np.maximum(0, t - gate) / max(r, 1e-4))).astype(np.float64)


@lru_cache(maxsize=512)
def _sos(kind, f1, f2, order):
    ny = SR / 2
    if kind == 'band':
        return butter(order, [max(20, f1) / ny, min(f2, ny * .98) / ny], 'band', output='sos')
    return butter(order, min(max(20, f1), ny * .98) / ny, kind, output='sos')


def lp(x, f, order=2):
    return sosfilt(_sos('low', round(f), 0, order), x, axis=0)


def hp(x, f, order=2):
    return sosfilt(_sos('high', round(f), 0, order), x, axis=0)


def bp(x, lo, hi, order=2):
    return sosfilt(_sos('band', round(lo), round(hi), order), x, axis=0)


def peak(x, f, q, gain_db):
    """RBJ peaking EQ."""
    A, w = 10 ** (gain_db / 40), 2 * math.pi * f / SR
    al = math.sin(w) / (2 * q)
    b = np.array([1 + al * A, -2 * math.cos(w), 1 - al * A])
    a = np.array([1 + al / A, -2 * math.cos(w), 1 - al / A])
    return lfilter(b / a[0], a / a[0], x, axis=0)


def shelf(x, f, gain_db, high=True):
    A, w = 10 ** (gain_db / 40), 2 * math.pi * f / SR
    c, s = math.cos(w), math.sin(w) / 2 * math.sqrt(2)
    k = 2 * math.sqrt(A) * s
    g = 1 if high else -1
    b = np.array([A * ((A + 1) + g * (A - 1) * c + k), -2 * g * A * ((A - 1) + g * (A + 1) * c), A * ((A + 1) + g * (A - 1) * c - k)])
    a = np.array([(A + 1) - g * (A - 1) * c + k, 2 * g * ((A - 1) - g * (A + 1) * c), (A + 1) - g * (A - 1) * c - k])
    return lfilter(b / a[0], a / a[0], x, axis=0)


def sat(x, drive=1.0):
    return np.tanh(x * drive) / math.tanh(drive)


def noise(n_, seed=0):
    return np.random.default_rng(seed).standard_normal(n_)


def saw(phase, dt):
    """Band-limited saw from a running phase in cycles (polyBLEP)."""
    p = phase % 1.0
    y = 2 * p - 1
    dt = np.broadcast_to(dt, p.shape)
    a = p < dt
    t = p[a] / dt[a]
    y[a] -= 2 * t - t * t - 1
    b = p > 1 - dt
    t = (p[b] - 1) / dt[b]
    y[b] -= t * t + 2 * t + 1
    return y


def pulse(phase, dt, w=.5):
    return (saw(phase.copy(), dt) - saw(phase + w, dt)) * .5


def sweep_lp(x, lo, hi, e):
    """A filter that opens and closes: blend three fixed low-passes by an envelope 0..1."""
    mid = math.sqrt(lo * hi)
    a, b, c = lp(x, lo, 2), lp(x, mid, 2), lp(x, hi, 2)
    u = np.clip(e, 0, 1) * 2
    if x.ndim == 2:
        u = u[:, None]
    return np.where(u < 1, a * (1 - u) + b * u, b * (2 - u) + c * (u - 1))


def pan(x, p):
    """p in -1..1, equal power."""
    a = (p + 1) * math.pi / 4
    return np.stack([x * math.cos(a), x * math.sin(a)], axis=1)


# ---------- plucked strings (Karplus-Strong by IIR) ----------
@lru_cache(maxsize=4096)
def _string(pitch, secs, bright, damp, pos, seed):
    """bright 0..1: excitation; damp: loop loss (smaller rings longer); pos: pluck position."""
    f = hz(pitch)
    period = SR / f - .5  # the loss filter adds half a sample
    N = int(period)
    fr = period - N
    total = int(secs * SR) + 4
    ex = noise(N + 2, seed)
    ex = ex - ex.mean()
    ex = lp(np.tile(ex, 3), 700 + 11000 * bright, 1)[N + 2:2 * (N + 2)]
    k = max(1, int((N + 2) * pos))
    ex = ex - .85 * np.roll(ex, k)
    x = np.zeros(total)
    x[:min(total, len(ex))] = ex[:total]
    g = 10 ** (-3 / (f * damp))  # 60 dB in `damp` seconds
    g = min(g, .99995)
    s = .5  # loop low-pass
    a = np.zeros(N + 4)
    a[0] = 1
    c = [(1 - s) * (1 - fr), (1 - s) * fr + s * (1 - fr), s * fr]
    for i, v in enumerate(c):
        a[N + i] -= g * v
    y = lfilter([1.0], a, x)
    return y / (np.max(np.abs(y)) + 1e-9)


def shamisen(pitch, dur, vel):
    v = vel / 127
    n_ = int((max(dur, .12) + .9) * SR)
    y = _string(pitch, n_ / SR, .55 + .4 * v, .9, .09, 5 + pitch % 3).copy()[:n_]
    # sawari: the string buzzes on the neck, so loud parts grow upper partials
    y = y + .5 * hp(np.tanh(y * (3 + 3 * v)) - np.tanh(y * 1.2), 1400)
    t = np.arange(n_) / SR
    # bachi: the plectrum also slaps the skin
    slap = bp(noise(n_, 9), 380, 2600) * np.exp(-t / .009) * .9 + np.sin(2 * np.pi * 232 * t) * np.exp(-t / .03) * .55
    y = y + slap * (.35 + .5 * v)
    y = peak(peak(peak(y, 420, 1.6, 5), 1150, 1.4, 5), 2900, 1.0, 4)
    y = hp(y, 150)
    y *= np.where(t < dur, 1, np.exp(-(t - dur) / .07)) * np.exp(-t / .62)
    return y * v ** 1.25 * .5


def koto(pitch, dur, vel):
    v = vel / 127
    n_ = int((max(dur, .3) + 1.9) * SR)
    y = _string(pitch, n_ / SR, .3 + .45 * v, 3.2, .14, 11 + pitch % 3).copy()[:n_]
    t = np.arange(n_) / SR
    y = y + bp(noise(n_, 3), 900, 5200) * np.exp(-t / .005) * .35 * v
    y = peak(peak(y, 260, 1.2, 3), 2100, .9, 3)
    y *= np.where(t < dur + .5, 1, np.exp(-(t - dur - .5) / .3))
    return hp(y, 110) * v ** 1.2 * .5


def bass(pitch, dur, vel, slap_=0.0, mute=0.0):
    """Finger/pick bass with a slap amount. Second harmonic is pushed so phones hear the line."""
    v = vel / 127
    n_ = int((dur + .16) * SR)
    y = _string(pitch, n_ / SR, .16 + .3 * v + .5 * slap_, 2.6 * (1 - .8 * mute), .18, 21).copy()[:n_]
    t = np.arange(n_) / SR
    f = hz(pitch)
    body = np.sin(2 * np.pi * f * t) * np.exp(-t / 1.4) * .75 + np.sin(4 * np.pi * f * t) * np.exp(-t / .9) * .4
    y = lp(y, 2600 + 3600 * slap_) * .7 + body
    if slap_:
        y += bp(noise(n_, 2), 1400, 5200) * np.exp(-t / .006) * slap_ * .8
    y = sat(y, 1.5 + 1.4 * v)
    grit = bp(sat(y, 5), 420, 2100)  # what a small speaker plays
    y = y * .85 + grit * .42
    y *= np.minimum(1, t / .003) * np.where(t < dur, 1, np.exp(-(t - dur) / .025))
    return y * v ** 1.1 * .62


def synth_bass(pitch, dur, vel, cutoff=900):
    v = vel / 127
    n_ = int((dur + .12) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    y = saw(f * t, f / SR) * .6 + saw(f * 1.006 * t + .3, f / SR) * .4 + pulse(f * t, f / SR, .5) * .3
    y = sweep_lp(y, 180, cutoff * (1.6 + 2 * v), np.exp(-t / .11) * .8 + .2)
    y = sat(y + np.sin(2 * np.pi * f * t) * .55, 2.2)
    y = y * .85 + bp(sat(y, 4), 500, 2600) * .35
    return y * env(n_, .003, .25, .75, .03, dur) * v * .5


def gtr(pitches, dur, vel, mute=1.0, drive=7.0):
    """A picked electric guitar through an amp. mute=1 is a tight palm-muted chug."""
    v = vel / 127
    n_ = int((dur + .25) * SR)
    y = np.zeros(n_)
    for i, p in enumerate(pitches):
        d = int(i * .004 * SR)
        s = _string(p, n_ / SR, .5 + .3 * v, .35 if mute > .5 else 5.0, .12, 31 + i)[:n_ - d]
        y[d:d + len(s)] += s
    t = np.arange(n_) / SR
    y = hp(y, 110)
    y = np.tanh(y * drive * (.6 + .6 * v))
    y = np.tanh(peak(y, 850, .8, 5) * 1.6)
    y = lp(hp(y, 95), 4700, 3)  # the cabinet
    y = peak(peak(y, 2700, 1.2, 4), 380, 1.0, -3)
    y *= np.where(t < dur, 1, np.exp(-(t - dur) / (.02 if mute > .5 else .07)))
    return y * v * .34


# ---------- synths ----------
def supersaw(pitch, dur, vel, lo=700, hi=7500, detune=.011, a=.006, r=.12, voices=7, decay=.5):
    """Stereo lead/chord voice."""
    v = vel / 127
    n_ = int((dur + r * 5) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    vib = 1 + .0035 * np.sin(2 * np.pi * 5.4 * t) * np.clip((t - .25) / .25, 0, 1)
    ph = np.cumsum(vib) / SR * f
    L = np.zeros(n_)
    Rr = np.zeros(n_)
    rng = np.random.default_rng(pitch)
    for i in range(voices):
        k = (i / (voices - 1) * 2 - 1) if voices > 1 else 0
        d = 1 + k * detune
        s = saw(ph * d + rng.random(), f * d / SR)
        g = 1.0 if i == voices // 2 else .62
        L += s * g * (1 - .75 * max(0, k))
        Rr += s * g * (1 + .75 * min(0, k))
    y = np.stack([L, Rr], 1) / voices ** .7
    y = sweep_lp(y, lo, hi, np.exp(-t / decay) * (.55 + .45 * v) + .22)
    return y * env(n_, a, .4, .82, r, dur)[:, None] * v * .42


def pluck_syn(pitch, dur, vel, hi=6500):
    v = vel / 127
    n_ = int((dur + .35) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    y = saw(f * t, f / SR) * .5 + pulse(f * 1.004 * t + .2, f / SR, .32) * .6
    y = sweep_lp(y, 350, hi, np.exp(-t / .07) * (.5 + .5 * v) + .05)
    return y * env(n_, .002, .16, .25, .09, dur) * v * .5


def lead(pitch, dur, vel, glide=None, bright=1.0):
    """A mono square-saw lead with a slow vibrato; glide slides in from another pitch."""
    v = vel / 127
    n_ = int((dur + .25) * SR)
    t = np.arange(n_) / SR
    f = np.full(n_, hz(pitch))
    if glide is not None:
        f = f * (hz(glide) / hz(pitch)) ** np.exp(-t / .028)
    f = f * (1 + .006 * np.sin(2 * np.pi * 5.7 * t) * np.clip((t - .18) / .2, 0, 1))
    ph = np.cumsum(f) / SR
    y = pulse(ph, f / SR, .42) * .7 + saw(ph * 1.003 + .4, f / SR) * .5 + saw(ph * .5, f / SR) * .22
    y = sweep_lp(y, 900, 6500 * bright, np.exp(-t / .35) * .6 + .34)
    y = sat(y, 1.6)
    return y * env(n_, .004, .3, .8, .05, dur) * v * .4


def ep(pitch, dur, vel):
    """FM electric piano: a tine that barks when struck hard."""
    v = vel / 127
    n_ = int((dur + .6) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    tine = np.sin(2 * np.pi * f * 14 * t) * np.exp(-t / .05) * .32 * v
    m = np.sin(2 * np.pi * f * t) * (1.1 * v + .25) * np.exp(-t / .55)
    y = np.sin(2 * np.pi * f * t + m + tine) + .28 * np.sin(4 * np.pi * f * t + .4 * m) * np.exp(-t / .4)
    y = sat(y * .8, 1.2)
    return y * env(n_, .003, 1.4, .35, .12, dur) * v ** 1.2 * .42


def bell(pitch, dur, vel, ratio=3.5, index=2.2, decay=1.2):
    v = vel / 127
    n_ = int((decay * 3) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    y = np.sin(2 * np.pi * f * t + index * v * np.sin(2 * np.pi * f * ratio * t) * np.exp(-t / (decay * .3)))
    y += .3 * np.sin(2 * np.pi * f * 2.003 * t) * np.exp(-t / (decay * .5))
    return y * np.minimum(1, t / .002) * np.exp(-t / decay) * v * .34


def organ(pitch, dur, vel, bars=(.8, .6, 1, .5, .2, .3)):
    v = vel / 127
    n_ = int((dur + .08) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    y = sum(b * np.sin(2 * np.pi * f * m * t * (1 + .0012 * np.sin(2 * np.pi * 6.6 * t))) for b, m in zip(bars, (.5, 1, 2, 3, 4, 6)))
    y = sat(y * .5, 1.8) + bp(noise(n_, 4), 1200, 5000) * np.exp(-t / .004) * .25
    return y * env(n_, .004, .1, .95, .02, dur) * v * .26


def strings(pitch, dur, vel, a=.09, bright=1.0, r=.22, trem=0.0, spread=.035):
    """A section for short notes, tremolo and layering: eight players who don't quite agree. trem in Hz."""
    v = vel / 127
    n_ = int((dur + r * 5) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    out = np.zeros((n_, 2))
    rng = np.random.default_rng(pitch * 7 + 1)
    for i in range(8):
        d = 1 + rng.normal(0, .0018)
        vib = 1 + .0045 * np.sin(2 * np.pi * rng.uniform(5.0, 6.2) * t + rng.random() * 6.28) * np.clip((t - .15) / .35, 0, 1)
        y = saw(np.cumsum(vib) * f * d / SR + rng.random(), f / SR)
        late, ai = rng.uniform(0, spread), a * rng.uniform(.75, 1.3)
        e = np.clip((t - late) / ai, 0, 1)
        if trem:
            tr, ph = trem * (1 + rng.normal(0, .05)), rng.random() * 6.28
            e = e * (.3 + .7 * np.abs(np.sin(np.pi * tr * t + ph)) ** 1.5)
        out += pan(y * e, rng.uniform(-.85, .85))
    out = out / 5
    out += bp(noise(n_, 6), 1800, 6500)[:, None] * .05
    out = lp(out, min(8000, 650 + f * (1.9 + 2.3 * v)) * bright, 2)
    out = peak(peak(peak(hp(out, max(60, min(160, f * .9))), 480, 1.1, 3), 1250, 1.2, 2.5), 3100, 1.1, 2 * bright)
    return out * env(n_, .002, .5, .88, r, dur)[:, None] * v * .34


def spicc(pitch, dur, vel, **kw):
    return strings(pitch, min(dur, .16), vel, a=.012, r=.06, spread=.012, **kw)


def brass(pitch, dur, vel, a=.035, fall=0.0, voices=4):
    """Synth brass: louder is brighter. voices=1 is a single player down the middle."""
    v = vel / 127
    n_ = int((dur + .35 + fall) * SR)
    t = np.arange(n_) / SR
    f0 = hz(pitch)
    scoop = 2 ** (-.7 / 12 * np.exp(-t / .03))
    drop = np.where(t > dur, 2 ** (-np.maximum(0, t - dur) * (9 if fall else 0)), 1)
    out = np.zeros((n_, 2))
    rng = np.random.default_rng(pitch * 3 + 2)
    for i in range(voices):
        d = 1 + (rng.normal(0, .0026) if voices > 1 else 0)
        vib = 1 + .004 * np.sin(2 * np.pi * 5.1 * t + i) * np.clip((t - .3) / .3, 0, 1)
        ph = np.cumsum(f0 * d * scoop * drop * vib) / SR
        out += pan(saw(ph + rng.random(), f0 / SR), (i / 3 * 2 - 1) * .5 if voices > 1 else 0) * (1 if voices > 1 else 2)
    op = np.minimum(1, t / (1.6 * a)) * (.7 + .3 * v) * (.9 + .1 * np.exp(-t / .12))
    out = sweep_lp(out / 2.6, 900, 1800 + 7000 * v * v, op)
    out = peak(peak(hp(out, max(130, 1.1 * f0)), 1400, .8, 6), 2600, 1.3, 3)
    out = lp(sat(out, 1.2 + 2.4 * v * v), 9000, 2)
    return out * env(n_, a, .25, .84, .06 + fall * .4, dur)[:, None] * v * .42


def flute(pitch, dur, vel):
    v = vel / 127
    n_ = int((dur + .35) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    vibd = np.clip((t - .22) / .4, 0, 1)
    ph = np.cumsum(f * (1 + .0042 * vibd * np.sin(2 * np.pi * 5.0 * t) - .012 * np.exp(-t / .025))) / SR
    w = 2 * np.pi * ph
    y = np.sin(w) + (.32 + .2 * v) * np.sin(2 * w + .4) + .12 * v * np.sin(3 * w) + .05 * np.sin(4 * w)
    breath = bp(noise(n_, 8), f * .9, min(f * 5, 9000)) * (.09 + .3 * np.exp(-t / .045))
    y = y * (1 + .1 * vibd * np.sin(2 * np.pi * 5.0 * t + .8)) + breath
    return y * env(n_, .05, .4, .9, .09, dur) * v * .3


def pad(pitch, dur, vel, bright=.5):
    v = vel / 127
    n_ = int((dur + 1.4) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    out = np.zeros((n_, 2))
    rng = np.random.default_rng(pitch + 40)
    for i in range(5):
        d = 1 + (i - 2) * .0035
        out += pan(saw(f * d * t + rng.random(), f / SR), (i - 2) / 2.4)
    out += (np.sin(2 * np.pi * f * t) * 1.3)[:, None]
    e = np.sin(2 * np.pi * .11 * t + rng.random() * 6) * .5 + .5
    out = sweep_lp(out / 4, 320, 700 + 3600 * bright, e * .8)
    return out * env(n_, .5, 1, .95, .35, dur)[:, None] * v * .3


def piano(pitch, dur, vel):
    """A small felted upright: two or three strings, hammer thump, uneven partials."""
    v = vel / 127
    n_ = int((dur + .5 + 1.2 * max(0, (60 - pitch) / 40)) * SR)
    t = np.arange(n_) / SR
    f = hz(pitch)
    y = np.zeros(n_)
    B = .00032 * 2 ** ((pitch - 60) / 14)
    T0 = 4.2 * 2 ** (-(pitch - 48) / 17)
    for k in range(1, 15):
        fk = f * k * math.sqrt(1 + B * k * k)
        if fk > 11000:
            break
        amp = (abs(math.sin(math.pi * k * .122)) + .05) / k ** (1.55 - .75 * v)
        dk = T0 / (1 + .32 * (k - 1))
        for det in (-.00035, .0004):
            y += amp * np.sin(2 * np.pi * fk * (1 + det) * t + k) * (.75 * np.exp(-t / (dk * .28)) + .25 * np.exp(-t / dk))
    y += lp(noise(n_, 12), 900) * np.exp(-t / .012) * .5 * v
    y *= np.minimum(1, t / .0018) * np.where(t < dur, 1, np.exp(-(t - dur) / .11))
    return y * v ** 1.25 * .3


# ---------- drums ----------
def kick(vel, tone=50, punch=1.0, length=.3):
    v = vel / 127
    n_ = int((length + .1) * SR)
    t = np.arange(n_) / SR
    f = tone + 190 * punch * np.exp(-t / .014) + 60 * np.exp(-t / .05)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (length * .45))
    y += bp(noise(n_, 1), 1500, 6500) * np.exp(-t / .0035) * .8 * punch
    y += np.sin(2 * np.pi * 185 * t) * np.exp(-t / .022) * .5  # knock: the part a phone can play
    return sat(y, 2.2) * v * .85


def snare(vel, tone=196, snap=1.0, length=.17):
    v = vel / 127
    n_ = int((length * 3) * SR)
    t = np.arange(n_) / SR
    body = (np.sin(2 * np.pi * np.cumsum(tone * (1 + .45 * np.exp(-t / .012))) / SR) + .6 * np.sin(2 * np.pi * tone * 1.78 * t)) * np.exp(-t / .06)
    wires = hp(noise(n_, 14), 1700) * np.exp(-t / (length * .55)) * .62 * snap + bp(noise(n_, 15), 900, 3800) * np.exp(-t / .03) * .7
    return sat(body * .75 + wires, 1.8) * v * .62


def clap(vel):
    v = vel / 127
    n_ = int(.32 * SR)
    t = np.arange(n_) / SR
    e = sum(np.where(t >= d, np.exp(-(t - d) / .006), 0) for d in (0, .011, .021)) + np.where(t >= .03, np.exp(-(t - .03) / .07), 0) * .9
    return bp(noise(n_, 16), 900, 5200) * e * v * .5


_METAL = (1, 1.342, 1.2312, 1.6532, 1.9523, 2.1523, 2.71, 3.17)


@lru_cache(maxsize=64)
def _metal(base, secs):
    t = np.arange(int(secs * SR)) / SR
    y = np.zeros(len(t))
    for i, r in enumerate(_METAL):
        y += np.sign(np.sin(2 * np.pi * base * r * t + i))
    return y / len(_METAL)


def hat(vel, open_=0.0):
    v = vel / 127
    n_ = int((.05 + .5 * open_ + .06) * SR)
    t = np.arange(n_) / SR
    y = hp(_metal(420, .7)[:n_] * .7 + noise(n_, 17) * .55, 6800, 3)
    return y * np.exp(-t / (.016 + .15 * open_)) * v * .42


def ride(vel, bell_=0.0):
    v = vel / 127
    n_ = int(1.3 * SR)
    t = np.arange(n_) / SR
    y = hp(_metal(310, 1.4)[:n_], 3800, 2) * np.exp(-t / .38) * .55 + bp(noise(n_, 18), 4500, 11000) * np.exp(-t / .3) * .2
    y += np.sin(2 * np.pi * 5230 * t) * np.exp(-t / .012) * .5 + bell_ * (np.sin(2 * np.pi * 1390 * t) + np.sin(2 * np.pi * 2113 * t)) * np.exp(-t / .3) * .3
    return y * v * .3


def crash(vel, length=1.5):
    v = vel / 127
    n_ = int((length + .8) * SR)
    t = np.arange(n_) / SR
    y = np.stack([hp(noise(n_, 19 + c) * .7 + _metal(265 + 9 * c, length + .9)[:n_], 2600, 2) for c in range(2)], 1)
    return y * (np.minimum(1, t / .003) * (np.exp(-t / (length * .42)) * .8 + np.exp(-t / .05) * .5))[:, None] * v * .3


def tom(vel, tone=110):
    v = vel / 127
    n_ = int(.6 * SR)
    t = np.arange(n_) / SR
    y = np.sin(2 * np.pi * np.cumsum(tone * (1 + .5 * np.exp(-t / .03))) / SR) * np.exp(-t / .16) + bp(noise(n_, 23), 500, 3500) * np.exp(-t / .012) * .5
    return sat(y, 1.8) * v * .6


def taiko(vel, tone=78, rim=0.0):
    """Skin modes over a deep shell; the stick's crack carries it on a phone."""
    v = vel / 127
    n_ = int(1.3 * SR)
    t = np.arange(n_) / SR
    y = np.zeros(n_)
    for r, a, d in ((1, 1, .34), (1.59, .55, .2), (2.14, .4, .14), (2.65, .3, .1), (3.6, .2, .06)):
        y += a * np.sin(2 * np.pi * np.cumsum(tone * r * (1 + .16 * v * np.exp(-t / .03))) / SR) * np.exp(-t / d)
    y += bp(noise(n_, 24), 260, 2400) * np.exp(-t / .018) * 1.1 * v
    if rim:
        y += (np.sin(2 * np.pi * 820 * t) + np.sin(2 * np.pi * 1490 * t)) * np.exp(-t / .018) * rim
    return sat(y * .7, 2.0) * v * .72


def wood(vel, tone=900):
    """Hyōshigi / mokugyo: a dry wooden clack."""
    v = vel / 127
    n_ = int(.22 * SR)
    t = np.arange(n_) / SR
    y = np.sin(2 * np.pi * tone * t) * np.exp(-t / .022) + .5 * np.sin(2 * np.pi * tone * 2.71 * t) * np.exp(-t / .01) + bp(noise(n_, 25), 1500, 7000) * np.exp(-t / .002) * .8
    return y * v * .4


def tsuzumi(vel, up=1.0):
    """A hand drum whose note bends upward: 'pon'."""
    v = vel / 127
    n_ = int(.45 * SR)
    t = np.arange(n_) / SR
    f = 235 * (1 + .32 * up * (1 - np.exp(-t / .055)))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .1) + .3 * np.sin(2 * np.pi * np.cumsum(f * 1.51) / SR) * np.exp(-t / .05) + bp(noise(n_, 26), 700, 4000) * np.exp(-t / .004) * .5
    return y * v * .5


def shaker(vel):
    v = vel / 127
    n_ = int(.12 * SR)
    t = np.arange(n_) / SR
    return hp(noise(n_, 27), 5200) * np.minimum(1, t / .018) * np.exp(-t / .03) * v * .22


def riser(secs, vel=90):
    v = vel / 127
    n_ = int(secs * SR)
    t = np.linspace(0, 1, n_)
    x = noise(n_, 28)
    y = lp(x, 900) * (1 - t) + bp(x, 1500, 9000) * t
    return y * t ** 2.2 * v * .3


# ---------- the soundfont, for the orchestra ----------
class GM:
    """A General MIDI voice from GeneralUser GS. Use it like an instrument function in Track.play."""

    def __init__(self, program, drums=False):
        self.program, self.drums = program, drums


_TOOLS = None


def _fluid(events, n_, seconds):
    """events: [(channel, program, drums, start_s, end_s, pitch, vel)] -> float stereo, n_ samples."""
    import os
    import subprocess
    import tempfile
    import warnings
    from pathlib import Path
    import mido
    from scipy.io import wavfile
    global _TOOLS
    if _TOOLS is None:
        root = Path(os.environ.get('HANKO_TOOLS', Path(__file__).resolve().parents[4] / 'tools'))  # a tools folder beside the project
        _TOOLS = (next(root.glob('fluidsynth/**/bin/fluidsynth.exe')), root / 'GeneralUser-GS.sf2')
    mid = mido.MidiFile(ticks_per_beat=960)
    tr = mido.MidiTrack()
    mid.tracks.append(tr)
    k = 960 * 2  # 120 bpm: ticks per second
    ev = []
    for ch, prog, dr, *_ in {(e[0], e[1], e[2]): e for e in events}.values():
        ev.append((0, 0, mido.Message('program_change', channel=ch, program=prog)))
        for cc, v in ((7, 100), (91, 0), (93, 0)):
            ev.append((0, 0, mido.Message('control_change', channel=ch, control=cc, value=v)))
    for ch, _, _, t0, t1, p, v in events:
        ev.append((round(t0 * k), 2, mido.Message('note_on', channel=ch, note=int(p), velocity=int(np.clip(v, 1, 127)))))
        ev.append((max(round(t0 * k) + 8, round(t1 * k)), 1, mido.Message('note_off', channel=ch, note=int(p), velocity=0)))
    ev.sort(key=lambda e: (e[0], e[1]))
    last = 0
    for t, _, m in ev:
        m.time = t - last
        last = t
        tr.append(m)
    tr.append(mido.MetaMessage('end_of_track', time=max(0, round(seconds * k) - last)))
    with tempfile.TemporaryDirectory() as d, warnings.catch_warnings():
        warnings.simplefilter('ignore')
        mid.save(f'{d}/a.mid')
        subprocess.run([str(_TOOLS[0]), '-ni', '-q', '-F', f'{d}/a.wav', '-r', str(SR), '-g', '0.6', '-o', 'synth.chorus.active=0', '-o', 'synth.reverb.active=0',
                        '-o', 'audio.file.format=float', '-o', 'synth.polyphony=512', str(_TOOLS[1]), f'{d}/a.mid'], check=True, stderr=subprocess.DEVNULL)
        _, x = wavfile.read(f'{d}/a.wav')
    x = x.astype(np.float64)
    return np.pad(x, ((0, max(0, n_ - len(x))), (0, 0)))[:n_]


# ---------- the ring ----------
class Bus:
    def __init__(self, track, name, gain=1.0, pan_=0.0, send=.2, duck=0.0, eq=None, delay=None, width=1.0):
        self.t, self.name, self.gain, self.pan, self.send, self.duck, self.eq, self.delay, self.width = track, name, gain, pan_, send, duck, eq, delay, width
        self.buf = np.zeros((track.N, 2))
        self.gm = []  # soundfont notes waiting to be rendered

    def put(self, beat, y, gain=1.0, pan_=None):
        """Mix a rendered note in at a beat; whatever runs past the end wraps round."""
        if y.ndim == 1:
            y = pan(y, self.pan if pan_ is None else pan_)
        i = int(round(self.t.sec(beat) * SR)) % self.t.N
        k = 0
        while k < len(y):
            m = min(len(y) - k, self.t.N - i)
            self.buf[i:i + m] += y[k:k + m] * gain
            k += m
            i = 0


def ring_filter(fn, x):
    """Run a causal filter on a loop as if it had been playing for ever."""
    N = len(x)
    w = min(N, SR * 2)
    return fn(np.concatenate([x[-w:], x]))[w:]


def ring_conv(x, ir):
    N = len(x)
    if len(ir) > N:
        ir = ir[:N]
    F = np.fft.rfft(x, N, axis=0) * np.fft.rfft(ir, N, axis=0)
    return np.fft.irfft(F, N, axis=0)


@lru_cache(maxsize=16)
def hall(t60=1.6, bright=1.0, pre=.018, seed=1234):
    """Early reflections, then a dense tail that darkens as it dies."""
    n_ = int(t60 * 1.15 * SR)
    t = np.arange(n_) / SR
    rng = np.random.default_rng(seed)
    out = []
    for c in range(2):
        z = rng.standard_normal(n_)
        ir = lp(z, 450) * np.exp(-6.9 * t / (t60 * 1.1)) * 1.1 + bp(z, 450, 3500) * np.exp(-6.9 * t / t60) + hp(z, 3500) * np.exp(-6.9 * t / (t60 * .45)) * .55 * bright
        ir *= 1 - np.exp(-t / .02)
        for k in range(9):
            d = int((.007 + .0065 * k + rng.uniform(0, .004)) * SR)
            ir[d] += rng.choice((-1, 1)) * 9 * .8 ** k
        ir = np.concatenate([np.zeros(int(pre * SR)), ir])[:n_]
        ir = hp(ir, 180)
        out.append(ir / math.sqrt(np.sum(ir ** 2)))
    return np.stack(out, 1)


class Track:
    def __init__(self, id_, bpm, bars, bpb=4, swing=0.0, hall_=(1.4, 1.0), seed=1):
        self.id, self.bars, self.bpb, self.swing, self.hall = id_, bars, bpb, swing, hall_
        self.N = int(round(bars * bpb * 60 / bpm * SR))
        self.bpm = bars * bpb * 60 * SR / self.N
        self.buses: dict[str, Bus] = {}
        self.kicks: list[tuple[float, float]] = []
        self.levels: dict[str, float] = {}  # each bus's loudness in LU against the lead (0)
        self.rng = np.random.default_rng(seed)

    def sec(self, beat):
        if self.swing:
            w = math.floor(beat * 2 + 1e-6) / 2
            if abs(w % 1 - .5) < 1e-6:
                beat = beat + self.swing / 6
        return beat * 60 / self.bpm

    def bus(self, name, **kw) -> Bus:
        if name not in self.buses:
            self.buses[name] = Bus(self, name, **kw)
        return self.buses[name]

    def play(self, bus, fn, beat, dur, pitch, vel, human=.004, **kw):
        """dur in beats. A few ms of human timing and touch, fixed by the seed."""
        d = dur * 60 / self.bpm
        b = beat + float(self.rng.normal(0, human)) * self.bpm / 60
        v = float(np.clip(vel + self.rng.normal(0, 2.5), 1, 127))
        if isinstance(fn, GM):
            self.buses[bus].gm.append((9 if fn.drums else fn.program % 9, fn.program, fn.drums, self.sec(max(0, b)), self.sec(max(0, b)) + d, pitch, v))
            return
        self.buses[bus].put(max(0, b) if beat < .5 else b, fn(pitch, d, v, **kw))

    def line(self, bus, fn, beat, text, vel=96, legato=.92, tr=0, **kw):
        """'A4/1 C5/.5! r/.5 G4/2?' : pitch/beats, ! accent, ? soft."""
        t = beat
        for tok in text.split():
            name, d = tok.split('/')
            v = vel + 16 * d.count('!') - 20 * d.count('?')
            d = float(d.rstrip('!?'))
            if name != 'r':
                self.play(bus, fn, t, d * legato, n(name) + tr, v, **kw)
            t += d
        return t

    def drum(self, bus, y, beat, gain=1.0, pan_=0.0, side=0.0):
        b = beat + float(self.rng.normal(0, .0015)) * self.bpm / 60
        self.buses[bus].put(b if beat > .05 else beat, y, gain, pan_)
        if side:
            self.kicks.append((beat, side))

    # ---------- mix ----------
    def duck_curve(self, depth, rel=.16):
        g = np.ones(self.N)
        n_ = int(rel * 2.2 * SR)
        t = np.arange(n_) / SR
        shape = np.exp(-t / (rel * .45)) * np.minimum(1, t / .004)
        for beat, s in self.kicks:
            i = int(round(self.sec(beat) * SR)) % self.N
            idx = (i + np.arange(n_)) % self.N
            g[idx] = np.minimum(g[idx], 1 - depth * s * shape)
        return g[:, None]

    def stems(self):
        """Every bus after its own EQ, delay, width and ducking, plus the shared reverb."""
        out, send = {}, np.zeros((self.N, 2))
        for b in self.buses.values():
            if b.gm:  # play the loop twice and keep the second pass, which carries the first one's tails
                L, w = self.N / SR, int(.012 * SR)
                x = _fluid(b.gm + [(c, p, d, t0 + L, t1 + L, q, v) for c, p, d, t0, t1, q, v in b.gm], 2 * self.N, 2 * L)
                f = np.linspace(0, 1, w)[:, None]
                y = x[self.N:].copy()
                y[-w:] = y[-w:] * (1 - f) + x[self.N - w:self.N] * f
                if b.pan:
                    a = (b.pan + 1) * math.pi / 4
                    y = y * np.array([math.cos(a), math.sin(a)]) * math.sqrt(2)
                b.buf += y
                b.gm = []
            x = b.buf * b.gain
            if b.eq:
                x = ring_filter(b.eq, x)
            if b.duck and self.kicks:
                x = x * self.duck_curve(b.duck)
            if b.delay:
                beats, fb, wet = b.delay
                d = int(round(beats * 60 / self.bpm * SR))
                y = ring_filter(lambda q: bp(q, 400, 5200, 1), x)
                for k in range(1, 6):
                    x = x + np.roll(y[:, ::-1] if k % 2 else y, d * k, axis=0) * wet * fb ** (k - 1)
            if b.width != 1:
                m, s = x.mean(1, keepdims=True), (x[:, :1] - x[:, 1:]) / 2
                x = np.concatenate([m + s * b.width, m - s * b.width], 1)
            out[b.name] = x
            if b.send:
                send += x * b.send
        out['reverb'] = ring_conv(send, hall(*self.hall)) * 1.0
        return out

    def balance(self):
        """Set every bus to its target loudness, measured where it plays, relative to the lead."""
        st = self.stems()
        ref = max(self.levels.values())
        lead = next(k for k, v in self.levels.items() if v == ref)
        base = lufs(st[lead])
        for k, lu in self.levels.items():
            if k in st and np.abs(st[k]).max() > 1e-7:
                self.buses[k].gain *= 10 ** ((base + lu - lufs(st[k])) / 20)
        return self

    def mix(self, only=None, mute=()):
        s = self.stems()
        return sum(v for k, v in s.items() if (only is None or k in only) and k not in mute)


# ---------- master ----------
def lufs(a):
    b1, a1 = [1.53090959, -2.65116903, 1.16916686], [1.0, -1.66375011, 0.71265753]
    b2, a2 = [1.0, -2.0, 1.0], [1.0, -1.98998199, 0.99007225]
    y = lfilter(b2, a2, lfilter(b1, a1, a, axis=0), axis=0)
    blk, hop = int(.4 * SR), int(.1 * SR)
    c = np.concatenate([[0], np.cumsum(np.sum(y ** 2, axis=1))])
    zs = np.array([(c[i + blk] - c[i]) / blk for i in range(0, max(1, len(y) - blk + 1), hop)])
    zs = zs[-.691 + 10 * np.log10(zs + 1e-12) > -70]
    rel = -.691 + 10 * math.log10(zs.mean() + 1e-12) - 10
    zs = zs[-.691 + 10 * np.log10(zs + 1e-12) > rel]
    return -.691 + 10 * math.log10(zs.mean() + 1e-12)


def phone(a):
    """What a phone's speaker leaves: nothing below about 350 Hz, summed to mono."""
    m = hp(a.mean(1), 350, 4)
    return np.stack([m, m], 1)


def master(x, target=-16.0, drive=1.0, ceiling=-1.2, glue=2.0):
    """Gentle glue compression, saturation and a look-ahead limiter, all computed on the ring."""
    x = ring_filter(lambda q: hp(q, 28), x)
    # glue: slow RMS compressor, 2:1 above threshold
    p = ring_filter(lambda q: lp(q, 6, 1), np.mean(x ** 2, axis=1)[:, None])[:, 0]
    lev = 10 * np.log10(np.maximum(p, 1e-9))
    thr = np.percentile(lev, 60)
    x = x * (10 ** (-np.maximum(0, lev - thr) * (1 - 1 / glue) / 20))[:, None]
    for _ in range(3):
        x = x * 10 ** ((target - lufs(x)) / 20)
        c = 10 ** (ceiling / 20)
        if drive > 1:
            x = np.tanh(x * drive) / drive
        pk = np.max(np.abs(x), axis=1)
        w = int(.004 * SR)
        idx = np.concatenate([pk[-w:], pk, pk[:w]])
        from scipy.ndimage import maximum_filter1d, uniform_filter1d
        m = maximum_filter1d(idx, 2 * w + 1)
        g = np.minimum(1, c / np.maximum(m, 1e-9))
        g = uniform_filter1d(g, w)[w:w + len(pk)]
        x = x * g[:, None]
        x = np.clip(x, -c, c)
        if abs(lufs(x) - target) < .15:
            break
    return x.astype(np.float32)
