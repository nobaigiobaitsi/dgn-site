import { createContext, useContext } from 'react';

// Keep the context stable while React Fast Refresh replaces UI components.
export const Locale = createContext(null);

export function useLocale() {
  return useContext(Locale);
}
