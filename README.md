# Nexura Labs

Sitio de Nexura Labs, "Your Tech Paladin": tomamos los desafíos que frenan a una empresa y nos quedamos hasta que funcionan. Construida con Next.js (App Router) y TailwindCSS, bilingüe (ES en `/`, EN en `/en`).

## Tecnologías

- **Next.js** (App Router) + TypeScript
- **TailwindCSS**
- **Lucide React** para iconografía
- **Inter** como tipografía

## Paleta de colores

- Fondo: `#F5F6F8` (canvas) / blanco
- Texto principal: `#16233A` (ink), fondos oscuros `#0F1B2D` (ink-dark)
- Texto secundario: `#5B6472` (muted)
- Principal: cyan `#1FB2D6` sobre navy; `#08718C` (`cyan-ink`) para texto sobre fondo claro
- Acento puntual: lima `#A3D63A` (`lime-ink` `#4D7F0E` sobre claro)
- Logo: `public/brand` (generado con `scripts/gen-brand-logos.py`)

## Estructura del proyecto

```
├── app/
│   ├── (es)/                 # Árbol en español (layout raíz con <html lang="es">)
│   │   ├── page.tsx          # Home → components/HomePage
│   │   ├── privacy/, terms/
│   │   └── opengraph-image.tsx
│   ├── (en)/en/              # Árbol en inglés, mismas páginas bajo /en
│   ├── global-not-found.tsx  # 404 bilingüe
│   ├── sitemap.ts, robots.ts
│   └── globals.css
├── proxy.ts                  # Idioma según navegador (cookie manual > Accept-Language), nunca a bots
├── components/
│   ├── SiteShell.tsx         # <html>, fuente, Header/Footer, JSON-LD, píxel de Meta
│   ├── HomePage.tsx          # Orden de secciones de la home (components/home/*)
│   ├── i18n/LanguageProvider.tsx  # { locale, dict, switchLocale }
│   └── …secciones
└── lib/i18n/
    ├── routes.ts             # ROUTES: única fuente de verdad de URLs por idioma
    ├── negotiate.ts          # Accept-Language → idioma preferido
    ├── metadata.ts           # baseMetadata / buildMetadata (canonical, hreflang, OG)
    ├── types.ts              # Dictionary (obliga a que es.ts y en.ts tengan las mismas claves)
    └── dictionaries/es.ts, en.ts
```

## Idioma

- Español en `/`, inglés en `/en`. Cada página nueva se agrega en `lib/i18n/routes.ts` y en los dos árboles de `app/`; además, `PAGE_TEXT` en `lib/i18n/metadata.ts` y `SETTINGS` en `app/sitemap.ts` (el compilador avisa si falta).
- El idioma lo decide el navegador, en el servidor (`proxy.ts` → `resolveRedirect` en `lib/i18n/negotiate.ts`): cualquier variante de español ve español; cualquier otro idioma, inglés (fallback y `x-default`).
- El selector ES/EN guarda la elección en la cookie `nexuralabs-locale`, que manda sobre la detección. La detección automática no guarda cookie.
- Bots y previsualizadores de enlaces nunca se redirigen: cada URL de idioma es indexable tal cual.
- Sin `Accept-Language`, el cliente decide con `navigator.languages` (`LanguageProvider`).
- Los tests usan Node 22 (`node --test` con glob).

## Landings RIGI

`/rigi` (página de entrada: el visitante elige si es proveedor o empresa), `/rigi-proveedores`, `/rigi-empresas` y `/transformacion-digital` (y sus versiones en `/en`) siguen el handoff "Landing Hub Nexura": otro sistema visual (Bricolage Grotesque + IBM Plex, tinta `#0A0E14`, ámbar `#F4B740`), con su propio nav y footer (`components/landing/hub/`). Los tokens viven en `.hub-theme` (`app/globals.css`) y en `hub.*` de `tailwind.config.js`. El header y el footer del sitio no se muestran en esas rutas (`HUB_KEYS` en `lib/i18n/routes.ts`).

## Placeholders

Los datos pendientes se muestran con `<Placeholder>` y llevan `// TODO(placeholder)` en el diccionario.
**Antes de mergear a `develop` (que publica en producción), esto tiene que dar vacío:**

```bash
git grep -n "TODO(placeholder)"
```

## Tests

```bash
npm test   # lógica pura de rutas e idioma (node:test, sin dependencias)
```

## Instalación

```bash
npm install
npm run dev     # desarrollo
npm run build   # build de producción
npm start        # servir build de producción
```

## Formularios y emails

- `/api/contact` (formulario de contacto) y `/api/checklist` (checklist descargable) envían emails con [Resend](https://resend.com).
- Variables de entorno (ver `.env.example`): `RESEND_API_KEY` (obligatoria en producción), `MAIL_FROM`, `MAIL_TO`.
- En desarrollo, sin `RESEND_API_KEY`, los emails se imprimen en la consola del servidor en vez de enviarse.
- El formulario de contacto pide nombre, email, empresa (opcional), "Where does it hurt?" y el desafío en texto libre. Las landings de IA mandan además `need` (oculto) para saber de dónde vino.
- Anti-spam: campo honeypot `website` y rechazo de envíos en menos de 2 segundos (`lib/forms/spam.ts`).
- Las landings hub (`/rigi-proveedores`, `/rigi-empresas`, `/transformacion-digital`) usan el mismo `/api/contact`: mandan el campo `origen` y las UTM (`utm_source`, `utm_medium`, `utm_campaign`) de la URL, y el servidor valida con `validateSupplierLead` (proveedores y transformación digital) / `validateCompanyLead`. `/rigi-proveedores` y `/transformacion-digital` comparten el componente `DiagnosticLanding`; solo cambian los textos.

## Checklist en PDF

El contenido vive en `content/checklist.json` (ES/EN). Después de editarlo:

```bash
npm run build:checklist   # regenera public/downloads/checklist-ia-{es,en}.pdf
```

## Medición

- **Píxel de Meta** (`1111392737090271`): siempre activo, en `components/SiteShell.tsx`.
- **GA4**: se activa al configurar `NEXT_PUBLIC_GA_ID` en Vercel (`components/Analytics.tsx`). Sin la variable no se carga.
- Los eventos se envían con `track()` (`lib/analytics/track.ts`); el mapeo vive en `lib/analytics/events.ts` (con tests).

| Evento GA4 | Parámetros | Píxel (estándar) | Cuándo |
|---|---|---|---|
| `click_hablemos` | `location` (`header`, `hero`, `landing_hero`) | `Contact` | Clic en el CTA principal ("Bring us a challenge" / "Traenos un desafío") |
| `form_submit` | `need` (landing de origen o, en la home, la opción de "Where does it hurt?") | `Lead` | Envío exitoso del formulario de contacto |
| `download_checklist` | — | `CompleteRegistration` | Envío exitoso del checklist |
| `view_case` | `case_id` | `ViewContent` | Card de un caso visible al 50 % (una vez por carga) |
| `view_landing` | `landing` (`rigi`, `rigi-proveedores`, `rigi-empresas`, `transformacion-digital`) | `ViewContent` | Carga de una landing hub |
| `select_rigi_path` | `path` (`proveedores`, `empresas`) | — (solo GA4) | Clic en una de las dos opciones de `/rigi` |

Los formularios de las landings hub disparan `form_submit` con `need` = `rigi-proveedores`, `rigi-empresas` o `transformacion-digital` (→ `Lead` en el píxel).

Todos los eventos GA4 llevan `page_locale`.
