import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Check,
  Cloud,
  Code2,
  Combine,
  Layers3,
  LockKeyhole,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import ContactForm from "@/components/ContactForm";
import HomeHeroActions from "@/components/HomeHeroActions";

const capabilityIcons = [Code2, Combine, Network, Cloud, Sparkles, LockKeyhole];
const challengeMarkers = ["01", "02", "03", "04"];

export default function EmbeddedHomePage({ dict }: { dict: Dictionary }) {
  const copy = dict.embeddedHome;

  return (
    <>
      <section id="inicio" className="relative isolate overflow-hidden bg-[#0d1929] pb-20 pt-28 text-white sm:pb-28 sm:pt-36 lg:pb-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_44%,rgba(173,138,82,0.13),transparent_38%),linear-gradient(135deg,transparent_50%,rgba(255,255,255,0.025)_50%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="mx-auto grid max-w-site items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d6b77f] sm:text-sm">
              <span className="h-px w-8 bg-[#d6b77f]" />{copy.hero.eyebrow}
            </p>
            <h1 className="mt-7 max-w-[760px] text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.35rem]">
              {copy.hero.title.split(". ")[0]}. <span className="text-[#d6b77f]">{copy.hero.title.split(". ").slice(1).join(". ")}</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{copy.hero.body}</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <HomeHeroActions primary={copy.hero.primary} secondary={copy.hero.secondary} />
            </div>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{copy.hero.signature}</p>
          </div>

          <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] border border-white/[0.06] sm:-inset-8" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111f31]/90 p-5 shadow-2xl shadow-black/30 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">NEXURA / ENGAGEMENT</p>
                  <p className="mt-1 text-sm font-medium text-white">A connected engineering team</p>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />Integrated
                </span>
              </div>
              <div className="relative grid gap-3 py-6 sm:grid-cols-[1fr_0.84fr_1fr] sm:items-center sm:gap-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 sm:min-h-36">
                  <Building2 size={18} className="text-[#d6b77f]" aria-hidden="true" />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">CLIENT TEAM</p>
                  <p className="mt-1 text-sm font-semibold text-white">Context & direction</p>
                </div>
                <div className="relative z-10 flex items-center justify-center py-1 text-[#d6b77f] sm:py-0">
                  <span className="hidden h-px w-full bg-gradient-to-r from-white/10 via-[#d6b77f]/70 to-white/10 sm:block" />
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d6b77f]/35 bg-[#1b2b3f] shadow-[0_0_35px_rgba(214,183,127,0.13)]"><Code2 size={19} aria-hidden="true" /></span>
                  <span className="hidden h-px w-full bg-gradient-to-r from-white/10 via-[#d6b77f]/70 to-white/10 sm:block" />
                  <ArrowRight className="sm:hidden" size={15} aria-hidden="true" />
                </div>
                <div className="rounded-xl border border-[#d6b77f]/25 bg-[#d6b77f]/[0.07] p-4 sm:min-h-36">
                  <Users size={18} className="text-[#e5c991]" aria-hidden="true" />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d6b77f]">EMBEDDED FDE</p>
                  <p className="mt-1 text-sm font-semibold text-white">Engineering execution</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0b1523] px-4 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-[#d6b77f]"><ShieldCheck size={18} aria-hidden="true" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white">Nexura professional support</p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">Technical guidance · Quality follow-up · Continuity</p>
                </div>
                <span className="hidden rounded border border-white/10 px-2 py-1 font-mono text-[9px] tracking-wide text-slate-400 sm:block">ONGOING</span>
              </div>
              <div className="mt-5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.13em] text-slate-500">
                <span>Shared workflows</span><span>Clear ownership</span><span>Consistent support</span>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-5 -right-3 hidden rounded-full border border-white/10 bg-[#14243a] px-4 py-2 text-[10px] font-medium tracking-wide text-slate-300 shadow-xl sm:block">YOUR TECH PALADIN</div>
          </div>
        </div>
      </section>

      <section id="problema" className="bg-[#f5f5f2] py-20 sm:py-28">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <SectionIntro kicker={copy.challenge.kicker} title={copy.challenge.title} body={copy.challenge.body} />
          <div className="mt-12 grid border-t border-[#d9d9d2] sm:grid-cols-2 lg:grid-cols-4">
            {copy.challenge.items.map((item, index) => (
              <article key={item.title} className="border-b border-[#d9d9d2] py-6 sm:border-r sm:px-6 sm:first:pl-0 lg:border-b-0 lg:first:pl-0 lg:last:border-r-0">
                <p className="font-mono text-xs text-[#9c7b46]">/{challengeMarkers[index]}</p>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-[#18263a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#616873]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ia" className="overflow-hidden bg-[#111d2c] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <SectionIntro dark kicker={copy.model.kicker} title={copy.model.title} body={copy.model.body} />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {copy.model.parties.map((party, index) => (
              <article key={party.label} className={`relative rounded-xl border p-6 sm:p-7 ${index === 1 ? "border-[#d6b77f]/40 bg-[#d6b77f]/[0.07]" : "border-white/10 bg-white/[0.025]"}`}>
                <div className="flex items-center justify-between">
                  <p className={`text-[10px] font-semibold tracking-[0.16em] ${index === 1 ? "text-[#d6b77f]" : "text-slate-400"}`}>{party.label}</p>
                  <span className="font-mono text-xs text-white/30">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{party.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-300">{party.body}</p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {party.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-xs leading-5 text-slate-300"><Check size={15} className="mt-0.5 shrink-0 text-[#d6b77f]" aria-hidden="true" />{bullet}</li>)}
                </ul>
                {index < 2 && <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#111d2c] text-[#d6b77f] lg:flex"><ArrowRight size={12} /></span>}
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-xs tracking-wide text-slate-400">Shared context <span className="px-2 text-[#d6b77f]">·</span> Clear responsibilities <span className="px-2 text-[#d6b77f]">·</span> Ongoing support</p>
        </div>
      </section>

      <section id="servicios" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <SectionIntro kicker={copy.capabilities.kicker} title={copy.capabilities.title} body={copy.capabilities.body} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#e5e5e1] bg-[#e5e5e1] sm:grid-cols-2 lg:grid-cols-3">
            {copy.capabilities.items.map((item, index) => {
              const Icon = capabilityIcons[index];
              return <article key={item.title} className="group bg-white p-6 transition-colors hover:bg-[#f8f8f5] sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e6dfd2] bg-[#f7f4ee] text-[#987544]"><Icon size={19} aria-hidden="true" /></span>
                <h3 className="mt-6 text-base font-semibold tracking-tight text-[#18263a]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#616873]">{item.body}</p>
              </article>;
            })}
          </div>
          <p className="mt-6 text-xs text-[#727983]">Delivered through experienced engineers embedded in your context.</p>
        </div>
      </section>

      <section id="casos" className="bg-[#f5f5f2] py-20 sm:py-28">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <SectionIntro kicker={copy.process.kicker} title={copy.process.title} body={copy.process.body} />
          <ol aria-label={copy.process.title} className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {copy.process.steps.map((step, index) => <li key={step.title} className="relative border-l border-[#d1c5b1] pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6">
              <span className="absolute -left-[7px] top-0 h-3.5 w-3.5 rounded-full border-[3px] border-[#f5f5f2] bg-[#a58759] lg:-top-[7px] lg:left-0" />
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9b7b4a]">STEP 0{index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold text-[#18263a]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#616873]">{step.body}</p>
            </li>)}
          </ol>
        </div>
      </section>

      <section id="por-que-nexura" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-site gap-12 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div>
            <SectionIntro kicker={copy.why.kicker} title={copy.why.title} body={copy.why.body} />
            <ul className="mt-8 space-y-4">
              {copy.why.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-[#394557]"><Check size={17} className="mt-0.5 shrink-0 text-[#a58759]" aria-hidden="true" />{point}</li>)}
            </ul>
          </div>
          <div className="self-center rounded-2xl border border-[#e3e2dc] bg-[#f7f7f4] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#e1e0d9] pb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#536071]">Engagement configurations</p>
              <Layers3 size={17} className="text-[#9b7b4a]" aria-hidden="true" />
            </div>
            <div className="divide-y divide-[#e1e0d9]">
              {copy.why.configurations.map((configuration, index) => <article key={configuration.title} className="flex gap-4 py-5 first:pt-5 last:pb-1">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eae5da] font-mono text-[10px] text-[#85683c]">0{index + 1}</span>
                <div><h3 className="text-sm font-semibold text-[#18263a]">{configuration.title}</h3><p className="mt-1.5 text-sm leading-6 text-[#616873]">{configuration.body}</p></div>
              </article>)}
            </div>
            <p className="mt-4 border-t border-[#e1e0d9] pt-4 text-xs text-[#727983]">Scope and duration are agreed around your priorities.</p>
          </div>
        </div>
      </section>

      <section id="sobre-mi" className="bg-[#111d2c] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-site items-center gap-8 px-5 sm:px-8 md:grid-cols-[132px_1fr] md:gap-10">
          <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border border-white/15 bg-white/5 md:mx-0">
            <Image src="/images/pablo.jpg" alt={dict.about.photoAlt} fill sizes="112px" className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d6b77f]">{dict.about.name} · {dict.about.role}</p>
            <h2 className="mt-3 max-w-3xl text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{copy.about.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{copy.about.body}</p>
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-[#0d1929] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-site items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d6b77f]"><span className="h-px w-8 bg-[#d6b77f]" />{copy.close.kicker}</p>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">{copy.close.title}</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">{copy.close.body}</p>
            <a href="mailto:pablo@nexuralabs.agency" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#d6b77f]">pablo@nexuralabs.agency<ArrowRight size={15} aria-hidden="true" /></a>
            <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.15em] text-slate-500">{copy.signature}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function SectionIntro({ kicker, title, body, dark = false }: { kicker: string; title: string; body: string; dark?: boolean }) {
  return <div className="max-w-3xl">
    <p className={`text-xs font-semibold uppercase tracking-[0.17em] ${dark ? "text-[#d6b77f]" : "text-[#9b7b4a]"}`}>{kicker}</p>
    <h2 className={`mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl ${dark ? "text-white" : "text-[#18263a]"}`}>{title}</h2>
    <p className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${dark ? "text-slate-300" : "text-[#616873]"}`}>{body}</p>
  </div>;
}
