import { useLayoutEffect, useMemo, useState } from 'react';
import { Locale } from './hooks/useLocale.js';

function initialLanguage() {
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
    document.title = value.t(
      'DGN Constructions — Οικοδομικά & Ηλεκτρομηχανολογικά Έργα',
      'DGN Constructions — Building & Electromechanical Engineering',
    );
    try {
      localStorage.setItem('dgn-language', language);
    } catch {
      /* Storage is optional. */
    }
  }, [value, language]);

  return <Locale.Provider value={value}>{children}</Locale.Provider>;
}
