// Drives the Ink story: lines go to the dialogue box, "@" lines are commands
// for the game, choices are asked through the handler. The story state is
// snapshotted before every step, so a save resumes on the exact line.
import { Story } from 'inkjs';
import { parseLine, type Line } from './line';
import { calledScenes, lineStart } from './place';

export interface Choice {
  text: string;
  index: number;
  /** Where in the script it stands: the same words can answer another question somewhere else. */
  at?: string;
}

export interface RunnerHandlers {
  /** `ask`: a choice follows at once, so the line stays up and doesn't wait for a tap. */
  line(line: Line, ask: boolean): Promise<void>;
  command(text: string): Promise<void>;
  choose(choices: Choice[]): Promise<number>;
  snapshot(stateJson: string): void;
  afterStep(): void;
}

export class StoryRunner {
  story: Story;
  running = false;

  constructor(json: unknown) {
    this.story = new Story(json as any);
    // A save made before a story update can point at content that has since moved.
    // Ink recovers by approximating the position and raises a warning; without a
    // handler that warning is thrown on every Continue() and the story freezes.
    // Log warnings, and still throw real errors.
    this.story.onError = (message, type) => {
      if ((type as number) !== 2) console.warn(message); // 0 author note, 1 warning, 2 error
      else throw new Error(message);
    };
  }

  get(name: string): any {
    return this.story.variablesState.$(name);
  }

  set(name: string, value: any) {
    this.story.variablesState.$(name, value);
  }

  knots(): string[] {
    const named = (this.story.mainContentContainer as any).namedContent as Map<string, unknown>;
    return [...named.keys()].filter((k) => !k.startsWith('global'));
  }

  stateJson(): string {
    return this.story.state.ToJson();
  }

  loadState(json: string) {
    this.story.state.LoadJson(json);
  }

  /**
   * After loading a save made with an older story: go back to the line that was on screen, or the
   * last one before it that still exists, keeping what the story remembers. The ids are newest first.
   */
  goToLine(ids: string[]): string | null {
    const called = calledScenes(this.story);
    for (const id of ids) {
      const path = lineStart(this.story, id);
      if (!path || called.some((c) => path.startsWith(c + '.'))) continue;
      this.story.ChoosePathString(path);
      return id;
    }
    return null;
  }

  hasKnot(name: string): boolean {
    return this.knots().includes(name);
  }

  /** Start a knot from the beginning and run it to its end. */
  async run(knot: string, h: RunnerHandlers) {
    this.story.ChoosePathString(knot);
    await this.resume(h);
  }

  /** Continue from the current state (used after loading a save mid-scene). */
  async resume(h: RunnerHandlers) {
    if (this.running) throw new Error('Story already running');
    this.running = true;
    // A line read one step early (see below), handled before reading on.
    let held: { text: string; tags: string[] } | null = null;
    try {
      for (;;) {
        if (held || this.story.canContinue) {
          let text: string;
          let tags: string[];
          if (held) {
            ({ text, tags } = held);
            held = null;
          } else {
            h.snapshot(this.stateJson());
            text = (this.story.Continue() ?? '').trim();
            tags = this.story.currentTags ?? [];
          }
          if (!text) continue;
          if (text.startsWith('@')) {
            await h.command(text);
          } else {
            // The judge's rebuke comes before @penalty in the script, but the lost seal
            // should land the moment the wrong answer does. Read one step ahead: if a
            // penalty follows this line, play it first. (A save made while the line is up
            // resumes one line earlier, which is harmless.)
            let ask = !this.story.canContinue && this.story.currentChoices.length > 0;
            if (this.story.canContinue) {
              const next = (this.story.Continue() ?? '').trim();
              const nextTags = this.story.currentTags ?? [];
              if (next === '@penalty') await h.command(next);
              else if (!next && !this.story.canContinue) ask = this.story.currentChoices.length > 0;
              else held = { text: next, tags: nextTags };
            }
            await h.line(parseLine(text, tags), ask);
          }
          h.afterStep();
        } else if (this.story.currentChoices.length) {
          h.snapshot(this.stateJson());
          const choices = this.story.currentChoices.map((c) => ({ text: c.text, index: c.index, at: c.sourcePath }));
          const picked = await h.choose(choices);
          this.story.ChooseChoiceIndex(picked);
          h.afterStep();
        } else {
          break;
        }
      }
    } finally {
      this.running = false;
    }
  }

  /** True when the story is waiting for an answer. */
  get atChoice(): boolean {
    return !this.story.canContinue && this.story.currentChoices.length > 0;
  }

  /** True when the story has stopped inside a flow (mid-scene). */
  get midScene(): boolean {
    return this.story.canContinue || this.story.currentChoices.length > 0;
  }
}
