import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { en } from '../apps/web/src/i18n/en.ts';
import { pl } from '../apps/web/src/i18n/pl.ts';

/** Texts that stay the same in every language: the product name and language names. */
const untranslated = ['Limena', 'Polski', 'English'];

function textsOf(dictionary: object): string[] {
  return Object.values(dictionary).flatMap((value: unknown) =>
    typeof value === 'object' && value !== null ? textsOf(value) : [String(value)],
  );
}

/** Everything a person can see or hear: the title, text nodes and spoken labels. */
function textsOn(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const texts = [document.title];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement?.closest('script, style')) {
        texts.push(walker.currentNode.textContent ?? '');
      }
    }
    for (const element of document.body.querySelectorAll('*')) {
      for (const name of ['aria-label', 'title', 'alt', 'placeholder']) {
        texts.push(element.getAttribute(name) ?? '');
      }
    }
    return texts.map((text) => text.trim()).filter(Boolean);
  });
}

test('switches every text to English and remembers it after reopening', async ({
  page,
  context,
}) => {
  await page.goto('');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pl.home.title);
  expect([...textsOf(pl), ...untranslated]).toEqual(expect.arrayContaining(await textsOn(page)));

  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.home.title);
  expect([...textsOf(en), ...untranslated]).toEqual(expect.arrayContaining(await textsOn(page)));

  await page.close();
  const reopened = await context.newPage();
  await reopened.goto('');
  await expect(reopened.getByRole('heading', { level: 1 })).toHaveText(en.home.title);
  await expect(reopened.locator('html')).toHaveAttribute('lang', 'en');
});

test('switches the language with the keyboard alone', async ({ page }) => {
  await page.goto('');
  const english = page.getByRole('button', { name: 'English' });
  await english.focus();
  await page.keyboard.press('Enter');
  await expect(english).toHaveAttribute('aria-pressed', 'true');
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`meets WCAG 2.1 AA in the ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(violations).toEqual([]);
  });
}

test('sends nothing outside its own address and keeps the console empty', async ({
  page,
  baseURL,
}) => {
  const foreign: string[] = [];
  const messages: string[] = [];
  const own = new URL(baseURL ?? '').host;
  const record = (address: string) => {
    const { protocol, host } = new URL(address);
    if (protocol !== 'data:' && host !== own) foreign.push(address);
  };
  page.on('request', (request) => record(request.url()));
  page.on('websocket', (socket) => record(socket.url()));
  page.on('console', (message) => messages.push(message.text()));
  page.on('pageerror', (error) => messages.push(error.message));

  await page.goto('');
  await page.getByRole('button', { name: 'English' }).click();
  await page.waitForLoadState('networkidle');

  expect(foreign).toEqual([]);
  expect(messages).toEqual([]);
});

test('fits a 375 pixel wide phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
