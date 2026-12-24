// Finding a player's place again after the story has been edited. Ink remembers a place by counting
// pieces ("the 97th piece of c2_epilogue"), so a line added above it moves the player: into the next
// line, or into the middle of one, where the tags are read out as words. Our lines have ids that
// never change, so a save from an older story is put back at the line that was on screen.
import type { Story } from 'inkjs';

/** Scenes that return to wherever they were called from. Nobody can be put down inside one: it wouldn't know the way back. */
export function calledScenes(story: Story): string[] {
  const all = new Set<string>();
  const look = (box: any) => {
    for (const p of [...box.content, ...(box.namedOnlyContent?.values() ?? [])]) {
      if (p.pushesToStack && p.stackPushType === 0) all.add(p.targetPathString.startsWith('.') ? String(p.targetPath) : p.targetPathString);
      if (p.content) look(p);
    }
  };
  look((story as any).mainContentContainer);
  return [...all];
}

/** Ink's path to the first piece of a line, or null when the line is gone. */
export function lineStart(story: Story, id: string): string | null {
  const want = `id:${id}`;
  const search = (box: any): string | null => {
    let start = 0;
    const pieces: any[] = box.content;
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (typeof p.value === 'string' && p.value.trim() === want) return box.path.toString() ? `${box.path}.${start}` : String(start);
      if (p.value === '\n') start = i + 1;
      else if (typeof p.value === 'string' || p.commandType !== undefined) continue; // words, and the marks around a tag
      else start = i + 1;
      const found = p.content && inside(p);
      if (found) return found;
    }
    return null;
  };
  const inside = (box: any): string | null => {
    const found = search(box);
    if (found) return found;
    for (const [, named] of box.namedOnlyContent ?? []) {
      const there = named.content && inside(named);
      if (there) return there;
    }
    return null;
  };
  return inside((story as any).mainContentContainer);
}
