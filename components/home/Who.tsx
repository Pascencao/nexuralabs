"use client";

import Image from "next/image";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";

export default function Who() {
  const { dict } = useLanguage();
  const w = dict.who;

  return (
    <section id="sobre-mi" aria-labelledby="who-title" className={`bg-white ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHead id="who-title" kicker={w.kicker} title={w.title} />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          <div className="flex items-center gap-5 lg:flex-col lg:items-start">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-ink lg:h-56 lg:w-56">
              <Image src="/images/pablo.jpg" alt={w.photoAlt} fill sizes="(min-width: 1024px) 224px, 112px" className="object-cover" />
            </div>
            <div>
              <p className="font-heading text-xl font-extrabold text-ink">{w.name}</p>
              <p className="mt-1 text-sm text-muted">{w.role}</p>
            </div>
          </div>

          <ul className="space-y-5">
            {w.points.map((point) => (
              <li key={point} className="flex items-start gap-4 border-b border-ink/10 pb-5 last:border-0">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-ink" />
                <span className="text-base text-ink/85 sm:text-lg">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-ink/10 pt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">{w.companiesTitle}</h3>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {w.companies.map((name) => (
              <li key={name} className="font-heading text-lg font-bold text-ink/60">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
