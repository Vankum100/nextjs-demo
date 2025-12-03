"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type {
  BrandingTranslations,
  CommonTranslations,
  LanguageCode,
  FormsTranslations,
  PagesTranslations,
  RecipesTranslations,
  SectionsTranslations
} from "@/types/i18n";
import { useI18nStore } from "@/store/i18n.store";
import {
  loadBranding,
  loadCommon,
  loadForms,
  loadPages,
  loadRecipes,
  loadSections
} from "@/utils/i18n";

interface I18nContextValue {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  common?: CommonTranslations;
  branding?: BrandingTranslations;
  sections?: SectionsTranslations;
  recipes?: RecipesTranslations;
  forms?: FormsTranslations;
  pages?: PagesTranslations;
  isLoading: boolean;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export const I18nProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const { language, setLanguage } = useI18nStore();
  const [state, setState] = useState<
    Omit<I18nContextValue, "language" | "setLanguage">
  >({
    common: undefined,
    branding: undefined,
    sections: undefined,
    recipes: undefined,
    forms: undefined,
    pages: undefined,
    isLoading: true
  });

  useEffect(() => {
    let cancelled = false;

    const loadAll = async () => {
      setState((prev) => ({ ...prev, isLoading: true }));
      try {
        const [common, branding, sections, recipes, forms, pages] =
          await Promise.all([
          loadCommon(language),
          loadBranding(language),
          loadSections(language),
          loadRecipes(language),
          loadForms(language),
          loadPages(language)
        ]);

        if (!cancelled) {
          setState({
            common,
            branding,
            sections,
            recipes,
            forms,
            pages,
            isLoading: false
          });
        }
      } catch (error) {
        console.error("Failed to load translations", error);
        if (!cancelled) {
          setState((prev) => ({ ...prev, isLoading: false }));
        }
      }
    };

    void loadAll();

    return () => {
      cancelled = true;
    };
  }, [language]);

  const value: I18nContextValue = {
    language,
    setLanguage,
    ...state
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextValue => {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }

  return context;
};


