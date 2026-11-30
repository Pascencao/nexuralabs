import type { Metadata } from "next";
import { Manrope, Sora, Space_Grotesk } from "next/font/google";

/*
 * Página TEMPORAL de exploración de logo (Fase 1). No está en ROUTES ni en el sitemap,
 * no se indexa y se borra junto con /public/brand-exploration cuando se elija una dirección.
 * Los textos están en español a propósito: es una herramienta interna, no parte del sitio.
 */

// Se cargan para que Next descargue las fuentes que usan los wordmarks (ya convertidos a curvas en los SVG).
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Exploración de logo · Nexura Labs",
  robots: { index: false, follow: false, nocache: true },
};

const DIRECTIONS = [
  {
    id: "a-marco",
    name: "A · Marco",
    idea: "Un hexágono que contiene y ordena. La N vive adentro, protegida por el marco; una sola arista lima marca el punto donde se empieza a resolver.",
    wordmark: "Manrope ExtraBold",
    font: manrope.className,
  },
  {
    id: "b-escudo",
    name: "B · Escudo",
    idea: "Un hexágono sólido, alargado hacia abajo: insinúa un escudo sin serlo. La N está calada en negativo; la punta inferior, separada y en lima, es el único acento.",
    wordmark: "Sora SemiBold",
    font: sora.className,
  },
  {
    id: "c-guardia",
    name: "C · Guardia",
    idea: "Los bordes del hexágono forman la N. Arriba y abajo, dos chevrones la resguardan. El de abajo, en lima, es la base que sostiene: hacerse cargo.",
    wordmark: "Space Grotesk Bold",
    font: spaceGrotesk.className,
  },
] as const;

const FAVICON_SIZES = [16, 32, 48] as const;

function src(id: string, file: string) {
  return `/brand-exploration/${id}/${file}.svg`;
}

export default function BrandPreviewPage() {
  return (
    <div className="bg-white pb-24 pt-28 text-[#0F1B2D]">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5B6472]">
          Fase 1 · Exploración de logo · No indexada
        </p>
        <h1 className="mt-3 text-4xl font-bold">Tres direcciones para el símbolo de Nexura Labs</h1>
        <p className="mt-4 max-w-2xl text-[#5B6472]">
          Cada dirección parte del hexágono con una N integrada. Se muestran sobre fondo oscuro, claro, en versión
          monocromática y a tamaño favicon (los favicons se renderizan a su tamaño real, sin escalar).
        </p>

        <div className="mt-16 flex flex-col gap-24">
          {DIRECTIONS.map((d) => (
            <section key={d.id} aria-labelledby={`${d.id}-title`} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id={`${d.id}-title`} className={`text-3xl font-bold ${d.font}`}>
                    {d.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[#5B6472]">{d.idea}</p>
                </div>
                <p className="text-xs text-[#5B6472]">Wordmark: {d.wordmark}</p>
              </div>

              {/* Lockups */}
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="flex min-h-[180px] items-center justify-center rounded-2xl bg-[#0F1B2D] p-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(d.id, "lockup-on-dark")} alt={`${d.name}, lockup sobre fondo oscuro`} className="h-14 w-auto" />
                </div>
                <div className="flex min-h-[180px] items-center justify-center rounded-2xl border border-[#0F1B2D]/10 bg-[#F5F6F8] p-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(d.id, "lockup-on-light")} alt={`${d.name}, lockup sobre fondo claro`} className="h-14 w-auto" />
                </div>
              </div>

              {/* Símbolo: color y mono */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  { file: "symbol", bg: "bg-[#0F1B2D]", label: "Color · oscuro" },
                  { file: "symbol-on-light", bg: "bg-white border border-[#0F1B2D]/10", label: "Color · claro" },
                  { file: "symbol-mono-white", bg: "bg-[#0F1B2D]", label: "Mono · blanco" },
                  { file: "symbol-mono-navy", bg: "bg-white border border-[#0F1B2D]/10", label: "Mono · navy" },
                ].map((v) => (
                  <figure key={v.file} className="flex flex-col gap-2">
                    <div className={`flex aspect-square items-center justify-center rounded-2xl ${v.bg}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src(d.id, v.file)} alt={`${d.name}, ${v.label}`} className="h-1/2 w-1/2" />
                    </div>
                    <figcaption className="text-xs text-[#5B6472]">{v.label}</figcaption>
                  </figure>
                ))}
              </div>

              {/* Favicons a tamaño real */}
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { bg: "bg-[#DEE1E6]", label: "Pestaña clara" },
                  { bg: "bg-[#202124]", label: "Pestaña oscura" },
                ].map((tab) => (
                  <div key={tab.label} className={`flex items-center gap-6 rounded-2xl px-6 py-5 ${tab.bg}`}>
                    {FAVICON_SIZES.map((size) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={size}
                        src={src(d.id, "favicon")}
                        alt={`${d.name}, favicon ${size}px`}
                        width={size}
                        height={size}
                        style={{ width: size, height: size }}
                      />
                    ))}
                    <span className={`text-xs ${tab.label === "Pestaña oscura" ? "text-white/70" : "text-[#5B6472]"}`}>
                      {tab.label} · 16 / 32 / 48 px
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
