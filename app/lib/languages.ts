export const languages = {
  en: { name: "English", label: "Site language", direction: "ltr" },
  es: { name: "Español", label: "Idioma del sitio", direction: "ltr" },
  fr: { name: "Français", label: "Langue du site", direction: "ltr" },
  de: { name: "Deutsch", label: "Sprache der Website", direction: "ltr" },
  it: { name: "Italiano", label: "Lingua del sito", direction: "ltr" },
  tr: { name: "Türkçe", label: "Site dili", direction: "ltr" },
  ar: { name: "العربية", label: "لغة الموقع", direction: "rtl" },
} as const;

export type Language = keyof typeof languages;

export function isLanguage(value: string | null): value is Language {
  return value !== null && Object.hasOwn(languages, value);
}

export function resolveLanguage(
  savedLanguage: string | null,
  browserLanguages: readonly string[],
): Language {
  if (isLanguage(savedLanguage)) return savedLanguage;

  for (const locale of browserLanguages) {
    const language = locale.toLowerCase().split("-")[0];
    if (isLanguage(language)) return language;
  }

  return "en";
}
