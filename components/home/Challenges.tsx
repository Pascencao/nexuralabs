"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { HexBadge, SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";

export default function Challenges() {
  const { dict } = useLanguage();
  const c = dict.challenges;

  return (
    <section id="desafios" aria-labelledby="challenges-title" className={`bg-white ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHead id="challenges-title" kicker={c.kicker} title={c.title} />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {c.items.map((item, i) => (
            <li key={item.name} className="flex flex-col rounded-2xl border border-ink/10 bg-canvas p-7 sm:p-8">
              <HexBadge>{i + 1}</HexBadge>
              <h3 className="mt-6 font-heading text-2xl font-extrabold tracking-tight text-ink">{item.name}</h3>
              <p className="mt-3 text-lg text-ink/80">{item.description}</p>
              <p className="mt-auto border-t border-ink/10 pt-5 text-sm text-muted">
                <span className="font-semibold text-cyan-ink">{c.exampleLabel}: </span>
                {item.example}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
