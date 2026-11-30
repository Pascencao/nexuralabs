import { test } from "node:test";
import assert from "node:assert/strict";
import { detectLocale, isBot, localeFromLanguages, resolveRedirect } from "./negotiate.ts";

const CHROME_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36";
const IPHONE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const FACEBOOK_UA = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)";
const GOOGLEBOT_UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

test("detectLocale: cualquier variante de español es español", () => {
  for (const header of ["es", "es-AR", "es-MX,es;q=0.9", "ES-es", "es-419,en;q=0.9"]) {
    assert.equal(detectLocale(header), "es", header);
  }
});

test("detectLocale: cualquier otro idioma es inglés", () => {
  for (const header of ["en-US,en;q=0.9", "pt-BR,pt;q=0.9,es;q=0.8", "fr-FR,de;q=0.8", "de", "zh-CN"]) {
    assert.equal(detectLocale(header), "en", header);
  }
});

test("detectLocale: manda el de mayor q; ante empate, el primero", () => {
  assert.equal(detectLocale("en;q=0.5,es;q=0.7"), "es");
  assert.equal(detectLocale("fr;q=0.4,es-AR;q=0.9"), "es");
  assert.equal(detectLocale("en,es"), "en");
  assert.equal(detectLocale("es,en"), "es");
});

test("detectLocale: ignora q=0, comodines y cabeceras vacías", () => {
  assert.equal(detectLocale("es;q=0,en;q=0.5"), "en");
  assert.equal(detectLocale("*"), null);
  assert.equal(detectLocale(""), null);
  assert.equal(detectLocale(null), null);
  assert.equal(detectLocale(undefined), null);
});

test("localeFromLanguages usa el primer idioma de navigator.languages", () => {
  assert.equal(localeFromLanguages(["es-AR", "en"]), "es");
  assert.equal(localeFromLanguages(["pt-BR", "es"]), "en");
  assert.equal(localeFromLanguages([]), null);
  assert.equal(localeFromLanguages(undefined), null);
});

const base = { cookieLocale: undefined, userAgent: CHROME_UA } as const;

test("resolveRedirect: navegador que no es español en una página en español → inglés", () => {
  assert.equal(resolveRedirect({ ...base, pageLocale: "es", acceptLanguage: "en-US" }), "en");
  assert.equal(resolveRedirect({ ...base, pageLocale: "es", acceptLanguage: "de-DE" }), "en");
});

test("resolveRedirect: navegador en español en una página en inglés → español", () => {
  assert.equal(resolveRedirect({ ...base, pageLocale: "en", acceptLanguage: "es-MX,es;q=0.9" }), "es");
});

test("resolveRedirect: si el idioma ya coincide, no redirige (sin loops)", () => {
  assert.equal(resolveRedirect({ ...base, pageLocale: "es", acceptLanguage: "es-AR" }), null);
  assert.equal(resolveRedirect({ ...base, pageLocale: "en", acceptLanguage: "fr-FR" }), null);
});

test("resolveRedirect: la elección manual (cookie) manda sobre la detección", () => {
  assert.equal(resolveRedirect({ ...base, cookieLocale: "es", pageLocale: "es", acceptLanguage: "en-US" }), null);
  assert.equal(resolveRedirect({ ...base, cookieLocale: "en", pageLocale: "es", acceptLanguage: "es-AR" }), "en");
  assert.equal(resolveRedirect({ ...base, cookieLocale: "es", pageLocale: "en", acceptLanguage: "en-US" }), "es");
  assert.equal(resolveRedirect({ ...base, cookieLocale: "en", pageLocale: "en", acceptLanguage: "es-AR" }), null);
});

test("resolveRedirect: una cookie inválida se ignora", () => {
  assert.equal(resolveRedirect({ ...base, cookieLocale: "pt", pageLocale: "en", acceptLanguage: "es-AR" }), "es");
});

test("resolveRedirect: sin Accept-Language no redirige", () => {
  assert.equal(resolveRedirect({ ...base, pageLocale: "es", acceptLanguage: null }), null);
});

test("resolveRedirect: bots y rastreadores nunca redirigen, ni con cookie", () => {
  for (const userAgent of [FACEBOOK_UA, GOOGLEBOT_UA]) {
    assert.equal(resolveRedirect({ cookieLocale: undefined, userAgent, pageLocale: "es", acceptLanguage: "en-US" }), null);
    assert.equal(resolveRedirect({ cookieLocale: "en", userAgent, pageLocale: "es", acceptLanguage: "en-US" }), null);
  }
});

test("isBot detecta previsualizadores de enlaces y rastreadores", () => {
  for (const ua of [
    FACEBOOK_UA,
    GOOGLEBOT_UA,
    "WhatsApp/2.23.20.0",
    "LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)",
    "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
    "Twitterbot/1.0",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/129.0.0.0 Safari/537.36",
  ]) {
    assert.equal(isBot(ua), true, ua);
  }
});

test("isBot no marca navegadores reales ni valores vacíos", () => {
  assert.equal(isBot(CHROME_UA), false);
  assert.equal(isBot(IPHONE_UA), false);
  assert.equal(isBot(null), false);
  assert.equal(isBot(undefined), false);
  assert.equal(isBot(""), false);
});
