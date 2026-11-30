"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";
import { useTrackOnView } from "@/components/useTrackOnView";

/** El caso real del agente de WhatsApp, contado como misión. Las cifras salen del caso publicado (no se inventan). */
export default function MissionLog() {
  const { dict } = useLanguage();
  const m = dict.missionLog;
  const caseStudy = dict.cases.items[0];
  const ref = useTrackOnView<HTMLDivElement>({ name: "view_case", caseId: caseStudy.id }, caseStudy.id);

  return (
    <section id="casos" aria-labelledby="log-title" className={`bg-ink-dark ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHead id="log-title" kicker={m.kicker} title={m.title} tone="dark" />
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-white/60">{m.client}</p>

        <div ref={ref} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-3">
          {[
            { label: m.challengeLabel, text: m.challenge },
            { label: m.approachLabel, text: m.approach },
          ].map((block) => (
            <div key={block.label} className="bg-ink-dark p-7 sm:p-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan">{block.label}</h3>
              <p className="mt-4 text-base text-white/80">{block.text}</p>
            </div>
          ))}
          <div className="bg-ink-dark p-7 sm:p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-lime">{m.outcomeLabel}</h3>
            <dl className="mt-4 space-y-6">
              {caseStudy.results.map((r) => (
                <div key={r.label}>
                  <dt className="sr-only">{r.label}</dt>
                  <dd>
                    <span className="block font-heading text-4xl font-extrabold tracking-tight text-white">{r.value}</span>
                    <span className="mt-1 block text-sm text-white/70">{r.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
