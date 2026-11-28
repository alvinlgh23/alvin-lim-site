import type { Metadata } from "next";
import Link from "next/link";
import { LabNav } from "@/components/lab/LabNav";
import { MIS_URL, MisDemo } from "@/components/lab/MisDemo";
import { Reveal } from "@/components/lab/Reveal";
import { MisHow } from "@/components/lab/MisHow";
import { MisOrigin } from "@/components/lab/MisOrigin";
import { TiltCard } from "@/components/lab/TiltCard";

export const metadata: Metadata = {
  title: "Market Intelligence System — Chainstox Lab",
  description:
    "A research terminal for the market and a watchlist: what changed today, where price and business disagree, and what the data actually supports. Live at chainstox.alvin-lim.com.",
  openGraph: {
    title: "Chainstox — Market Intelligence System",
    description: "A research terminal for the market and a watchlist. Live at chainstox.alvin-lim.com.",
    url: "https://alvin-lim.com/lab/market-intelligence-system",
    type: "website"
  }
};

const SCREENS = [
  {
    name: "Today",
    line: "The market in one line, then what deserves a look.",
    points: [
      "The current regime, and the conditions behind it",
      "Watchlist names where price and business point opposite ways",
      "Earnings, the Fed and other dates in the next three weeks"
    ]
  },
  {
    name: "Watchlist",
    line: "Explorable company economics, one company at a time.",
    points: [
      "What the price assumes, next to what the business shows",
      "Readings that changed for company reasons this week",
      "Each company's report, opened from the list"
    ]
  },
  {
    name: "Macro",
    line: "From inflation and the Fed down to profits.",
    points: ["World & central banks", "US inflation", "How the backdrop reaches company earnings"]
  },
  {
    name: "Markets",
    line: "Where money is rotating.",
    points: ["The 11 S&P 500 sectors against the index over 1, 3 and 6 months", "A sector heatmap", "Market conditions and Korea's KOSPI"]
  }
];

const PRINCIPLES = [
  ["Every reading carries its date.", "Each module shows when its data was observed and when it was cached — generation time is never passed off as an observation date."],
  ["Patterns come with a track record.", "A rule is only shown alongside how it has actually done, with the test period stated. A pattern from the past, not a promise."],
  ["Research, not signals.", "It organises evidence and disagreement. It does not place trades or tell anyone what to buy."]
];

export default function MarketIntelligenceSystemPage() {
  return (
    <main className="min-h-screen bg-black font-sans text-white antialiased selection:bg-white selection:text-black">
      <LabNav />

      <section className="relative overflow-hidden px-5 pb-16 pt-32 md:px-8 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.09),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <a
            href={MIS_URL}
            target="_blank"
            rel="noreferrer"
            className="rise-in inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-2 text-sm text-white/85 backdrop-blur-md transition hover:border-white/25"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7EE2A8]/15 px-2.5 py-0.5 text-xs font-medium text-[#7EE2A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2A8]" />
              Live
            </span>
            chainstox.alvin-lim.com
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.08]">↗</span>
          </a>
          <h1
            className="rise-in mt-9 text-[2.9rem] font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-[5.2rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Market Intelligence System
          </h1>
          <p className="rise-in mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl" style={{ animationDelay: "0.2s" }}>
            A research terminal for the market and a watchlist: what changed today, where the price and the business disagree, and what the data actually supports.
          </p>
          <div className="rise-in mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.3s" }}>
            <a
              href={MIS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-black transition hover:bg-white/90"
            >
              Launch MIS ↗
            </a>
            <a
              href="#demo"
              className="inline-flex items-center rounded-full bg-white/[0.08] px-7 py-3.5 text-[15px] font-medium text-white transition hover:bg-white/[0.14]"
            >
              Try it on this page
            </a>
          </div>
        </div>
      </section>

      <section id="demo" data-shortcut="Live demo" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 md:px-8">
        <MisDemo />
      </section>

      <Reveal shortcut="How it works" className="mx-auto max-w-[1400px] px-5 pt-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">How it works</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">
          From a noisy market to the few things worth your time.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-white/55">
          MIS reads the market every day, then asks one question of every company on the watchlist: does the price agree with the business?
        </p>
        <div className="mt-14">
          <MisHow />
        </div>
      </Reveal>

      <Reveal shortcut="Inside" className="mx-auto max-w-[1400px] px-5 pt-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Inside</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">
          Four screens, one question: is the price telling the truth?
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {SCREENS.map((s, k) => (
            <TiltCard key={s.name} max={4} className="min-h-[260px]">
              <div className="flex h-full flex-col p-7 md:p-9">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-medium tracking-tight md:text-[1.9rem]">{s.name}</h3>
                  <span className="font-mono text-xs text-white/30">0{k + 1}</span>
                </div>
                <p className="mt-2 text-white/60">{s.line}</p>
                <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-[15px] text-white/75">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          ))}
        </div>
      </Reveal>

      <Reveal id="origin" shortcut="Where it started" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Where it started</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">It began as a three-tab spreadsheet.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/55">
          A market snapshot — is the market still paying for the risk? — a ten-year return model, and a company DCF. The questions
          haven&apos;t changed: what is the price assuming, and does the business justify it? MIS asks them every day, across a
          watchlist, with dates and track records attached.
        </p>
        <div className="mt-14">
          <MisOrigin />
        </div>
      </Reveal>

      <Reveal shortcut="Principles" className="mx-auto max-w-[1400px] px-5 pt-32 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {PRINCIPLES.map(([a, b]) => (
            <div key={a}>
              <p className="text-2xl font-medium leading-tight tracking-[-0.02em] md:text-3xl">{a}</p>
              <p className="mt-4 text-white/55">{b}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto max-w-[1400px] px-5 py-32 md:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#0B0B0C] p-8 text-center md:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[700px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(126,226,168,0.12),transparent_65%)]"
          />
          <h2 className="relative text-4xl font-medium tracking-[-0.03em] md:text-6xl">Open the terminal.</h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/55">The full app, on its own domain, running on live data.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <a href={MIS_URL} target="_blank" rel="noreferrer" className="rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-black transition hover:bg-white/90">
              Launch MIS ↗
            </a>
            <Link href="/lab" className="rounded-full bg-white/[0.08] px-7 py-3.5 text-[15px] font-medium text-white transition hover:bg-white/[0.14]">
              Back to the Lab
            </Link>
          </div>
        </div>
      </Reveal>

      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm text-white/40 md:px-8">
          <p>Chainstox · research interfaces, not financial advice.</p>
          <div className="flex gap-6">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/lab" className="transition hover:text-white">
              Lab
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
