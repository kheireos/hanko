// Reads public/assets/manifest.json and turns asset ids into URLs.

export interface AssetEntry {
  id: string;
  kind: string;
  file: string | null;
  width?: number;
  height?: number;
  frame?: { w: number; h: number; cols: number; rows: number; layout?: string };
  tiles?: string[];
  /** "planned": the prompt is written, the file isn't made yet. `standIn` is shown until it is. */
  status: string;
  standIn?: string;
  text?: string;
  label?: string;
  prompt: string;
  /** Music only: the loop region in seconds. The audio before loopStart plays once, as a lead-in. */
  loopStart?: number;
  loopEnd?: number;
  /** Music without an intro: where to start in the file, past its lead-in. */
  start?: number;
}

export interface Manifest {
  styles: Record<string, string>;
  assets: AssetEntry[];
}

const BASE = import.meta.env.BASE_URL + 'assets/';
let byId = new Map<string, AssetEntry>();
export let manifest: Manifest = { styles: {}, assets: [] };

export async function loadManifest(): Promise<Manifest> {
  const res = await fetch(BASE + 'manifest.json');
  manifest = await res.json();
  byId = new Map(manifest.assets.map((a) => [a.id, a]));
  return manifest;
}

export function asset(id: string): AssetEntry | undefined {
  return byId.get(id);
}

export function assetsOfKind(kind: string): AssetEntry[] {
  return manifest.assets.filter((a) => a.kind === kind);
}

export function assetUrl(id: string): string | null {
  const a = byId.get(id);
  if (a?.status === 'planned') return a.standIn ? assetUrl(a.standIn) : null;
  return a?.file ? BASE + a.file : null;
}

/** A recorded line of the story (src/voice-lines.json says which line has which file). */
export const voiceLineUrl = (file: string) => `${BASE}voice/lines/${file}.mp3`;

export function promptUrl(id: string): string | null {
  const a = byId.get(id);
  if (!a) return null;
  if (!a.file) return BASE + 'voice/' + id.replace(/^voice\./, '') + '.prompt.md';
  return BASE + a.file.replace(/\.[a-z0-9]+$/i, '.prompt.md');
}
