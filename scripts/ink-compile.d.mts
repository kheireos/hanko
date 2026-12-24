export function readStory(entryPath: string): { source: string; files: { path: string; source: string }[] };

export function compileInk(source: string): {
  json: Record<string, unknown> | null;
  errors: string[];
  warnings: string[];
};

export function lintStory(
  source: string,
  options: { vocab: string[]; commands: string[] },
): { problems: string[]; ids: string[] };

export function lintStoryFiles(
  files: { path: string; source: string }[],
  options: { vocab: string[]; commands: string[] },
): { problems: string[]; ids: string[] };
export const COMMANDS: string[];
