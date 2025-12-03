export type LanguageCode = "en" | "ru" | "fr";

export interface I18nNamespaces {
  common: CommonTranslations;
  branding: BrandingTranslations;
  sections: SectionsTranslations;
  recipes: RecipesTranslations;
  forms: FormsTranslations;
  pages: PagesTranslations;
}

export interface CommonTranslations {
  hello: string;
  login: string;
  register: string;
  logout: string;
}

export interface BrandingTranslations {
  tatarCuisine: string;
  description: string;
}

export interface SectionsTranslations {
  recipes: string;
  ingredients: string;
  aboutUs: string;
}

export interface RecipesTranslations {
  addRecipe: string;
  recipes: string;
}

export interface FormsTranslations {
  [key: string]: string;
}

export interface PagesTranslations {
  aboutHtml: string;
}

export interface I18nResource<T = unknown> {
  [lng: string]: T;
}


