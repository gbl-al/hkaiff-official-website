import React, { createContext, useContext, useState, useEffect } from 'react';

export type Lang = 'zh-CN' | 'zh-HK' | 'en';

export interface LocalizedText {
  'zh-CN': string;
  'zh-HK': string;
  en: string;
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'zh-CN',
  setLang: () => {},
  t: (text) => text['zh-CN'],
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('hkaiff_lang');
    if (saved === 'zh-CN' || saved === 'zh-HK' || saved === 'en') return saved;
    return 'zh-CN';
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem('hkaiff_lang', next);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (text: LocalizedText) => text[lang] || text['zh-CN'];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);

export const L = (zhCN: string, zhHK: string, en: string): LocalizedText => ({
  'zh-CN': zhCN,
  'zh-HK': zhHK,
  en,
});
