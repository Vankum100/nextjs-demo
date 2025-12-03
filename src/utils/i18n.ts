import type {
  BrandingTranslations,
  CommonTranslations,
  FormsTranslations,
  LanguageCode,
  PagesTranslations,
  RecipesTranslations,
  SectionsTranslations
} from "@/types/i18n";

export const loadResources = async <T>(
  lang: LanguageCode,
  namespace: string
): Promise<T> => {
  const response = await fetch(`/locales/${lang}/${namespace}.json`);

  if (!response.ok) {
    throw new Error(`Failed to load ${namespace} for language ${lang}`);
  }

  return (await response.json()) as T;
};

export const loadCommon = (lang: LanguageCode) =>
  loadResources<CommonTranslations>(lang, "common");

export const loadBranding = (lang: LanguageCode) =>
  loadResources<BrandingTranslations>(lang, "branding");

export const loadSections = (lang: LanguageCode) =>
  loadResources<SectionsTranslations>(lang, "sections");

export const loadRecipes = (lang: LanguageCode) =>
  loadResources<RecipesTranslations>(lang, "recipes");

export const loadForms = (lang: LanguageCode) =>
  loadResources<FormsTranslations>(lang, "forms");

export const loadPages = (lang: LanguageCode) =>
  loadResources<PagesTranslations>(lang, "pages");
