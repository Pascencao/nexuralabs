"use client";

import { Check, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SECTION_X, SECTION_Y, SectionHead } from "@/components/home/ui";

export default function Commitments() {
  const { dict } = useLanguage();
  const c = dict.commitments;

  const columns = [
    { ...c.commit, Icon: Check, card: "border-cyan-ink/30 bg-white", icon: "bg-cyan-ink text-white" },
    { ...c.dont, Icon: X, card: "border-ink/10 bg-white/60", icon: "bg-ink/10 text-ink" },
  ];

  return (
    <section id="compromiso" aria-labelledby="commitments-title" className={`bg-canvas ${SECTION_Y}`}>
      <div className={SECTION_X}>
        <SectionHead id="commitments-title" kicker={c.kicker} title={c.title} />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {columns.map(({ title, items, Icon, card, icon }) => (
            <div key={title} className={`rounded-2xl border p-7 sm:p-9 ${card}`}>
              <h3 className="font-heading text-2xl font-extrabold tracking-tight text-ink">{title}</h3>
              <ul className="mt-7 space-y-5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span aria-hidden="true" className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${icon}`}>
                      <Icon size={14} strokeWidth={3} />
                    </span>
                    <span className="text-base text-ink/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
