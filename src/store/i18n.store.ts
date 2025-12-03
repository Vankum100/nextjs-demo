import { create } from "zustand";
import type { LanguageCode } from "@/types/i18n";

interface I18nState {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
}

const getInitialLanguage = (): LanguageCode => {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem("lang") as LanguageCode | null;
  if (stored === "en" || stored === "ru" || stored === "fr") {
    return stored;
  }

  const browserLang = window.navigator.language.toLowerCase();
  if (browserLang.startsWith("ru")) return "ru";
  if (browserLang.startsWith("fr")) return "fr";

  return "en";
};

export const useI18nStore = create<I18nState>((set) => ({
  language: getInitialLanguage(),
  setLanguage: (language) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", language);
      document.cookie = `lang=${language}; path=/; max-age=${60 * 60 * 24 * 365}`;
    }
    set({ language });
  }
}));


