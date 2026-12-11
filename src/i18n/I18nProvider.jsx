import { useEffect, useMemo, useState } from 'react';
import { I18nContext } from './I18nContext';
import { LANG_STORAGE_KEY, detectLanguage, translate, translatePlural } from './translate';

export default function I18nProvider({ children }) {
  const [lang, setLang] = useState(detectLanguage);

  // Keep <html lang>, the tab title and the saved choice in sync with the language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translate(lang, 'meta.title');
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      /* storage blocked: the choice just won't survive a reload */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      toggleLang: () => setLang((l) => (l === 'en' ? 'ru' : 'en')),
      t: (key, vars) => translate(lang, key, vars),
      plural: (key, n, vars) => translatePlural(lang, key, n, vars),
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
