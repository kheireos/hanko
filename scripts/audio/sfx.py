"""HANKO!'s sound effects, synthesised in Python (and a few soundfont notes).

The courtroom murmur is layered VOICEVOX whispers, so the VOICEVOX engine must be
running for `gallery` and `gallery_uproar` (credits: VOICEVOX:四国めたん, VOICEVOX:九州そら, VOICEVOX:玄野武宏).

Run: python scripts/audio/sfx.py [name ...]
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

import mido
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, lfilter, resample

import lib
from lib import RATE

rng = np.random.default_rng(2024)
SOURCE = 'Synthesised for HANKO! (scripts/audio/sfx.py)'


# ---------- building blocks ----------
def t_(sec):
    return np.arange(int(sec * RATE)) / RATE


def silence(sec):
    return np.zeros(int(sec * RATE))


def place(dst, src, at, gain=1.0):
    i = int(at * RATE)
    n = min(len(src), len(dst) - i)
    if n > 0:
        dst[i:i + n] += src[:n] * gain
    return dst


def filt(x, kind, f, order=2):
    w = np.array(f, dtype=float) / (RATE / 2) if np.ndim(f) else f / (RATE / 2)
    b, a = butter(order, w, kind)
    return lfilter(b, a, x)


def noise(sec):
    return rng.standard_normal(int(sec * RATE))


def env(sec, attack=0.002, decay=0.1, curve=1.0):
    t = t_(sec)
    a = np.minimum(1, t / max(attack, 1e-4))
    return a * np.exp(-t / decay) ** curve


def modal(freqs, decays, amps, sec, jitter=0.0):
    """Struck object: a sum of exponentially decaying sine partials."""
    t = t_(sec)
    out = np.zeros_like(t)
    for f, d, a in zip(freqs, decays, amps):
        f = f * (1 + rng.uniform(-jitter, jitter))
        out += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 2 * np.pi)) * np.exp(-t / d)
    return out * np.minimum(1, t / 0.0005)


def sweep(f0, f1, sec, decay):
    t = t_(sec)
    f = f1 + (f0 - f1) * np.exp(-t / (sec / 4))
    ph = 2 * np.pi * np.cumsum(f) / RATE
    return np.sin(ph) * np.exp(-t / decay) * np.minimum(1, t / 0.001)


def burst(sec, lo, hi, decay):
    return filt(noise(sec), 'band', [lo, hi]) * env(sec, 0.0005, decay)


def crackle(sec, rate_per_s, lo, hi, decay=0.002, shape=None):
    """Random tiny impulses (plastic, paper, adhesive), filtered."""
    x = np.zeros(int(sec * RATE))
    n = int(rate_per_s * sec)
    for _ in range(n):
        at = rng.uniform(0, sec) if shape is None else shape()
        i = int(at * RATE)
        if i < len(x):
            x[i] += rng.uniform(-1, 1)
    x = filt(x, 'band', [lo, hi])
    k = np.exp(-t_(decay * 6) / decay)
    return np.convolve(x, k)[:len(x)]


def tone(f, sec, harmonics=(1,), decay=None, attack=0.004):
    t = t_(sec)
    out = sum(np.sin(2 * np.pi * f * h * t) / h for h in harmonics)
    e = np.minimum(1, t / attack)
    if decay:
        e = e * np.exp(-t / decay)
    rel = min(len(t), int(0.01 * RATE))
    e[-rel:] *= np.linspace(1, 0, rel)
    return out * e


def room(x, size=0.25, wet=0.25):
    ir = lib.impulse_response(size)[:, 0]
    x = np.concatenate([x, silence(0.8 + 2.4 * size)])  # room for the tail; main() trims it
    return x + wet * fftconvolve(x, ir)[:len(x)]


def fluid_notes(program, notes, sec, drum=False, gain=0.8):
    """notes: [(time_s, dur_s, pitch, vel)] rendered with the soundfont."""
    mid = mido.MidiFile(ticks_per_beat=480)
    tr = mido.MidiTrack()
    mid.tracks.append(tr)
    ch = 9 if drum else 0
    tr.append(mido.MetaMessage('set_tempo', tempo=500000))  # 1 beat = 0.5 s
    tr.append(mido.Message('program_change', channel=ch, program=program))
    ev = []
    for at, d, p, v in notes:
        ev.append((round(at * 960), mido.Message('note_on', channel=ch, note=p, velocity=v)))
        ev.append((round((at + d) * 960), mido.Message('note_off', channel=ch, note=p, velocity=0)))
    ev.sort(key=lambda e: e[0])
    last = 0
    for t, m in ev:
        m.time = t - last
        last = t
        tr.append(m)
    with tempfile.TemporaryDirectory() as d:
        mp, wp = Path(d) / 'n.mid', Path(d) / 'n.wav'
        mid.save(mp)
        subprocess.run([str(lib.FLUIDSYNTH), '-ni', '-q', '-F', str(wp), '-r', str(RATE), '-g', str(gain),
                        '-o', 'synth.reverb.active=0', '-o', 'synth.chorus.active=0', '-o', 'audio.file.format=float',
                        str(lib.SF2), str(mp)], check=True, stderr=subprocess.DEVNULL)
        sr, a = wavfile.read(wp)
    a = a.astype(np.float64).mean(axis=1)
    out = np.zeros(int(sec * RATE))
    out[:min(len(a), len(out))] = a[:len(out)]
    return out


# ---------- the sounds ----------
def blip():
    x = tone(1100, 0.05, (1, 2), decay=0.016, attack=0.003) + 0.06 * burst(0.05, 2000, 6000, 0.003)
    return x


def stamp_impact(big=1.0):
    """The seal meeting paper on a wooden bench: a bright clack, a wooden body, a little weight."""
    x = silence(0.6)
    # Tuned to A, the score's home note: a rebuttal starts on this hit, and the two have to be one sound.
    place(x, modal([1760, 2640, 4400, 6100], [0.03, 0.022, 0.016, 0.01], [1, 0.7, 0.45, 0.2], 0.12), 0, 0.9)           # the clack
    body = np.tanh(3 * filt(noise(0.09), 'band', [300, 900]) * env(0.09, 0.0008, 0.025))                               # wooden body, saturated
    place(x, body, 0, 0.9 * big)
    place(x, modal([220, 330, 550, 880], [0.07, 0.06, 0.045, 0.03], [0.8, 1, 0.6, 0.35], 0.25), 0, 0.55)               # wood
    place(x, tone(55, 0.12, decay=0.08), 0, 0.3)
    place(x, sweep(150, 55, 0.35, 0.08), 0, 0.45 * big)                                                                # weight
    place(x, burst(0.05, 1200, 6500, 0.01), 0.001, 0.35)                                                               # paper
    return x


def stamp():
    """0-0.22 s: the seal swings in. 0.22 s: impact, in step with the 矛盾 seal landing."""
    x = silence(0.9)
    sec = 0.22
    t = t_(sec)
    sw = noise(sec)
    # a rising band of noise, 800 Hz -> 4 kHz, swelling into the hit
    out = np.zeros_like(sw)
    for k, (lo, hi) in enumerate(((800, 1400), (1300, 2300), (2200, 4000))):
        seg = filt(sw, 'band', [lo, hi]) * np.clip((t / sec) * 3 - k, 0, 1) ** 2
        out += seg
    place(x, out * (t / sec) ** 1.5, 0, 0.35)
    place(x, stamp_impact(), sec, 1.0)
    return room(x, 0.2, 0.12)


def penalty():
    """A dry crack and a short buzz, then the falling sting: it says "wrong" from the first ms."""
    x = silence(0.7)
    place(x, crackle(0.04, 1200, 900, 7000, 0.0012), 0, 2.2)                             # the crack
    sec = 0.13
    t = t_(sec)
    buzz = np.sign(np.sin(2 * np.pi * 116 * t)) * env(sec, 0.002, 0.07)
    place(x, filt(buzz, 'band', [250, 2500]), 0, 0.5)                                    # the buzz
    sq = (1, 3, 5, 7)
    place(x, tone(n_hz('G4'), 0.12, sq, decay=0.2), 0.05, 0.6)                            # falling tritone sting
    place(x, tone(n_hz('C#4'), 0.26, sq, decay=0.25), 0.17, 0.6)
    return room(x, 0.2, 0.12)


def n_hz(name):
    return 440 * 2 ** ((lib.n(name) - 69) / 12)


def verdict():
    """Two gavel-seal hits as 無 and 罪 land (0.21 s, 0.66 s), then a bright major chime."""
    x = silence(2.0)
    place(x, stamp_impact(0.9), 0.21)
    place(x, stamp_impact(1.1), 0.66)
    notes = ('C6', 'E6', 'G6', 'C7')
    chime = fluid_notes(9, [(i * 0.06, 0.8, lib.n(p), 108) for i, p in enumerate(notes)], 0.9)
    chime += 0.6 * fluid_notes(8, [(i * 0.06, 0.8, lib.n(p), 100) for i, p in enumerate(notes)], 0.9)
    place(x, chime, 0.95, 1.2)
    return room(x, 0.35, 0.2)


def guilty():
    """Two heavy low hits as 有 and 罪 land, then a dark cluster that sinks away."""
    x = silence(2.2)
    for at in (0.21, 0.66):
        place(x, fluid_notes(47, [(0, 0.5, lib.n('C2'), 127)], 0.8), at, 0.9)            # timpani
        place(x, fluid_notes(0, [(0, 0.6, lib.n(p), 118) for p in ('C2', 'Db2', 'G2')], 0.8), at, 0.7)  # low piano cluster
    place(x, fluid_notes(48, [(0, 1.1, lib.n(p), 90) for p in ('C3', 'Db3', 'Gb3')], 1.4), 0.66, 0.5)    # strings, sinking
    return room(x, 0.4, 0.25)


def charge():
    """The stamp's hold (0.45 s): ticks that speed up and rise, under a swelling hiss."""
    sec = 0.45
    x = silence(sec + 0.05)
    at, k = 0.0, 0
    while at < sec - 0.02:
        f = 900 + 1300 * (at / sec)
        place(x, modal([f, f * 1.5], [0.01, 0.007], [1, 0.4], 0.04), at, 0.35 + 0.5 * at / sec)
        at += 0.075 * (1 - 0.6 * at / sec)
        k += 1
    t = t_(sec)
    place(x, filt(noise(sec), 'band', [1500, 5000]) * (t / sec) ** 2, 0, 0.12)
    return x


