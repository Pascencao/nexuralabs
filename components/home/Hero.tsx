"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { PRIMARY_BUTTON } from "@/components/home/ui";
import { track } from "@/lib/analytics/track";

/** Hexágonos concéntricos detrás del símbolo: estructura, sin brillo. */
function HexRings() {
  const rings = [1, 0.78, 0.56];
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
      {rings.map((scale) => {
        const r = 190 * scale;
        const h = r * Math.cos(Math.PI / 6);
        const d = `M200 ${200 - r}L${200 + h} ${200 - r / 2}V${200 + r / 2}L200 ${200 + r}L${200 - h} ${200 + r / 2}V${200 - r / 2}Z`;
        return <path key={scale} d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />;
      })}
    </svg>
  );
}

export default function Hero() {
  const { dict } = useLanguage();
  const h = dict.hero;

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink-dark pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="mx-auto grid max-w-site items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_380px]">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan">{h.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-6 text-balance font-heading text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {h.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75 sm:text-xl">{h.subtitle}</p>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <a
              href="#contacto"
              onClick={() => track({ name: "click_hablemos", location: "hero" })}
              className={PRIMARY_BUTTON}
            >
              {h.primaryCta}
            </a>
            <a
              href="#metodo"
              className="rounded text-sm font-semibold text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ink-dark"
            >
              {h.secondaryCta} →
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto hidden aspect-square w-full max-w-[380px] lg:block">
          <HexRings />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/nexura-symbol.svg" alt="" className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
    </section>
  );
}
