import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './en.ts';
import { pl } from './pl.ts';

/** Languages the interface speaks, each named in itself. The first one is the default. */
export const languages = [
  { code: 'pl', name: 'Polski' },
  { code: 'en', name: 'English' },
] as const;

export type Language = (typeof languages)[number]['code'];

const storageKey = 'limena.language';

// Browsers can block storage. The choice then lasts until the page is closed.
function savedLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey);
    return languages.find(({ code }) => code === saved)?.code ?? languages[0].code;
  } catch {
    return languages[0].code;
  }
}

function describePage() {
  document.documentElement.lang = i18next.language;
  document.title = i18next.t('app.title');
}

export async function initI18n(): Promise<void> {
  await i18next.use(initReactI18next).init({
    lng: savedLanguage(),
    fallbackLng: languages[0].code,
    resources: { pl: { translation: pl }, en: { translation: en } },
    interpolation: { escapeValue: false },
  });
  describePage();
}

export async function changeLanguage(language: Language): Promise<void> {
  await i18next.changeLanguage(language);
  describePage();
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // See savedLanguage.
  }
}
