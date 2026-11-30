export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** Cookie con la elección manual de idioma (selector ES/EN). Manda sobre la detección automática. */
export const LOCALE_COOKIE = "nexuralabs-locale";

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Marca que pone el proxy cuando el navegador no mandó Accept-Language: el cliente decide con navigator.languages. */
export const NO_ACCEPT_LANGUAGE_COOKIE = "nexuralabs-no-al";
