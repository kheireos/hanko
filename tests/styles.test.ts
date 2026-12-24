import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// Two animations with one name: the browser quietly uses the last for both.
test('every animation has a name of its own', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  expect(names.length).toBeGreaterThan(10);
  expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
});