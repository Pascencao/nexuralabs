import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, NO_ACCEPT_LANGUAGE_COOKIE } from "@/lib/i18n/config";
import { isBot, resolveRedirect } from "@/lib/i18n/negotiate";
import { ROUTES, pageKeyFromPath } from "@/lib/i18n/routes";

/**
 * El idioma lo decide el navegador, en el servidor (sin parpadeo):
 * - Elección manual (cookie del selector ES/EN) → manda siempre.
 * - Si no, Accept-Language: cualquier variante de español → español; cualquier otro idioma → inglés.
 * - Bots y previsualizadores de enlaces nunca se redirigen: cada URL de idioma es indexable tal cual.
 * La detección automática no guarda cookie, así que cambiar el idioma del navegador cambia el resultado.
 */
export function proxy(request: NextRequest) {
  const match = pageKeyFromPath(request.nextUrl.pathname);
  if (!match) return NextResponse.next();

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const acceptLanguage = request.headers.get("accept-language");
  const userAgent = request.headers.get("user-agent");

  const target = resolveRedirect({ pageLocale: match.locale, cookieLocale, acceptLanguage, userAgent });

  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = ROUTES[match.key][target];
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }

  const response = NextResponse.next();
  // Sin Accept-Language (raro en navegadores reales): el cliente decide con navigator.languages.
  if (!acceptLanguage && !cookieLocale && !isBot(userAgent)) {
    response.cookies.set(NO_ACCEPT_LANGUAGE_COOKIE, "1", { path: "/", sameSite: "lax" });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api|.*\\..*).*)"],
};
