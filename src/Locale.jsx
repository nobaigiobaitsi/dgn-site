import { useLayoutEffect, useMemo, useState } from 'react';
import { Locale } from './hooks/useLocale.js';
import { seo } from './data/seo.js';

function initialLanguage() {
  // The /en/ page is always English; elsewhere the visitor's last choice applies.
  if (document.documentElement.lang === 'en') return 'en';
  try {
    return localStorage.getItem('dgn-language') === 'en' ? 'en' : 'el';
  } catch {
    return 'el';
  }
}

export function LocaleProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (el, en) => (language === 'el' ? el : en),
      local: (text) => text[language],
    }),
    [language],
  );

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.title = seo[language].title;
    try {
      localStorage.setItem('dgn-language', language);
    } catch {
      /* Storage is optional. */
    }
  }, [value, language]);

  return <Locale.Provider value={value}>{children}</Locale.Provider>;
}
