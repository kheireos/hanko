"""Shared tools for HANKO!'s audio: pitch names, a room, loudness, encoding and the manifest.

External tools (free): FluidSynth, GeneralUser GS soundfont, ffmpeg.
Set HANKO_TOOLS to the folder holding them (default: a tools folder beside the project).
"""
from __future__ import annotations

import json
import math
import os
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from scipy.io import wavfile

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / 'public' / 'assets'
TOOLS = Path(os.environ.get('HANKO_TOOLS', ROOT.parent / 'tools'))  # a tools folder beside the project
SF2 = TOOLS / 'GeneralUser-GS.sf2'
FLUIDSYNTH = next(TOOLS.glob('fluidsynth/**/bin/fluidsynth.exe'), None)
FFMPEG = os.environ.get('FFMPEG', 'ffmpeg')
RATE = 44100

# ---------- pitch ----------
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def n(name: str) -> int:
    """'A4' -> 69, 'Bb3' -> 58, 'F#5' -> 78."""
    letter, rest = name[0].upper(), name[1:]
    acc = 0
    while rest and rest[0] in '#b':
        acc += 1 if rest[0] == '#' else -1
        rest = rest[1:]
    return 12 * (int(rest) + 1) + NOTE[letter] + acc


# ---------- room ----------
_IR = {}


def impulse_response(room: float) -> np.ndarray:
    """A fixed, seeded stereo hall: decaying noise, darker as it fades."""
    from scipy.signal import butter, lfilter
    key = round(room, 3)
    if key in _IR:
        return _IR[key]
    t60 = 0.8 + 2.4 * room
    n = int(t60 * RATE)
    t = np.arange(n) / RATE
    rng = np.random.default_rng(1234)
    chans = []
    for c in range(2):
        noise = rng.standard_normal(n)
        lo = lfilter(*butter(2, 500 / (RATE / 2), 'low'), noise) * np.exp(-6.91 * t / (t60 * 1.15))
        mid = lfilter(*butter(2, [500 / (RATE / 2), 4000 / (RATE / 2)], 'band'), noise) * np.exp(-6.91 * t / t60)
        hi = lfilter(*butter(2, 4000 / (RATE / 2), 'high'), noise) * np.exp(-6.91 * t / (t60 * 0.5))
        ir = lo + mid + 0.6 * hi
        pre = int(0.018 * RATE)
        ir = np.concatenate([np.zeros(pre), ir])[:n]
        ir[pre:pre + 400] *= np.linspace(0, 1, 400)
        ir /= np.sqrt(np.sum(ir ** 2))
        chans.append(ir)
    _IR[key] = np.stack(chans, axis=1).astype(np.float32)
    return _IR[key]


# ---------- levels and encoding ----------
def lufs(a: np.ndarray) -> float:
    """Integrated loudness (ITU-R BS.1770, ungated approximation with -70/-10 gating)."""
    from scipy.signal import lfilter
    x = a if a.ndim == 2 else a[:, None]
    # K-weighting at 44.1 kHz
    b1, a1 = [1.53090959, -2.65116903, 1.16916686], [1.0, -1.66375011, 0.71265753]
    b2, a2 = [1.0, -2.0, 1.0], [1.0, -1.98998199, 0.99007225]
    y = lfilter(b2, a2, lfilter(b1, a1, x, axis=0), axis=0)
    blk, hop = int(0.4 * RATE), int(0.1 * RATE)
    if len(y) < blk:
        ms = np.mean(np.sum(y ** 2, axis=1))
        return -0.691 + 10 * math.log10(ms + 1e-12)
    zs = np.array([np.mean(np.sum(y[i:i + blk] ** 2, axis=1)) for i in range(0, len(y) - blk + 1, hop)])
    l = -0.691 + 10 * np.log10(zs + 1e-12)
    zs = zs[l > -70]
    rel = -0.691 + 10 * math.log10(np.mean(zs) + 1e-12) - 10
    zs2 = zs[(-0.691 + 10 * np.log10(zs + 1e-12)) > rel]
    return -0.691 + 10 * math.log10(np.mean(zs2) + 1e-12)


def softclip(a: np.ndarray, knee_db=-7.0, ceiling_db=-1.0) -> np.ndarray:
    """Memoryless soft limiter: below the knee nothing changes; above it, peaks
    bend smoothly toward the ceiling. Being memoryless it keeps a loop periodic."""
    t, c = 10 ** (knee_db / 20), 10 ** (ceiling_db / 20)
    x = np.abs(a)
    over = x > t
    y = a.copy()
    y[over] = np.sign(a[over]) * (t + (c - t) * np.tanh((x[over] - t) / (c - t)))
    return y.astype(np.float32)


def level(a: np.ndarray, target_lufs: float, ceiling_db=-1.0, measure=None) -> np.ndarray:
    m = lufs(a if measure is None else measure)
    g = 10 ** ((target_lufs - m) / 20)
    peak = np.max(np.abs(a)) * g
    lim = 10 ** (ceiling_db / 20)
    if peak > lim:
        g *= lim / peak
    return (a * g).astype(np.float32)


def encode(a: np.ndarray, rel: str, bitrate='128k'):
    """Write public/assets/<rel> (mp3) from a float array."""
    out = ASSETS / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / 'x.wav'
        wavfile.write(w, RATE, np.clip(a, -1, 1).astype(np.float32))
        subprocess.run([FFMPEG, '-v', 'error', '-y', '-i', str(w), '-c:a', 'libmp3lame', '-b:a', bitrate, str(out)], check=True)
    return out


# ---------- manifest ----------
def manifest():
    return json.loads((ASSETS / 'manifest.json').read_text(encoding='utf8'))


def _js_numbers(v):
    """48.0 -> 48, as JavaScript's JSON.stringify writes it, so the Node scripts' rewrites match."""
    if isinstance(v, float) and v.is_integer():
        return int(v)
    if isinstance(v, dict):
        return {k: _js_numbers(x) for k, x in v.items()}
    if isinstance(v, list):
        return [_js_numbers(x) for x in v]
    return v


def save_manifest(m):
    """One asset per line, the layout scripts/manifest.mjs writes."""
    m = _js_numbers(m)
    js = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
    styles = ',\n'.join(f'      {js(k)}: {js(v)}' for k, v in m['styles'].items())
    assets = ',\n'.join('    ' + js(a) for a in m['assets'])
    text = f'{{\n  "about": {js(m["about"])},\n  "styles": {{\n{styles}\n  }},\n  "assets": [\n{assets}\n  ]\n}}\n'
    (ASSETS / 'manifest.json').write_text(text, encoding='utf8', newline='\n')
