"""Render HANKO!'s score.   python scripts/audio/score/render.py [cue ...]   (--dry: measure only)

Every cue is written note by note in courtroom.py, places.py and pursuit.py, played on the instruments in
synth.py and band.py plus an orchestra from the GeneralUser GS soundfont, and mastered for a phone's speaker.
Files are intro (or half a second of lead-in) + loop + one second of guard; the loop points go in the manifest.

Tools: numpy, scipy, ffmpeg, FluidSynth and GeneralUser-GS.sf2 (set HANKO_TOOLS to the folder holding them).
"""
from __future__ import annotations

import json
import sys
import time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent)]
import synth as S
import band as Q
import courtroom
import places
import pursuit
import lib
from synth import SR

PROMPTS = json.loads((HERE / 'prompts.json').read_text(encoding='utf8'))
SOURCE = 'Composed for HANKO! in code (scripts/audio/score); own synthesiser, with orchestral notes from the GeneralUser GS soundfont (free for any use)'
# Loudness on a phone speaker, LUFS. Quiet cues are quiet on purpose.
LEVEL = {'jinmon': -17.5, 'kaitei': -17.5, 'hitori': -20.0, 'jihaku': -19.0, 'haru': -18.5}
NAMES = [*courtroom.CUES, *places.MORE, *pursuit.CUES]


def build(name):
    """-> track, stem groups, (intro track, bars) or None, phone loudness"""
    if name in pursuit.CUES:
        fn, intro = pursuit.CUES[name]
        t, groups = fn()
        return t, groups, (intro(t) if intro else None), -17.5
    if name in places.MORE:
        t, intro, lv = places.MORE[name]()
    else:
        (t, intro), lv = courtroom.CUES[name](), LEVEL[name]
    return t, {'all': list(t.buses)}, intro, lv


def render(name):
    """-> audio (intro + loop + guard), info"""
    t, groups, intro, lv = build(name)
    raw = sum(Q.stem_mix(t, groups).values())
    full = sum(Q.finish(t, groups, phone_target=lv).values())
    if intro:
        a, ls, le = Q.splice(intro[0], None, full, float(np.sqrt(np.mean(full ** 2) / np.mean(raw ** 2))), intro[1])
        # an entrance may be as loud as the loudest passage, not louder
        k, w = int(ls * SR), int(t.sec(16) * SR)
        top = max(S.lufs(S.phone(full[i:i + w])) for i in range(0, len(full) - w + 1, w))
        over = S.lufs(S.phone(a[:k])) - top
        if over > 0:
            r = np.ones(len(a))
            r[:k] = 10 ** (-over / 20)
            r[k - SR // 20:k] = np.linspace(10 ** (-over / 20), 1, SR // 20)
            a = a * r[:, None]
    else:  # half a second of the loop's end in front, in case a decoder trims the start
        a, ls, le = np.concatenate([full[-SR // 2:], full, full[:SR]]), .5, .5 + t.N / SR
    c = 10 ** (-1 / 20)
    a = np.where(np.abs(a) > .75, np.sign(a) * (.75 + (c - .75) * np.tanh((np.abs(a) - .75) / (c - .75))), a)  # joins can stack up
    ph = S.phone(full)
    bar, step = t.N / t.bars, 4 if t.bars % 4 == 0 else 2
    info = dict(name=name, seconds=round(t.N / SR, 3), start=0 if intro else .5, loopStart=round(ls, 6), loopEnd=round(le, 6), phone=round(S.lufs(ph), 1), full=round(S.lufs(full), 1),
                seam=round(float(np.abs(full[0] - full[-1]).max() / np.abs(np.diff(full, axis=0)).max()), 2),
                sections=[round(S.lufs(ph[int(i * bar):int((i + step) * bar)]), 1) for i in range(0, t.bars - step + 1, step)])
    return a.astype(np.float32), info


def job(args):
    name, dry = args
    t0 = time.time()
    a, info = render(name)
    if not dry:
        lib.encode(a, f'music/{name}.mp3', '128k')
    return info, time.time() - t0


def main(names, dry=False):
    done = []
    with ProcessPoolExecutor(min(6, len(names))) as ex:
        for info, s in ex.map(job, [(n, dry) for n in names]):
            print(f"{info['name']:14s} phone {info['phone']:6.1f}  full {info['full']:6.1f}  seam {info['seam']}  loop {info['seconds']:5.1f}s  sections {info['sections']}  {s:.0f}s", flush=True)
            done.append(info)
    if dry:
        return
    m = lib.manifest()
    by_id = {a['id']: a for a in m['assets']}
    for i in done:
        e = by_id.get(f"music.{i['name']}")
        if not e:
            e = {'status': 'final', 'source': SOURCE, 'id': f"music.{i['name']}", 'kind': 'music', 'style': 'music'}
            last = max(k for k, a in enumerate(m['assets']) if a['kind'] == 'music')
            m['assets'].insert(last + 1, e)
        e.update(status='final', source=SOURCE, file=f"music/{i['name']}.mp3", seconds=i['seconds'], prompt=PROMPTS[i['name']], loopStart=i['loopStart'], loopEnd=i['loopEnd'])
        e.pop('start', None)
        if i['start']:
            e['start'] = i['start']
    lib.save_manifest(m)


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    main(args or NAMES, '--dry' in sys.argv)