def miss():
    """A lesson's wrong answer: soft and low, two falling marimba notes. Not a punishment."""
    return fluid_notes(12, [(0, 0.18, lib.n('E4'), 90), (0.11, 0.3, lib.n('B3'), 80)], 0.6)


def got():
    x = silence(0.5)
    sl = filt(noise(0.16), 'band', [900, 7000]) * np.sin(np.pi * np.linspace(0, 1, int(0.16 * RATE))) ** 1.5
    place(x, sl, 0, 0.35)
    ch = fluid_notes(9, [(0.0, 0.3, lib.n('E6'), 100), (0.09, 0.35, lib.n('A6'), 108)], 0.4)
    place(x, ch, 0.1, 1.4)
    return room(x, 0.25, 0.15)


def note():
    x = silence(0.4)
    dens = lambda: rng.uniform(0, 0.13) ** 0.7 * 0.13 ** 0.3  # thickening as the note peels
    place(x, crackle(0.15, 700, 2000, 8000, 0.001, dens), 0, 1.6)
    place(x, filt(noise(0.05), 'low', 500) * env(0.05, 0.002, 0.012) + 0.5 * tone(190, 0.05, (1,), decay=0.015), 0.19, 0.7)
    place(x, fluid_notes(8, [(0, 0.2, lib.n('C7'), 70)], 0.2), 0.23, 0.5)
    return room(x, 0.2, 0.1)


