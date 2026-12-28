"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "ar" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "portfolio-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "ar") {
      queueMicrotask(() => setLangState(urlLang));
      return;
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") {
      queueMicrotask(() => setLangState(saved));
      return;
    }

    // Auto-detect language from Google search referrer or browser locale
    const ref = document.referrer.toLowerCase();
    if (ref.includes("hl=en") || ref.includes("lr=lang_en")) {
      queueMicrotask(() => setLangState("en"));
    } else if (ref.includes("hl=ar") || ref.includes("lr=lang_ar")) {
      queueMicrotask(() => setLangState("ar"));
    } else if (navigator.language?.toLowerCase().startsWith("en")) {
      queueMicrotask(() => setLangState("en"));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "ar" ? "en" : "ar"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
