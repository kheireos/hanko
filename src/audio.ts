// Music, sound effects and voice. Files come from the manifest; voice items
// without a file are spoken with the browser's Japanese speech synthesis.
import { asset, assetUrl, assetsOfKind, voiceLineUrl } from './assets';

const sfxIds = () => assetsOfKind('sfx').map((a) => a.id);

/**
 * A short buzz on phones that support it; nothing elsewhere (iPhones have no vibration API).
 * Reduce motion turns off the small ones; `always` is for the few that carry meaning, like a lost seal.
 */
export function haptic(pattern: number | number[], always = false) {
  if (!always && document.body.classList.contains('reduced-motion')) return;
  navigator.vibrate?.(pattern);
}

/** Effects played below the level they were made at, so the mix sits right against the stamp. */
const SFX_GAIN: Record<string, number> = { penalty: 0.79 };

class AudioManager {
  ctx: AudioContext | null = null;
  private buffers = new Map<string, Promise<AudioBuffer | null>>();
  private musicGain!: GainNode;
  /** Between the music and its volume: pulled down under big moments and spoken words. */
  private duckGain!: GainNode;
  /** A low-pass over all the music, open except when muffled. */
  private musicTone!: BiquadFilterNode;
  private sfxGain!: GainNode;
  /** Everything spoken: the story's lines and the words of the lessons. */
  private voiceGain!: GainNode;
  private musicSource: AudioBufferSourceNode | null = null;
  /** Each track has its own fader, so a fade-out never rides the shared duck. */
  private musicFader: GainNode | null = null;
  /** True while the music is held down until further notice (a guilty verdict's silence). */
  private duckHeld = false;
  /** Counts ducks, so a voice that is cut off only lifts the one it made. */
  private duckTurn = 0;
  private musicId: string | null = null;
  /** Counts music changes, so a slow download can't start a track that has been replaced. */
  private musicTurn = 0;
  musicVolume = 0.5;
  sfxVolume = 0.7;
  voiceVolume = 0.8;
  voiceRate = 0.8;
  private jaVoice: SpeechSynthesisVoice | null = null;

  /** True once the browser lets the game make sound. Before the first tap most say no; a moment is enough to know. */
  async allowed(): Promise<boolean> {
    this.unlock();
    for (let i = 0; i < 6 && this.ctx!.state !== 'running'; i++) await new Promise((r) => setTimeout(r, 25));
    return this.ctx!.state === 'running';
  }

