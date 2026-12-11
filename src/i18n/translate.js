import en from './en';
import ru from './ru';

export const dictionaries = { en, ru };
export const LANGS = Object.keys(dictionaries);
export const LANG_STORAGE_KEY = 'shopco-lang';

/** Looks the key up in the active language, then English, then returns the key itself. */
export function translate(lang, key, vars = {}) {
  const template = dictionaries[lang]?.[key] ?? dictionaries.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? vars[name] : `{${name}}`));
}

/** Picks key_one / key_few / key_many / key_other with the language's own plural rules. */
export function translatePlural(lang, key, n, vars = {}) {
  const category = new Intl.PluralRules(lang).select(n);
  const full = dictionaries[lang]?.[`${key}_${category}`] ? `${key}_${category}` : `${key}_other`;
  return translate(lang, full, { n, ...vars });
}

export function detectLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage blocked: fall through to the browser language */
  }
  return navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}
