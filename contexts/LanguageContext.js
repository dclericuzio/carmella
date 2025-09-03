'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(undefined);

  useEffect(() => {
    const savedLang = localStorage.getItem('lang');
    if (savedLang && ['id', 'en', 'zh'].includes(savedLang)) {
      setLang(savedLang);
    } else {
      setLang('id');
    }
  }, []);

  useEffect(() => {
    if (lang) {
      localStorage.setItem('lang', lang);
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {lang ? children : null} {/* Wait until lang is loaded */}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
