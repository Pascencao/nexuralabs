"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { HexBadge, SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";
import type { Dictionary } from "@/lib/i18n/types";

/** Vista previa estilizada de un Mission Brief: una hoja, un entregable, una forma de verificarlo. */
function BriefPreview({ brief }: { brief: Dictionary["howItStarts"]["brief"] }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card">
      <div className="flex items-center justify-between gap-4 bg-ink-dark px-6 py-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/nexura-symbol.svg" alt="" aria-hidden="true" width={28} height={28} />
          <span className="whitespace-nowrap font-heading text-base font-extrabold text-white">{brief.title}</span>
        </div>
        <span className="whitespace-nowrap rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80">
          {brief.tag}
        </span>
      </div>
      <dl className="divide-y divide-ink/10 px-6">
        {brief.rows.map((row) => (
          <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{row.label}</dt>
            <dd className="text-sm font-medium text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="flex items-center gap-3 border-t border-ink/10 bg-canvas px-6 py-4 text-sm font-semibold text-ink">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
        {brief.footer}
      </figcaption>
    </figure>
  );
}

export default function HowItStarts() {
  const { dict } = useLanguage();
  const s = dict.howItStarts;

  return (
    <section id="como-empieza" aria-labelledby="starts-title" className={`bg-white ${SECTION_Y}`}>
      <div className={`${SECTION_X} grid items-start gap-14 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <SectionHead id="starts-title" kicker={s.kicker} title={s.title} />
          <ol className="mt-12 space-y-7">
            {s.steps.map((step, i) => (
              <li key={step.name} className="flex gap-5">
                <HexBadge size={40}>{i + 1}</HexBadge>
                <div className="pt-1.5">
                  <h3 className="font-heading text-lg font-bold text-ink">{step.name}</h3>
                  <p className="mt-1 text-base text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:sticky lg:top-28">
          <BriefPreview brief={s.brief} />
        </div>
      </div>
    </section>
  );
}
