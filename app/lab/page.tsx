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
import { getProject, projectHref, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Chainstox Lab — Research systems for reading markets",
  description:
    "Chainstox Lab builds research systems for reading markets: the Market Intelligence System, the SGD-NEER Shadow Model and the KOSPI Signal Monitor, all running on real data."
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/65">{children}</span>
  );
}

function Facts({ facts }: { facts: Project["facts"] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
      {facts.map(([value, label]) => (
        <div key={label} className="bg-[#0B0B0C] p-5 md:p-6">
          <dt className="text-2xl font-medium tracking-tight md:text-3xl">{value}</dt>
          <dd className="mt-1.5 text-[14px] leading-snug text-white/50">{label}</dd>
        </div>
      ))}
    </dl>
  );
}

/* One live research model: what it is, the model running, the numbers that matter, and how it works. */
function LiveSystem({ project, chart }: { project: Project; chart: React.ReactNode }) {
  return (
    <article id={project.slug} className="scroll-mt-24 rounded-[28px] border border-white/[0.08] bg-[#0B0B0C] p-6 md:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <div className="flex flex-wrap gap-2">
            <Pill>{project.kicker}</Pill>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7EE2A8]/25 bg-[#7EE2A8]/10 px-3 py-1 text-xs text-[#7EE2A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2A8]" />
              {project.liveLabel}
            </span>
          </div>
          <h3 className="mt-5 text-3xl font-medium tracking-[-0.03em] md:text-[2.6rem] md:leading-[1.05]">{project.name}</h3>
          <p className="mt-3 text-xl text-white/80 md:text-2xl">{project.tagline}</p>
        </div>
        <p className="text-[16px] leading-relaxed text-white/55">{project.description}</p>
      </div>

      <div className="mt-10">{chart}</div>

      <div className="mt-10">
        <Facts facts={project.facts} />
      </div>

      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {project.steps.map(([title, body], k) => (
          <li key={title} className="border-t border-white/[0.1] pt-5">
            <p className="font-mono text-xs text-white/35">0{k + 1}</p>
            <h4 className="mt-2 text-lg font-medium">{title}</h4>
            <p className="mt-2 line-clamp-4 text-[14.5px] leading-relaxed text-white/50">{body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/90"
          >
            Open the live dashboard ↗
          </a>
        ) : null}
        <Link
          href={projectHref(project)}
          className={
            project.liveUrl
              ? "inline-flex items-center rounded-full bg-white/[0.08] px-6 py-3 text-[15px] font-medium text-white transition hover:bg-white/[0.14]"
              : "inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/90"
          }
        >
          How it works →
        </Link>
        {project.caseStudy ? (
          <Link
            href={project.caseStudy}
            className="inline-flex items-center rounded-full bg-white/[0.08] px-6 py-3 text-[15px] font-medium text-white transition hover:bg-white/[0.14]"
          >
            Read the case study
          </Link>
        ) : null}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-white/[0.08] px-6 py-3 text-[15px] font-medium text-white transition hover:bg-white/[0.14]"
          >
            Source on GitHub ↗
          </a>
        ) : null}
        <p className="ml-auto text-[13px] text-white/40">{project.cadence}</p>
      </div>
    </article>
  );
}

export default function LabPage() {
  const mis = getProject("market-intelligence-system")!;
  const neer = getProject("sgd-neer-shadow-model")!;
  const kospi = getProject("kospi-signal-monitor")!;
  const labScreens = MIS_SCREENS.filter((sc) => ["Watchlist", "Company workspace", "Track record"].includes(sc.name));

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
                the business? Where they disagree, it shows why, with the date, the source and a track record attached. The
                latest version adds a dated feed of what changed, AI notes checked against each filing, and a forward-only track
                record.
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

          <div className="relative mt-4">
            <Facts facts={mis.facts} />
          </div>

          <div className="relative mt-4 grid gap-4 md:grid-cols-3">
            {labScreens.map((sc) => (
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

      {/* The two research models, each running live on this page */}
      <Reveal id="live" shortcut="Live models" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-32 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Live from the lab</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-6xl">
          Not screenshots. The models, running.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-white/55">
          Hover or tap any point. Change the assumptions. Every number below is computed in your browser from the same
          data the Python models use, refreshed on their own schedule.
        </p>

        <div className="mt-14 grid gap-4">
          <LiveSystem project={neer} chart={<NeerBandChart />} />
          <LiveSystem project={kospi} chart={<ExportsChart />} />
        </div>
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
