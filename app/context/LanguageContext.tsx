"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { languages, resolveLanguage, type Language } from "@/app/lib/languages";

const PREFERENCE_KEY = "preferred-language";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(PREFERENCE_KEY);
    } catch {
      // The browser language still works when storage is disabled.
    }

    // Read the browser preference after the static English page hydrates.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLanguageState(resolveLanguage(stored, navigator.languages));
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = languages[language].direction;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(PREFERENCE_KEY, lang);
    } catch {
      // The selection still applies until the page is reloaded.
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
