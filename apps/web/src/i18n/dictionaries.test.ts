import { expect, it } from 'vitest';
import { en } from './en.ts';
import { pl } from './pl.ts';

function flatten(value: object, prefix = ''): [string, unknown][] {
  return Object.entries(value).flatMap(([key, inner]: [string, unknown]) =>
    typeof inner === 'object' && inner !== null
      ? flatten(inner, `${prefix}${key}.`)
      : [[`${prefix}${key}`, inner] as [string, unknown]],
  );
}

it('has every text in Polish and in English', () => {
  const polish = flatten(pl);
  const english = flatten(en);

  expect(english.map(([key]) => key).sort()).toEqual(polish.map(([key]) => key).sort());
  for (const [key, text] of [...polish, ...english]) {
    expect(typeof text === 'string' && text.trim(), key).toBeTruthy();
  }
});

it('does not leave a text untranslated', () => {
  const polish = new Map(flatten(pl));
  const same = flatten(en).filter(([key, text]) => polish.get(key) === text);
  expect(same).toEqual([]);
});
