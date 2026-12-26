"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "ar" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  isSwitching: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  setLang: () => {},
  toggleLang: () => {},
  isSwitching: false,
});

const STORAGE_KEY = "portfolio-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en") {
      queueMicrotask(() => setLangState("en"));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = (next: Lang) => {
    if (next === lang) return;
    setIsSwitching(true);
    window.setTimeout(() => {
      setLangState(next);
      window.setTimeout(() => {
        setIsSwitching(false);
      }, 40);
    }, 180);
  };

  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isSwitching }}>
      <div
        className={`transition-all duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isSwitching
            ? "opacity-75 blur-[2px]"
            : "opacity-100 blur-0"
        }`}
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