def door():
    x = silence(0.5)
    place(x, modal([2300, 3800], [0.01, 0.008], [1, 0.6], 0.04), 0, 0.2)                 # latch
    wh = filt(noise(0.2), 'low', 700) * np.sin(np.pi * np.linspace(0, 1, int(0.2 * RATE))) ** 2
    place(x, wh, 0.01, 0.35)                                                             # the swing
    place(x, modal([85, 150, 290, 520], [0.12, 0.08, 0.05, 0.03], [1, 0.7, 0.4, 0.2], 0.3, 0.05), 0.18, 0.9)  # into the wall
    place(x, burst(0.04, 300, 3000, 0.01), 0.18, 0.5)
    return room(x, 0.3, 0.2)


def thud():
    x = silence(0.6)
    place(x, sweep(110, 48, 0.5, 0.13), 0, 1.0)
    place(x, modal([140, 260, 410], [0.08, 0.05, 0.04], [0.6, 0.4, 0.2], 0.3, 0.05), 0.0, 0.6)
    place(x, filt(noise(0.2), 'low', 600) * env(0.2, 0.003, 0.05), 0, 0.5)
    place(x, modal([300, 520], [0.03, 0.02], [0.5, 0.3], 0.1, 0.1), 0.09, 0.2)           # the desk knocks back
    place(x, filt(noise(0.12), 'band', [300, 800]) * env(0.12, 0.002, 0.03), 0, 0.5)     # body a phone can play
    x = filt(x, 'low', 900, 4)                                                           # through a wall
    return room(x, 0.35, 0.3)


