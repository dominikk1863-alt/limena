import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher.tsx';

const productName = 'Limena';

export function App() {
  const { t } = useTranslation();

  return (
    <>
      <header className="app-header">
        <span className="app-name">{productName}</span>
        <LanguageSwitcher />
      </header>
      <main className="home">
        <h1>{t('home.title')}</h1>
        <p>{t('home.status')}</p>
      </main>
    </>
  );
}
