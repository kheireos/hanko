export const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document): T => {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`Missing element ${sel}`);
  return el;
};

export function h(html: string): HTMLElement {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
}

const overlay = () => $('#overlay');

/** Show a modal panel in the shared overlay; returns a close function. */
export function openOverlay(content: HTMLElement, cls = ''): () => void {
  const o = overlay();
  o.className = cls;
  o.onclick = null; // a sheet that closes on a backdrop tap sets its own
  o.replaceChildren(content);
  o.hidden = false;
  document.body.classList.add('modal-open');
  return () => {
    if (o.contains(content)) {
      o.hidden = true;
      o.replaceChildren();
      document.body.classList.remove('modal-open');
    }
  };
}

/** Escape leaves a panel the way its own Back or Done button does; one that wants an answer stays. */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || document.body.classList.contains('noting')) return;
  overlay().querySelector<HTMLButtonElement>('.close, .back')?.click();
});

/** Something lies over the game, and it waits: a panel, or a tester's note (src/note.ts). */
export function overlayOpen(): boolean {
  return !overlay().hidden || document.body.classList.contains('noting');
}

let toastTimer = 0;
export function toast(msg: string, ms = 2200) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('show'), ms);
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