def crinkle():
    x = silence(0.4)
    for at, d in ((0.0, 0.11), (0.14, 0.09), (0.26, 0.12)):
        c = crackle(d, 2200, 1800, 11000, 0.0008) * np.sin(np.pi * np.linspace(0, 1, int(d * RATE))) ** 0.5
        place(x, c, at, 1.0)
    return room(x, 0.15, 0.08)


def vv(text, speaker, pitch=0.0, speed=1.0, volume=1.0):
    B = 'http://127.0.0.1:50021'
    q = json.load(urllib.request.urlopen(urllib.request.Request(B + '/audio_query?' + urllib.parse.urlencode({'text': text, 'speaker': speaker}), method='POST')))
    q.update(pitchScale=pitch, speedScale=speed, volumeScale=volume, prePhonemeLength=0.0, postPhonemeLength=0.05, outputSamplingRate=24000)
    req = urllib.request.Request(B + '/synthesis?speaker=' + str(speaker), data=json.dumps(q).encode(), method='POST', headers={'Content-Type': 'application/json'})
    raw = urllib.request.urlopen(req).read()
    with tempfile.TemporaryDirectory() as d:
        p = Path(d) / 'v.wav'
        p.write_bytes(raw)
        sr, a = wavfile.read(p)
    a = a.astype(np.float64) / 32768
    return resample(a, int(len(a) * RATE / sr))


def gallery():
    """A gallery murmuring in surprise: overlapping whispers, swelling then settling."""
    x = silence(1.2)
    lines = [('えっ', 36), ('まさか', 19), ('うそ', 37), ('ほんとに', 36), ('どういうこと', 19), ('なんだって', 11),
             ('えーっ', 19), ('ざわざわ', 37), ('そんな', 11), ('あの人が', 36), ('まじか', 11), ('へえ', 19), ('うそでしょ', 37), ('えっ', 11)]
    for i, (text, spk) in enumerate(lines):
        v = vv(text, spk, pitch=rng.uniform(-0.08, 0.08), speed=rng.uniform(1.0, 1.25), volume=0.9)
        at = 0.02 + (i / len(lines)) ** 0.8 * 0.6 + rng.uniform(-0.03, 0.03)
        swell = 0.35 + 0.65 * np.sin(np.pi * min(1, (at + 0.1) / 0.9))
        place(x, v, max(0, at), swell * (0.55 if spk == 11 else 1.0))
    x = filt(x, 'band', [180, 5000])
    fade = np.ones_like(x)
    k = int(0.35 * RATE)
    fade[-k:] = np.linspace(1, 0, k) ** 1.5
    x *= fade
    return room(x, 0.6, 0.45)


