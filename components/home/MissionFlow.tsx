"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { HexBadge, SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";

/** Discover → Strategize → Execute → Validate → Evolve. En desktop es una fila con conector; en mobile, una columna. */
export default function MissionFlow() {
  const { dict } = useLanguage();
  const m = dict.mission;

  return (
    <section id="mision" aria-labelledby="mission-title" className={`bg-canvas ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHead id="mission-title" kicker={m.kicker} title={m.title} />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* Conector: vertical en mobile, horizontal en desktop. */}
          <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-cyan-ink/25 lg:bottom-auto lg:left-6 lg:right-6 lg:top-[21px] lg:h-0.5 lg:w-auto" />
          {m.stages.map((stage, i) => (
            <li key={stage.name} className="relative flex gap-5 lg:flex-col lg:gap-0">
              <HexBadge>{i + 1}</HexBadge>
              <div className="lg:mt-6">
                <h3 className="font-heading text-xl font-extrabold tracking-tight text-ink">{stage.name}</h3>
                <p className="mt-2 text-sm text-muted">{stage.description}</p>
                <p className="mt-4 inline-flex flex-col rounded-lg border border-cyan-ink/20 bg-white px-3 py-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted">{m.resultLabel}</span>
                  <span className="text-sm font-bold text-cyan-ink">{stage.result}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
