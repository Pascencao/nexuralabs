"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { HexBadge, SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";

export default function NexuraWay() {
  const { dict } = useLanguage();
  const w = dict.nexuraWay;

  return (
    <section id="metodo" aria-labelledby="way-title" className={`bg-ink-dark ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHead id="way-title" kicker={w.kicker} title={w.title} tone="dark" />

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {w.principles.map((p, i) => (
            <li key={p.name} className="border-t border-white/15 pt-6">
              <HexBadge tone="dark" size={40}>
                {i + 1}
              </HexBadge>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">{p.name}</h3>
              <p className="mt-2 text-sm text-white/70">{p.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
