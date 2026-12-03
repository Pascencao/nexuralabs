"use client";

import { ArrowDownRight, ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics/track";

export default function HomeHeroActions({ primary, secondary }: { primary: string; secondary: string }) {
  return <>
    <a href="#contacto" onClick={() => track({ name: "click_hablemos", location: "hero" })} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d6b77f] px-6 text-sm font-semibold text-[#101a28] transition-colors hover:bg-[#e7d1a6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1929]">
      {primary}<ArrowRight size={16} aria-hidden="true" />
    </a>
    <a href="#ia" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6b77f]">
      {secondary}<ArrowDownRight size={16} aria-hidden="true" />
    </a>
  </>;
}
