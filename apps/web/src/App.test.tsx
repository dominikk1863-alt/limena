import { cleanup, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import { en } from './i18n/en.ts';
import { initI18n } from './i18n/index.ts';
import { pl } from './i18n/pl.ts';

beforeEach(async () => {
  localStorage.clear();
  await initI18n();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('starts in Polish', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Celowo zepsuty test');
  expect(document.documentElement.lang).toBe('pl');
  expect(document.title).toBe(pl.app.title);
});

it('switches to English and remembers the choice', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'English' }));

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(en.home.title);
  expect(document.documentElement.lang).toBe('en');
  expect(document.title).toBe(en.app.title);

  await initI18n();
  expect(document.documentElement.lang).toBe('en');
});

it('ignores a saved language it does not know', async () => {
  localStorage.setItem('limena.language', 'xx');
  await initI18n();
  expect(document.documentElement.lang).toBe('pl');
});

it('still switches the language when the browser blocks storage', async () => {
  const blocked = () => {
    throw new DOMException('blocked', 'SecurityError');
  };
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);

  await initI18n();
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'English' }));

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(en.home.title);
});