def gallery_uproar():
    """The whole gallery at once: shouted whispers, benches, and it doesn't settle by itself."""
    x = silence(1.7)
    lines = [('ええーっ', 36), ('なんだって', 11), ('うそだろ', 11), ('まさか', 19), ('そんなばかな', 11), ('えーっ', 37), ('どういうこと', 36), ('ほんとに', 19),
             ('うそでしょ', 36), ('まじか', 11), ('だれが', 19), ('そんな', 37), ('ありえない', 36), ('えっ', 11), ('ざわざわ', 19), ('ざわざわ', 37), ('ひどい', 36), ('おいおい', 11)]
    for i, (text, spk) in enumerate(lines):
        v = vv(text, spk, pitch=rng.uniform(-0.06, 0.1), speed=rng.uniform(1.0, 1.3), volume=1.0)
        place(x, v, (i / len(lines)) ** 1.3 * 0.8, (0.8 if spk == 11 else 1.0) * rng.uniform(0.7, 1.0))
    for at in (0.12, 0.31, 0.44, 0.7):                                                    # benches
        place(x, modal([140, 260, 430], [0.05, 0.04, 0.03], [1, 0.7, 0.4], 0.2, 0.1), at, 0.5)
    x = np.tanh(1.3 * filt(x, 'band', [180, 5500]))
    k = int(0.4 * RATE)
    x[-k:] *= np.linspace(1, 0, k) ** 1.5
    return room(x, 0.6, 0.4)


def slam():
    x = silence(0.4)
    for at, g in ((0.0, 1.0), (0.007, 0.85)):                                            # two palms
        place(x, burst(0.03, 700, 5500, 0.006), at, 0.8 * g)
        place(x, modal([115, 230, 480, 860, 1500], [0.09, 0.07, 0.05, 0.03, 0.015], [1, 0.6, 0.45, 0.25, 0.12], 0.3, 0.04), at, 0.7 * g)
        place(x, sweep(95, 55, 0.2, 0.06), at, 0.6 * g)
    return room(x, 0.3, 0.2)


def saw_note(f, sec):
    """A band-limited saw whose pitch follows the array f (Hz)."""
    ph = 2 * np.pi * np.cumsum(f) / RATE
    k = np.arange(1, 24)
    return sum(np.sin(ph * h) / h * (f * h < 9000) for h in k)[:int(sec * RATE)]


def shock():
    """The floor goes: a tritone stab dives an octave, metal rings, and something heavy lands. Under 1 s."""
    sec = 0.62
    t = t_(sec)
    x = silence(sec)
    dive = 2 ** (-np.clip((t - 0.06) / 0.4, 0, 1) ** 1.5)                                 # one octave down in 400 ms
    for f, g in ((lib.n('C5'), 1), (lib.n('F#5'), 0.9), (lib.n('C6'), 0.35)):
        hz = 440 * 2 ** ((f - 69) / 12)
        for d in (0.994, 1.0, 1.007):
            x += saw_note(hz * d * dive, sec) * g * 0.16 * np.exp(-t / 0.22)
    metal = np.sin(2 * np.pi * 410 * t + 5 * np.exp(-t / 0.09) * np.sin(2 * np.pi * 410 * 3.53 * t)) * np.exp(-t / 0.16)
    x += 0.45 * metal
    x += 0.9 * np.sin(2 * np.pi * np.cumsum(35 + 35 * np.exp(-t / 0.08)) / RATE) * np.exp(-t / 0.2)
    place(x, burst(0.05, 700, 6000, 0.01), 0, 0.8)
    x = np.tanh(1.4 * x) * np.minimum(1, t / 0.001)
    return room(x, 0.35, 0.16)[:int(0.98 * RATE)] * np.minimum(1, np.linspace(6, 0, int(0.98 * RATE)))


