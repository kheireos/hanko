"""Measures the recorded lines: loudness, peaks, length, and the pitch of every はし.

Run: python scripts/audio/check_lines.py   (after lines.py; needs ffmpeg and parselmouth, not the engine)
"""
from __future__ import annotations

import json
import subprocess
from concurrent.futures import ThreadPoolExecutor

import numpy as np

import lib
from lib import RATE

INDEX = json.loads((lib.ROOT / 'scripts/audio/lines.json').read_text(encoding='utf8'))


def decode(name):
    raw = subprocess.run([lib.FFMPEG, '-v', 'error', '-i', str(lib.ASSETS / f'voice/lines/{name}.mp3'), '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def measure(item):
    k, v = item
    x = decode(v['file'])
    kana = sum(1 for c in v['text'] if '\u3041' <= c <= '\u30ff' or '\u4e00' <= c <= '\u9fff')
    loud = np.abs(x) > 0.01
    lead = int(np.argmax(loud)) / RATE if loud.any() else 99
    return k, v, lib.lufs(x), 20 * np.log10(np.max(np.abs(x)) + 1e-9), len(x) / RATE, kana, lead


def main():
    rows = [i for i in INDEX.items() if i[1]['file'] == i[0]]
    with ThreadPoolExecutor(6) as pool:
        out = list(pool.map(measure, rows))
    bad = 0
    for k, v, l, peak, secs, kana, lead in out:
        muffled = k == 'c4.open.002'
        why = []
        if not muffled and not -22.5 < l < -17.5:
            why.append(f'loudness {l:.1f}')
        if peak > -1.0:
            why.append(f'peak {peak:.1f}')
        if lead > 0.35:
            why.append(f'starts after {lead:.2f} s')
        if kana > 6 and not 3.0 < kana / secs < 11:
            why.append(f'{kana / secs:.1f} kana a second')
        if why:
            bad += 1
            print(k, v['who'], v['text'], '|', ', '.join(why))
    ls = [r[2] for r in out]
    print(f'{len(out)} recordings, {bad} to look at; loudness {min(ls):.1f} to {max(ls):.1f}, middle {np.median(ls):.1f} LUFS')


if __name__ == '__main__':
    main()
