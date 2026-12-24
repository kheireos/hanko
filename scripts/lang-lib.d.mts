export interface Entry {
  key: string;
  en: string;
  ja?: string;
  who?: string;
  note?: string;
}
export const PARTS: string[];
export function inkEntries(source: string, noted?: Record<string, string>): Entry[];
export function codeEntries(source: string, name?: string): { entries: Entry[]; problems: string[] };
export function htmlEntries(html: string): Entry[];
export function collect(root: string): { parts: Record<string, Entry[]>; problems: string[]; files: string[] };
export function checkEntry(key: string, en: string, to: string, rules?: { pinkFree?: boolean; most?: number }): string[];
export function languages(root: string): { code: string; name: string; ready: boolean }[];
export function partPath(root: string, code: string, part: string): string;
export function audit(root: string, code: string, all?: { parts: Record<string, Entry[]> }): { pack: Record<string, string>; missing: string[]; stale: string[]; wrong: string[]; total: number };
export function accent(en: string): string;
export function testPack(parts: Record<string, Entry[]>): Record<string, string>;
