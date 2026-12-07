import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ar } from './content/ar';
import { en } from './content/en';
import type { Content, Lang } from './content/types';

const dictionaries: Record<Lang, Content> = { en, ar };
const STORAGE_KEY = 'ra-lang';

type LangState = { lang: Lang; t: Content; dir: 'ltr' | 'rtl'; setLang: (lang: Lang) => void };

const LangContext = createContext<LangState | null>(null);

// The inline script in index.html has already applied a saved or ?lang= choice to <html>; start from that.
const initialLang = (): Lang => (document.documentElement.lang === 'ar' ? 'ar' : 'en');

const persist = (lang: Lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for this visit only.
  }
};

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = dictionaries[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, dir, t]);

  const setLang = useCallback((next: Lang) => {
    persist(next);
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
    }
    setLangState(next);
  }, []);

  const value = useMemo(() => ({ lang, t, dir: dir as 'ltr' | 'rtl', setLang }), [lang, t, dir, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => {
  const value = useContext(LangContext);
  if (!value) throw new Error('useLang must be used inside LangProvider');
  return value;
};