  /**
   * Browsers block audio until a tap, so call this from one: from its click. An iPhone doesn't count
   * the finger going down (pointerdown), only the tap it makes.
   */
  unlock() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.duckGain = this.ctx.createGain();
      this.musicTone = this.ctx.createBiquadFilter();
      this.musicTone.type = 'lowpass';
      this.musicTone.frequency.value = 20000;
      this.duckGain.connect(this.musicTone).connect(this.musicGain);
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.voiceGain.connect(this.ctx.destination);
      this.applyVolumes();
      // Decode every effect now, so the first stamp of the game isn't late.
      for (const id of sfxIds()) void this.load(id);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    this.pickVoice();
    if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => this.pickVoice();
  }

  applyVolumes() {
    if (!this.ctx) return;
    this.musicGain.gain.value = this.musicVolume * 0.6;
    this.sfxGain.gain.value = this.sfxVolume;
    this.voiceGain.gain.value = this.voiceVolume;
  }

  private load(id: string): Promise<AudioBuffer | null> {
    let p = this.buffers.get(id);
    if (!p) {
      const url = assetUrl(id);
      p = !url || !this.ctx
        ? Promise.resolve(null)
        : fetch(url)
            .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
            .then((b) => this.ctx!.decodeAudioData(b))
            .catch(() => null);
      this.buffers.set(id, p);
    }
    return p;
  }

  /** Fetch and decode a track now, so a cue that has to land on a beat isn't late for it. */
  preload(...names: string[]) {
    if (this.ctx) for (const n of names) void this.load(`music.${n}`);
  }

  /**
   * Change the music. The same track again is left playing unless `restart` is set.
   * `fade` is how long the old track takes to go, `delay` when the new one starts (both in seconds
   * from now), and `from` a place in the file to start at instead of its beginning.
   */
  async music(name: string | null, o: { restart?: boolean; fade?: number; delay?: number; from?: number } = {}) {
    const id = name && name !== 'none' ? `music.${name}` : null;
    if (id === this.musicId && !o.restart) return;
    this.musicId = id;
    const turn = ++this.musicTurn;
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const old = this.musicSource;
    const oldFader = this.musicFader;
    if (old && oldFader) {
      // The old track leaves the duck at the level it was heard at, and fades from there:
      // lifting the duck for the new track must not swell the old one back up.
      const fade = o.fade ?? 0.6;
      const level = this.duckGain.gain.value * oldFader.gain.value;
      oldFader.disconnect();
      oldFader.connect(this.musicTone);
      oldFader.gain.cancelScheduledValues(now);
      oldFader.gain.setValueAtTime(level, now);
      oldFader.gain.linearRampToValueAtTime(0, now + fade);
      old.stop(now + fade + 0.05);
    }
    this.musicSource = null;
    this.musicFader = null;
    // A new track (or silence) always starts with the duck open.
    const g = this.duckGain.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(1, now);
    this.duckHeld = false;
    if (!id) return;
    const buf = await this.load(id);
    if (!buf || turn !== this.musicTurn) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    // Files are intro (or a short lead-in) + loop + guard, so the loop never depends on
    // where a decoder starts or ends the file.
    const entry = asset(id);
    if (entry?.loopEnd && entry.loopEnd <= buf.duration) {
      src.loopStart = entry.loopStart ?? 0;
      src.loopEnd = entry.loopEnd;
    }
    const when = Math.max(ctx.currentTime, now + (o.delay ?? 0));
    const fader = ctx.createGain();
    fader.gain.setValueAtTime(0, when);
    fader.gain.linearRampToValueAtTime(1, when + 0.008); // short: the first note is often a hit
    src.connect(fader).connect(this.duckGain);
    src.start(when, o.from ?? entry?.start ?? 0);
    this.musicSource = src;
    this.musicFader = fader;
    this.forgetOldTracks(id);
  }

  /** A decoded track is about 20 MB: keep the last few, not the whole score. */
  private forgetOldTracks(current: string) {
    const music = [...this.buffers.keys()].filter((k) => k.startsWith('music.') && k !== current);
    for (const k of music.slice(0, Math.max(0, music.length - 4))) this.buffers.delete(k);
  }

  /** The music goes behind a wall for a moment: a seal was lost. */
  muffle(hold = 0.8, release = 1.6) {
    if (!this.ctx) return;
    const f = this.musicTone.frequency;
    const t = this.ctx.currentTime;
    f.cancelScheduledValues(t);
    f.setValueAtTime(f.value, t);
    f.exponentialRampToValueAtTime(500, t + 0.06);
    f.setValueAtTime(500, t + 0.06 + hold);
    f.exponentialRampToValueAtTime(20000, t + 0.06 + hold + release);
  }

  /**
   * Pull the music down to `level` in `attack` seconds, hold, then bring it back over `release`.
   * hold Infinity keeps it down until the next duck() or music change.
   */
  duck(level: number, hold: number, release = 1.2, attack = 0.04) {
    if (!this.ctx) return;
    this.duckTurn++;
    const g = this.duckGain.gain;
    const t = this.ctx.currentTime;
    this.duckHeld = hold === Infinity && level < 1;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(level, t + attack);
    if (hold === Infinity) return;
    g.setValueAtTime(level, t + attack + hold);
    g.linearRampToValueAtTime(1, t + attack + hold + release);
  }

  get currentMusic(): string | null {
    return this.musicId ? this.musicId.replace(/^music\./, '') : null;
  }

  private playing = new Map<string, AudioBufferSourceNode>();

  /** `first`: nobody speaks over the front of this one (a hit, a ringing phone). */
  async sfx(name: string, rate = 1, first = false) {
    if (!this.ctx) return;
    const buf = await this.load(`sfx.${name}`);
    if (!buf) return;
    if (first) this.clearAt = this.ctx.currentTime + Math.min(buf.duration, 0.8);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const trim = SFX_GAIN[name];
    if (trim) {
      const g = this.ctx.createGain();
      g.gain.value = trim;
      src.connect(g).connect(this.sfxGain);
    } else src.connect(this.sfxGain);
    src.start();
    this.playing.set(name, src);
    src.onended = () => {
      if (this.playing.get(name) === src) this.playing.delete(name);
    };
  }

  /** Cut a sound short (the stamp's charge when the hold is let go). */
  stopSfx(name: string) {
    const src = this.playing.get(name);
    if (!src || !this.ctx) return;
    this.playing.delete(name);
    src.stop(this.ctx.currentTime + 0.02);
  }

  // ------------------------------------------------------------ spoken lines
  /** The recordings of the scene being played. */
  private lines = new Map<string, Promise<AudioBuffer | null>>();
  private line: { src: AudioBufferSourceNode; fader: GainNode; duck: number } | null = null;
  /** Counts lines, so a slow download can't speak over the next one. */
  private lineTurn = 0;
  private lineEnds = 0;
  /** No voice starts before this moment: a hit has just landed. */
  private clearAt = 0;

  private loadLine(file: string): Promise<AudioBuffer | null> {
    let p = this.lines.get(file);
    if (!p) {
      p = fetch(voiceLineUrl(file))
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
        .then((b) => this.ctx!.decodeAudioData(b))
        .catch(() => {
          this.lines.delete(file); // a dropped connection: the next tap tries again
          return null;
        });
      this.lines.set(file, p);
    }
    return p;
  }

  /** Fetch a scene's recordings ahead of its lines, and let go of the last scene's. */
  preloadLines(files: string[]) {
    if (!this.ctx || !this.voiceVolume) return;
    for (const f of [...this.lines.keys()]) if (!files.includes(f)) this.lines.delete(f);
    for (const f of files) void this.loadLine(f);
  }

  /** True from the moment a line is asked for until its last sound. */
  get speaking(): boolean {
    return !!this.ctx && this.ctx.state === 'running' && this.ctx.currentTime < this.lineEnds;
  }

  /** Speak a recorded line over the music, cutting off the one before it. */
  async sayLine(file: string) {
    this.stopLine();
    const ctx = this.ctx;
    if (!ctx) return;
    const turn = this.lineTurn;
    this.lineEnds = Infinity;
    const buf = await this.loadLine(file);
    if (turn !== this.lineTurn) return;
    if (!buf) {
      this.lineEnds = 0;
      return;
    }
    const now = ctx.currentTime;
    const when = Math.max(now, this.clearAt);
    const src = ctx.createBufferSource();
    const fader = ctx.createGain();
    src.buffer = buf;
    src.connect(fader).connect(this.voiceGain);
    src.start(when);
    this.lineEnds = when + buf.duration;
    // Under a held silence the music stays down: a voice must not bring it back.
    if (!this.duckHeld) this.duck(0.5, when - now + buf.duration, 0.5, 0.08);
    this.line = { src, fader, duck: this.duckTurn };
  }

  stopLine() {
    this.lineTurn++;
    const l = this.line;
    const running = this.speaking;
    this.line = null;
    this.lineEnds = 0;
    if (!l || !running || !this.ctx) return;
    const t = this.ctx.currentTime;
    l.fader.gain.setValueAtTime(1, t);
    l.fader.gain.linearRampToValueAtTime(0, t + 0.04);
    l.src.stop(t + 0.05);
    if (l.duck === this.duckTurn && !this.duckHeld) this.duck(1, 0, 0, 0.4);
  }

  private pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = speechSynthesis.getVoices();
    this.jaVoice = voices.find((v) => v.lang === 'ja-JP') ?? voices.find((v) => v.lang.startsWith('ja')) ?? null;
  }

  /** False when the browser has no Japanese speech voice (lessons then show romaji more prominently). */
  get hasJapaneseVoice(): boolean {
    return !!this.jaVoice;
  }

  /** Speak a voice item (manifest id like "voice.word.kagi"); falls back to speech synthesis. */
  async say(voiceId: string, fallbackText: string) {
    this.stopLine();
    const entry = asset(voiceId);
    if (entry?.file && this.ctx) {
      const buf = await this.load(voiceId);
      if (buf) {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.voiceGain);
        // Under a held silence the music stays down: a spoken word must not bring it back.
        if (!this.duckHeld) this.duck(0.45, buf.duration, 0.4, 0.08);
        src.start();
        return;
      }
    }
    this.speak(entry?.text ?? fallbackText);
  }

  speak(text: string) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    if (this.jaVoice) u.voice = this.jaVoice;
    u.rate = this.voiceRate;
    u.volume = this.voiceVolume;
    speechSynthesis.speak(u);
  }
}

export const audio = new AudioManager();
