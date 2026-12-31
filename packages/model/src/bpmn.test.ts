import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readBpmn, writeBpmn } from './index.ts';

const root = new URL('../../../testy/', import.meta.url);
const files = ['wzorce', 'antyprzyklady'].flatMap((directory) =>
  readdirSync(new URL(directory, root)).map((name) => `${directory}/${name}`),
);

/**
 * Lists every element with its attributes and text, in any order. Works without
 * bpmn-moddle, so the library cannot hide its own losses.
 */
function contents(xml: string): string[] {
  return [...xml.matchAll(/<([A-Za-z][\w.:-]*)([^>]*?)\/?>([^<]*)/g)]
    .map(([, name = '', attributes = '', text = '']) => {
      const sorted = [...attributes.matchAll(/[\w.:-]+="[^"]*"/g)].map(([pair]) => pair).sort();
      return [name, ...sorted, text.trim()].join(' ');
    })
    .sort();
}

describe('reading and writing .bpmn', () => {
  it.each(files)('%s keeps every element, attribute and text', async (file) => {
    const original = readFileSync(new URL(file, root), 'utf8');

    const { definitions, warnings } = await readBpmn(original);
    const saved = await writeBpmn(definitions);

    expect(warnings).toEqual([]);
    expect(contents(saved)).toEqual(contents(original));
  });

  it('rejects a file that is not BPMN', async () => {
    await expect(readBpmn('<html></html>')).rejects.toThrow();
  });
});
