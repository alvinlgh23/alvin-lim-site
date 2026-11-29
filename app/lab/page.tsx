import type { Metadata } from "next";
import Link from "next/link";
import { DemoCards } from "@/components/lab/DemoCards";
import { ExportsChart } from "@/components/lab/ExportsChart";
import { LabHero } from "@/components/lab/LabHero";
import { LabNav } from "@/components/lab/LabNav";
import { MIS_URL, MisDemo } from "@/components/lab/MisDemo";
import { MisHow } from "@/components/lab/MisHow";
import { MIS_SCREENS } from "@/components/lab/misScreens";
import { NeerBandChart } from "@/components/lab/NeerBandChart";
import { Reveal } from "@/components/lab/Reveal";
import { TiltCard } from "@/components/lab/TiltCard";
import { projects, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Chainstox Lab — Research systems for reading markets",
  description:
    "Chainstox Lab builds research systems for macro, FX, equities and on-chain markets — in Python, on real data."
};

const featuredSlugs = ["sgd-neer-shadow-model", "kospi-signal-monitor", "on-chain-market-intelligence", "market-valuation-engine"];

const thesisBySlug: Record<string, string> = {
  "on-chain-market-intelligence":
    "Regime research across on-chain behaviour, liquidity conditions, capital flow and narrative rotation.",
  "market-valuation-engine": "Macro, sector, valuation and positioning signals organised into one market-structure read.",
  "sgd-neer-shadow-model": "A transparent basket proxy for Singapore's exchange-rate policy band — rebuilt from public FX.",
  "kospi-signal-monitor": "Korea equity signals across semiconductors, FX, exports and volatility."
};

function projectHref(p: Project) {
  return p.slug === "market-intelligence-system" ? "/lab/market-intelligence-system" : `/lab/projects/${p.slug}`;
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/65">{children}</span>
  );
}

