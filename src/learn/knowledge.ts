// What the player knows, and when each item is due again (Leitner boxes).
// A correct answer promotes an item only when it is due, so spacing is real:
// box 1 -> 2 needs at least a minute, box 2 -> 3 at least ten minutes, and so on.

export const INTERVALS_MS = [0, 60_000, 10 * 60_000, 86_400_000, 3 * 86_400_000, 7 * 86_400_000, 21 * 86_400_000];
export const MAX_BOX = INTERVALS_MS.length - 1;
/** From this box on, a word is shown as plain Japanese (no furigana, no gloss). */
export const KNOWN_BOX = 2;
/** Exposure-only words drop their gloss after this many sightings. */
export const EXPOSURES_TO_LEARNING = 3;

export interface ItemRecord {
  introduced: boolean;
  box: number;
  due: number;
  correct: number;
  wrong: number;
  exposures: number;
  lastSeen: number;
  /** The case that taught it (missing in saves made before reviews existed). */
  caseN?: number;
}

export type Level = 'unseen' | 'learning' | 'known';

export interface KnowledgeData {
  items: Record<string, ItemRecord>;
  clockOffset: number; // dev time warp, in ms
}

export class Knowledge {
  data: KnowledgeData;
  private listeners = new Set<() => void>();

  constructor(data?: KnowledgeData) {
    this.data = data ?? { items: {}, clockOffset: 0 };
  }

  now(): number {
    return Date.now() + this.data.clockOffset;
  }

  onChange(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private changed() {
    this.listeners.forEach((fn) => fn());
  }

  private rec(id: string): ItemRecord {
    let r = this.data.items[id];
    if (!r) {
      r = { introduced: false, box: 0, due: 0, correct: 0, wrong: 0, exposures: 0, lastSeen: 0 };
      this.data.items[id] = r;
    }
    return r;
  }

  get(id: string): ItemRecord | undefined {
    return this.data.items[id];
  }

  /** Start scheduling an item (it was taught). Re-introducing does nothing. */
  introduce(id: string) {
    const r = this.rec(id);
    if (r.introduced) return;
    r.introduced = true;
    r.box = 0;
    r.due = this.now();
    r.lastSeen = this.now();
    this.changed();
  }

  /** The player saw this word in a line (not a lesson). */
  expose(id: string) {
    const r = this.rec(id);
    r.exposures++;
    r.lastSeen = this.now();
  }

  isDue(id: string): boolean {
    const r = this.data.items[id];
    return !!r && r.introduced && r.due <= this.now();
  }

  /**
   * Record an answer. A hinted answer counts as a miss for scheduling.
   * Returns the new box.
   */
  answer(id: string, correct: boolean, hinted = false): number {
    const r = this.rec(id);
    if (!r.introduced) this.introduce(id);
    const now = this.now();
    r.lastSeen = now;
    if (correct && !hinted) {
      r.correct++;
      if (r.due <= now) {
        r.box = Math.min(MAX_BOX, r.box + 1);
        r.due = now + INTERVALS_MS[r.box];
      }
    } else {
      r.wrong++;
      r.box = Math.min(r.box, 1);
      r.due = now + INTERVALS_MS[r.box];
    }
    this.changed();
    return r.box;
  }

  level(id: string): Level {
    const r = this.data.items[id];
    if (!r) return 'unseen';
    if (!r.introduced) return r.exposures >= EXPOSURES_TO_LEARNING ? 'learning' : 'unseen';
    return r.box >= KNOWN_BOX ? 'known' : 'learning';
  }

  /** Introduced items that are due, most overdue first. */
  dueItems(filter?: (id: string) => boolean): string[] {
    const now = this.now();
    return Object.entries(this.data.items)
      .filter(([id, r]) => r.introduced && r.due <= now && (!filter || filter(id)))
      .sort((a, b) => a[1].due - b[1].due)
      .map(([id]) => id);
  }

  /**
   * Words for Haru's review: due, not yet known, closest to known first (so a review
   * can finish a word off), then the longest overdue.
   */
  reviewItems(n: number, filter: (id: string) => boolean): string[] {
    const now = this.now();
    return Object.entries(this.data.items)
      .filter(([id, r]) => r.introduced && r.due <= now && r.box < KNOWN_BOX && filter(id))
      .sort((a, b) => b[1].box - a[1].box || a[1].due - b[1].due)
      .slice(0, n)
      .map(([id]) => id);
  }

  introducedItems(): string[] {
    return Object.entries(this.data.items).filter(([, r]) => r.introduced).map(([id]) => id);
  }

  warp(ms: number) {
    this.data.clockOffset += ms;
    this.changed();
  }

  /** Dev helper: put an item straight into a box. */
  setBox(id: string, box: number) {
    const r = this.rec(id);
    r.introduced = true;
    r.box = Math.max(0, Math.min(MAX_BOX, box));
    r.due = this.now() + INTERVALS_MS[r.box];
    this.changed();
  }
}
