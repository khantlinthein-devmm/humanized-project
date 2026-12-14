"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale } from "@/data/teachings";
import { TRANSLATIONS } from "@/data/translations";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (typeof TRANSLATIONS)["my"];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("my");

  useEffect(() => {
    const saved = window.localStorage.getItem("humanized-locale");
    if (saved === "my" || saved === "en") {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("humanized-locale", next);
  };

  const toggleLocale = () => {
    setLocale(locale === "my" ? "en" : "my");
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