def point():
    """A finger on paper, and the pencil: something is chosen, nothing is decided yet."""
    x = silence(0.14)
    place(x, modal([880, 1760, 3520], [0.02, 0.014, 0.008], [1, 0.6, 0.2], 0.08), 0, 0.7)
    place(x, burst(0.03, 1800, 6500, 0.006), 0, 0.35)
    place(x, filt(noise(0.06), 'band', [2500, 6000]) * np.sin(np.pi * t_(0.06) / 0.06) ** 2, 0.03, 0.10)
    return x


def clack():
    """Two wooden clappers, the way a stage announces that something is about to start: ton, TON."""
    x = silence(0.7)
    for at, g in ((0.0, 0.6), (0.2, 1.0)):
        place(x, modal([1175, 2060, 3390, 5200], [0.045, 0.03, 0.016, 0.008], [1, 0.75, 0.4, 0.2], 0.3), at, g)
        place(x, burst(0.02, 2500, 8000, 0.003), at, 0.5 * g)
    return room(x, 0.45, 0.3)


def phone():
    x = silence(0.8)
    def ring(sec):
        t = t_(sec)
        f = np.where((t * 18).astype(int) % 2 == 0, 1320, 1660)
        ph = 2 * np.pi * np.cumsum(f) / RATE
        e = np.minimum(1, t / 0.004) * np.minimum(1, (sec - t) / 0.01)
        return (np.sin(ph) + 0.25 * np.sin(2 * ph)) * e
    place(x, ring(0.24), 0.0, 0.5)
    place(x, ring(0.24), 0.34, 0.5)
    place(x, modal([1900, 3300], [0.008, 0.005], [1, 0.5], 0.03) + 0.4 * burst(0.03, 800, 4000, 0.004), 0.66, 0.4)  # picked up
    x = filt(x, 'band', [500, 6000])  # a small phone speaker
    return room(x, 0.15, 0.08)


def phone_off():
    x = silence(0.3)
    place(x, tone(425, 0.16, (1, 2, 3), decay=None, attack=0.006), 0, 0.5)
    return filt(x, 'band', [300, 4000])


def kacha():
    x = silence(0.4)
    place(x, filt(noise(0.05), 'band', [2500, 8000]) * env(0.05, 0.01, 0.02), 0.0, 0.25)  # key scrapes round
    place(x, modal([2850, 4620, 7300, 640], [0.025, 0.018, 0.01, 0.03], [1, 0.6, 0.3, 0.4], 0.15, 0.02), 0.055, 0.8)  # the click
    place(x, burst(0.008, 2000, 9000, 0.0015), 0.055, 0.5)
    return room(x, 0.15, 0.1)


def gashan():
    x = silence(0.9)
    place(x, burst(0.02, 400, 12000, 0.004), 0, 1.0)                                     # impact
    place(x, sweep(140, 60, 0.15, 0.04), 0, 0.4)
    for _ in range(70):                                                                  # shards
        at = rng.exponential(0.12)
        if at > 0.55:
            continue
        f = rng.uniform(2500, 11000)
        shard = modal([f, f * rng.uniform(1.4, 2.3), f * rng.uniform(2.5, 3.6)],
                      [rng.uniform(0.01, 0.06)] * 3, [1, 0.5, 0.25], 0.15)
        place(x, shard, at, rng.uniform(0.08, 0.3) * np.exp(-at / 0.3))
    for at in (0.32, 0.45, 0.52, 0.66):                                                  # pieces landing in snow
        puff = filt(noise(0.08), 'low', 900) * env(0.08, 0.004, 0.02)
        place(x, puff, at, rng.uniform(0.15, 0.3))
    return room(x, 0.3, 0.18)


