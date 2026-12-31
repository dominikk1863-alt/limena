import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readBpmn, writeBpmn } from './index.ts';

const root = new URL('../../../testy/', import.meta.url);
const files = ['wzorce', 'antyprzyklady'].flatMap((directory) =>
  readdirSync(new URL(directory, root)).map((name) => `${directory}/${name}`),
);

/** Counts XML elements without bpmn-moddle, so the library cannot hide its own losses. */
function countElements(xml: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const [, name] of xml.matchAll(/<([A-Za-z][\w.:-]*)/g)) {
    if (name) counts[name] = (counts[name] ?? 0) + 1;
  }
  return counts;
}

describe('reading and writing .bpmn', () => {
  it.each(files)('%s keeps every element', async (file) => {
    const original = readFileSync(new URL(file, root), 'utf8');

    const { definitions, warnings } = await readBpmn(original);
    const saved = await writeBpmn(definitions);

    expect(warnings).toEqual([]);
    expect(countElements(saved)).toEqual(countElements(original));
  });

  it('rejects a file that is not BPMN', async () => {
    await expect(readBpmn('<html></html>')).rejects.toThrow();
  });
});
