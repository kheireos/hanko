// The recorded Japanese lines: which file speaks which line. Made by scripts/audio/lines.py,
// which also keeps the voice, the settings and the words of each one (docs/voice-lines.md).
import FILES from './voice-lines.json';

const files = FILES as Record<string, string>;

/** The recording of a line, or null: English, Ollie's own Japanese and anything only written are silent. */
export const voiceFile = (id: string | undefined): string | null => (id && files[id]) || null;

/** "c1.x3.s2" belongs to the scene "c1.x3": its recordings are fetched together. */
export const sceneOf = (id: string) => id.slice(0, id.lastIndexOf('.'));
export const sceneVoices = (scene: string): string[] => [...new Set(Object.keys(files).filter((id) => sceneOf(id) === scene).map((id) => files[id]))];