def dosa():
    x = silence(0.8)
    slide = filt(noise(0.25), 'band', [400, 3000]) * np.linspace(0, 1, int(0.25 * RATE)) ** 2
    place(x, slide, 0.0, 0.08)                                                           # it lets go
    body = filt(noise(0.55), 'low', 260, 4) * env(0.55, 0.025, 0.16)
    place(x, body, 0.22, 2.2)                                                            # the soft weight
    place(x, sweep(70, 40, 0.4, 0.12), 0.22, 0.6)
    place(x, filt(noise(0.3), 'band', [300, 800]) * env(0.3, 0.015, 0.07), 0.22, 0.45)  # body a phone can play
    place(x, filt(noise(0.2), 'band', [1500, 6000]) * env(0.2, 0.01, 0.05), 0.23, 0.05)  # a little crunch
    return room(x, 0.3, 0.2)


def squeak():
    x = silence(1.2)
    for k, at in enumerate((0.0, 0.29, 0.58, 0.87)):
        crunch = crackle(0.09, 2500, 900, 5000, 0.0012) * env(0.09, 0.004, 0.035)
        place(x, crunch, at, 1.2)
        sec = 0.09
        t = t_(sec)
        f0 = rng.uniform(1250, 1500) + 450 * np.sin(np.pi * t / sec)
        ph = 2 * np.pi * np.cumsum(f0) / RATE
        am = 1 + 0.6 * filt(rng.standard_normal(len(t)), 'low', 120)
        sq = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * am * np.sin(np.pi * t / sec) ** 2
        place(x, sq, at + 0.025, 0.22)
    return room(x, 0.2, 0.1)


SOUNDS = {f.__name__: f for f in (blip, stamp, penalty, verdict, got, note, door, thud, crinkle, gallery, slam, shock,
                                   phone, phone_off, kacha, gashan, dosa, squeak, guilty, charge, miss, point, clack, gallery_uproar)}

# Loudness tiers: peak momentary loudness (400 ms, K-weighted) measured as a phone would play
# it (high-passed at 350 Hz), so a bass-heavy hit isn't judged louder than a phone hears it.
TIER = {'stamp': -14, 'verdict': -14, 'shock': -14, 'guilty': -14,
        'penalty': -17, 'slam': -17, 'gallery': -17, 'got': -17,
        'door': -20, 'kacha': -20, 'gashan': -20, 'dosa': -20, 'squeak': -20, 'thud': -20, 'crinkle': -20, 'charge': -20,
        'phone': -22, 'phone_off': -22, 'miss': -22,
        'blip': -24, 'note': -24, 'point': -31, 'clack': -18, 'gallery_uproar': -15}
# Sounds whose timing is designed against the picture: never trim their start.
TIMED = {'stamp', 'verdict', 'guilty', 'charge', 'clack'}
# Prompts for sounds made here first, and for old ones that were remade to a new design.
NEW = {'stamp': 'A heavy wooden seal swung down onto paper on a desk, in step with the picture: 0.22 s of rising air, then the hit. A bright clack (1760 and 2640 Hz), a wooden body (220 and 330 Hz), a crisp paper slap and a short 55 Hz weight. Tuned to A so the rebuttal music can start on it. No ring, no reverb wash.',
       'shock': 'The floor drops: a two-note saw stab a tritone apart (C5 and F sharp 5) that dives an octave in 0.4 s, a hard FM metal hit on top and a 70 to 35 Hz drop underneath. Under one second. It plays into silence, just after the music is cut dead.',
       'point': 'Choosing something: a fingertip on paper, a tiny wooden tick at A5 and the first scratch of a pencil. 0.1 s, very quiet.',
       'clack': 'Two wooden clappers struck twice, soft then hard, 0.2 s apart, in a wooden hall: a stage announcing that something is about to begin. Opens each cross-examination.',
       'gallery_uproar': 'A full courtroom gallery bursting out at once in Japanese: overlapping gasps and shouted whispers from men and women, benches knocking, 1.7 s, no single voice understandable.',
       'guilty': 'Guilty verdict: two heavy low hits as the characters land, then a dark sinking cluster.',
       'charge': 'The stamp hold (0.45 s): accelerating, rising ticks under a swelling hiss, leading into the stamp.',
       'miss': 'A lesson\'s wrong answer: two soft falling marimba notes. Gentle, not a punishment.'}


