import type { Locale } from "./config";

/** Español para cualquier variante (es, es-AR, es-MX…); inglés para cualquier otro idioma (fallback). */
export function localeFromTag(tag: string): Locale {
  return tag.trim().toLowerCase().split("-")[0] === "es" ? "es" : "en";
}

/**
 * Idioma según el idioma preferido del navegador (el de mayor q en Accept-Language; ante empate, el primero).
 * Null si la cabecera no trae ningún idioma válido.
 */
export function detectLocale(acceptLanguage: string | null | undefined): Locale | null {
  if (!acceptLanguage) return null;

  let best: { tag: string; q: number } | null = null;
  for (const part of acceptLanguage.split(",")) {
    const [rawTag, ...params] = part.trim().split(";");
    const tag = rawTag.trim();
    if (!tag || tag === "*") continue;

    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    if (!Number.isFinite(q) || q <= 0) continue;

    if (!best || q > best.q) best = { tag, q };
  }
  return best ? localeFromTag(best.tag) : null;
}

/** Respaldo en el cliente: `navigator.languages` ya viene ordenado por preferencia. */
export function localeFromLanguages(languages: readonly string[] | undefined): Locale | null {
  const first = languages?.find((tag) => tag.trim() !== "");
  return first ? localeFromTag(first) : null;
}

const BOT_PATTERN =
  /bot|crawler|spider|crawling|facebookexternalhit|facebookcatalog|meta-externalagent|linkedin|slack|whatsapp|twitter|telegram|discord|preview|embedly|skype|lighthouse|headless/i;

/** Rastreadores y previsualizadores de enlaces: nunca se redirigen, cada URL se sirve tal cual. */
export function isBot(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false;
  return BOT_PATTERN.test(userAgent);
}

/**
 * Idioma al que hay que redirigir una página, o null si se sirve tal cual.
 * 1. Bots: nunca.  2. Elección manual (cookie): manda siempre.  3. Si no, el idioma del navegador.
 * No hay loops: el destino es siempre el idioma resuelto, y en el destino la resolución da lo mismo.
 */
export function resolveRedirect(input: {
  pageLocale: Locale;
  cookieLocale: string | undefined;
  acceptLanguage: string | null;
  userAgent: string | null;
}): Locale | null {
  if (isBot(input.userAgent)) return null;
  const target =
    input.cookieLocale === "es" || input.cookieLocale === "en"
      ? input.cookieLocale
      : detectLocale(input.acceptLanguage);
  return target && target !== input.pageLocale ? target : null;
}
