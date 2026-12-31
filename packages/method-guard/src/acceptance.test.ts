import { readBpmn } from '@limena/model';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { rules } from './index.ts';

const root = new URL('../../../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

const expected = (JSON.parse(read('testy/oczekiwane.json')) as { pliki: Record<string, string[]> })
  .pliki;

// The rules themselves arrive in stage 3. Until then these tests guard the
// acceptance criteria: the diagrams, the expected results and the rule list.
describe('acceptance criteria of the method guard', () => {
  it('lists every diagram exactly once', () => {
    const onDisk = ['wzorce', 'antyprzyklady'].flatMap((directory) =>
      readdirSync(new URL(`testy/${directory}`, root)).map((name) => `${directory}/${name}`),
    );
    expect(Object.keys(expected).sort()).toEqual(onDisk.sort());
    expect(onDisk).toHaveLength(25);
  });

  it('expects nothing from a correct diagram and the matching rule from a wrong one', () => {
    for (const [file, ids] of Object.entries(expected)) {
      const number = /^antyprzyklady\/A(\d\d)-/.exec(file)?.[1];
      expect(ids, file).toEqual(number ? [`R${number}`] : []);
    }
  });

  it.each(Object.keys(expected))('%s opens without warnings', async (file) => {
    const { warnings } = await readBpmn(read(`testy/${file}`));
    expect(warnings).toEqual([]);
  });

  it('knows the same rules and levels as docs/METODA.md', () => {
    const levels = { błąd: 'error', ostrzeżenie: 'warning', wskazówka: 'hint' };
    const documented = read('docs/METODA.md')
      .split('\n')
      .map((line) => line.split('|').map((cell) => cell.trim()))
      .filter((cells) => /^R(0\d|1\d|20)$/.test(cells[1] ?? ''))
      .map((cells) => ({ id: cells[1], level: levels[cells[5] as keyof typeof levels] }));

    expect(documented).toHaveLength(20);
    expect(rules).toEqual(documented);
  });
});