def peak_momentary(x):
    from scipy.signal import lfilter
    y = filt(x, 'high', 350, 2)
    b1, a1 = [1.53090959, -2.65116903, 1.16916686], [1.0, -1.66375011, 0.71265753]
    b2, a2 = [1.0, -2.0, 1.0], [1.0, -1.98998199, 0.99007225]
    y = lfilter(b2, a2, lfilter(b1, a1, y))
    blk = int(0.4 * RATE)
    y2 = np.concatenate([y ** 2, np.zeros(blk)])
    c = np.concatenate([[0], np.cumsum(y2)])
    ms = (c[blk:] - c[:-blk]) / blk
    return -0.691 + 10 * np.log10(ms.max() + 1e-12)


def main(names):
    m = lib.manifest()
    by_id = {a['id']: a for a in m['assets']}
    for name in names or SOUNDS:
        x = SOUNDS[name]().astype(np.float64)
        if name not in TIMED:  # trim any lead silence
            nz = np.nonzero(np.abs(x) > 1e-4 * np.max(np.abs(x)))[0]
            x = x[nz[0]:] if len(nz) else x
        x = x * 10 ** ((TIER[name] - peak_momentary(x)) / 20)
        if np.max(np.abs(x)) > 10 ** (-1 / 20):  # keep peaks under -1 dBFS
            x = lib.softclip(x.astype(np.float32), knee_db=-4.0, ceiling_db=-1.0).astype(np.float64)
        x = x.astype(np.float32)
        # end where the tail falls under -60 dB, with a short fade so nothing clicks
        loud = np.nonzero(np.abs(x) > 10 ** (-66 / 20))[0]
        x = x[:loud[-1] + 1] if len(loud) else x
        k = min(len(x), int(0.03 * RATE))
        x[-k:] *= np.linspace(1, 0, k) ** 2
        rel = f'sfx/{name}.mp3'
        lib.encode(x, rel, '96k')
        if f'sfx.{name}' not in by_id:
            e = {'status': 'final', 'source': None, 'id': f'sfx.{name}', 'kind': 'sfx', 'style': 'sfx', 'file': rel}
            m['assets'].append(e)
            by_id[e['id']] = e
        e = by_id[f'sfx.{name}']
        old = e.get('file')
        if old and old != rel and (lib.ASSETS / old).exists():
            (lib.ASSETS / old).unlink()
        src = SOURCE + ('; whispers: VOICEVOX:四国めたん, VOICEVOX:九州そら, VOICEVOX:玄野武宏' if name.startswith('gallery') else '')
        src += '; soundfont notes: GeneralUser GS' if name in ('verdict', 'got', 'note', 'guilty', 'miss') else ''
        e.update(file=rel, status='final', source=src, seconds=round(len(x) / RATE, 2), prompt=NEW.get(name) or e['prompt'])
        print(f'{name:10s} {len(x) / RATE:5.2f}s  peak momentary (phone) {peak_momentary(x.astype(np.float64)):6.1f} LUFS  peak {20 * np.log10(np.max(np.abs(x))):5.1f} dBFS')
    lib.save_manifest(m)


if __name__ == '__main__':
    main(sys.argv[1:])
