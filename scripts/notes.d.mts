import type { Plugin } from 'vite';

export function fileNote(dir: string, note: unknown, version?: string): number;
export function notes(root: string): Plugin;
