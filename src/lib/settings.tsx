import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type Theme = 'dark' | 'light';
type Lang = 'en' | 'tr';

interface Settings {
  theme: Theme;
  lang: Lang;
  toggleTheme: () => void;
  toggleLang: () => void;
  t: (en: string, tr: string) => string;
}

const Ctx = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('aa_theme') as Theme) || 'dark');
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('aa_lang') as Lang) || 'en');

  useEffect(() => { localStorage.setItem('aa_theme', theme); document.documentElement.classList.toggle('light', theme === 'light'); }, [theme]);
  useEffect(() => { localStorage.setItem('aa_lang', lang); }, [lang]);

  const value: Settings = {
    theme, lang,
    toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark'),
    toggleLang: () => setLang(l => l === 'en' ? 'tr' : 'en'),
    t: (en, tr) => (lang === 'tr' ? tr : en),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSettings = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('no settings');
  return v;
};