export default function LabPage() {
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
  const others = projects.filter(
    (p) => p.category !== "Archive" && !featuredSlugs.includes(p.slug) && p.slug !== "market-intelligence-system"
  );

  return (
    <main className="min-h-screen bg-black font-sans text-white antialiased selection:bg-white selection:text-black">
      <LabNav />
      <LabHero />

      {/* Flagship: the Market Intelligence System — the Lab's first complete product */}
      <section id="mis" data-shortcut="Market Intelligence System" className="relative z-10 mx-auto -mt-16 max-w-[1400px] scroll-mt-24 px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#0B0B0C] p-6 md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(126,226,168,0.12),transparent_65%)]"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="flex flex-wrap gap-2">
                <Pill>Flagship · first complete product</Pill>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7EE2A8]/25 bg-[#7EE2A8]/10 px-3 py-1 text-xs text-[#7EE2A8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2A8]" />
                  Live
                </span>
              </div>
              <h2 className="mt-6 text-4xl font-medium leading-[1.02] tracking-[-0.035em] md:text-[4.2rem]">
                Market Intelligence System
              </h2>
              <p className="mt-4 text-2xl font-medium tracking-[-0.03em] text-white/80 md:text-3xl">Is the price telling the truth?</p>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-white/60">
                MIS reads the market every day, then asks one question of every company on the watchlist: does the price agree with
                the business? Where they disagree, it shows why — with the date, the source and a track record attached.
              </p>
              <Link href="/lab/market-intelligence-system#origin" className="mt-3 inline-flex text-[14px] text-white/45 transition hover:text-white">
                It began as a three-tab spreadsheet — see where it started →
              </Link>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={MIS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-black transition hover:bg-white/90"
                >
                  Launch MIS ↗
                </a>
                <Link
                  href="/lab/market-intelligence-system"
                  className="inline-flex items-center rounded-full bg-white/[0.08] px-7 py-3.5 text-[15px] font-medium text-white transition hover:bg-white/[0.14]"
                >
                  Product page →
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mt-12">
            <MisDemo height="min(72vh, 760px)" />
          </div>

          <div className="relative mt-4 grid gap-4 md:grid-cols-3">
            {MIS_SCREENS.slice(1).map((sc) => (
              <Link
                key={sc.name}
                href="/lab/market-intelligence-system#inside"
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40 p-1.5 transition hover:border-white/20"
              >
                <div className="overflow-hidden rounded-[12px]">
                  <img src={sc.image} alt={`MIS ${sc.name} screen`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="px-3 pb-2 pt-3">
                  <p className="text-[15px] font-medium text-white">{sc.name}</p>
                  <p className="mt-0.5 text-[13.5px] text-white/50">{sc.line}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="relative mt-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">How it works</p>
            <h3 className="mt-3 max-w-3xl text-3xl font-medium leading-[1.08] tracking-[-0.03em] md:text-[2.6rem]">
              Four steps from a noisy market to the few things worth your time.
            </h3>
            <div className="mt-10">
              <MisHow />
            </div>
          </div>
        </div>
      </section>

      {/* Three live cards from the Lab's research models */}
      <Reveal className="mx-auto max-w-[1400px] px-5 pt-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">More from the lab</p>
        <h2 className="mb-10 mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl">The research models behind it.</h2>
        <DemoCards />
      </Reveal>

      {/* Live data */}
      <Reveal id="live" shortcut="Live data" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Live from the lab</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">
          Not screenshots. The models, running.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-white/55">
          Hover or tap any point. Change the assumptions. Every number below is computed in your browser from the same
          data the Python models use.
        </p>

        <div className="mt-14 grid gap-4">
          <div className="rounded-[28px] border border-white/[0.08] bg-[#0B0B0C] p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  <Pill>FX · Singapore</Pill>
                  <Pill>Python · OLS · piecewise band</Pill>
                </div>
                <h3 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">Shadow S$NEER policy band</h3>
                <p className="mt-2 max-w-2xl text-white/55">
                  MAS manages the Singapore dollar against a secret basket inside an unpublished band. This model infers
                  the basket from 12 currencies and rebuilds the band from every policy statement.
                </p>
              </div>
              <Link
                href="/lab/projects/sgd-neer-shadow-model"
                className="rounded-full bg-white/[0.08] px-5 py-2.5 text-sm text-white transition hover:bg-white/[0.14]"
              >
                How it works ›
              </Link>
            </div>
            <NeerBandChart />
          </div>

          <div className="rounded-[28px] border border-white/[0.08] bg-[#0B0B0C] p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  <Pill>Equities · Korea</Pill>
                  <Pill>MOTIR export releases</Pill>
                </div>
                <h3 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">Korea export tracker</h3>
                <p className="mt-2 max-w-2xl text-white/55">
                  The export side of the KOSPI Signal Monitor: 20 product groups, every month, straight from the trade
                  ministry&apos;s releases. Pick a product to see how much of the country it carries.
                </p>
              </div>
              <Link
                href="/lab/projects/kospi-signal-monitor"
                className="rounded-full bg-white/[0.08] px-5 py-2.5 text-sm text-white transition hover:bg-white/[0.14]"
              >
                How it works ›
              </Link>
            </div>
            <ExportsChart />
          </div>
        </div>
      </Reveal>

      {/* Systems */}
      <Reveal id="systems" shortcut="Systems" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-36 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Systems</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">
          Independent systems, one research stack.
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {featured.map((p, k) => (
            <TiltCard key={p.slug} className="min-h-[320px]">
              <Link href={projectHref(p)} className="flex h-full flex-col justify-between p-7 md:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    <Pill>{p.type}</Pill>
                    <Pill>{p.status}</Pill>
                  </div>
                  <span className="font-mono text-xs text-white/30">0{k + 1}</span>
                </div>
                <div className="mt-16">
                  <h3 className="text-2xl font-medium tracking-tight md:text-[2rem]">{p.name}</h3>
                  <p className="mt-3 max-w-xl text-white/55">{thesisBySlug[p.slug] ?? p.description}</p>
                  <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/80">
                    Open <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>

        {others.length ? (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {others.map((p) => (
              <TiltCard key={p.slug} max={4}>
                <Link href={projectHref(p)} className="flex h-full flex-col p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/35">{p.category}</p>
                  <h3 className="mt-3 text-lg font-medium">{p.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-white/50">{p.description}</p>
                </Link>
              </TiltCard>
            ))}
          </div>
        ) : null}
      </Reveal>

      {/* Principles */}
      <Reveal className="mx-auto max-w-[1400px] px-5 py-36 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            ["Regimes", "over predictions."],
            ["Probabilities", "over certainty."],
            ["Systems", "over isolated signals."]
          ].map(([a, b]) => (
            <p key={a} className="text-3xl font-medium leading-tight tracking-[-0.02em] md:text-4xl">
              {a} <span className="text-white/40">{b}</span>
            </p>
          ))}
        </div>
      </Reveal>

      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm text-white/40 md:px-8">
          <p>Chainstox Lab · research interfaces, not financial advice.</p>
          <div className="flex gap-6">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/research" className="transition hover:text-white">
              Research
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
