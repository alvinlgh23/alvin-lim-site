import Link from "next/link";
import { notFound } from "next/navigation";
import { ExportsChart } from "@/components/lab/ExportsChart";
import { LabNav } from "@/components/lab/LabNav";
import { NeerBandChart } from "@/components/lab/NeerBandChart";
import { Reveal } from "@/components/lab/Reveal";
import { getProject, projectHref, projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

/* The Market Intelligence System has its own product page at /lab/market-intelligence-system. */
const detailProjects = projects.filter((p) => p.slug !== "market-intelligence-system");

const CHARTS: Record<string, { title: string; chart: React.ReactNode }> = {
  "sgd-neer-shadow-model": { title: "The band, recomputed in your browser.", chart: <NeerBandChart /> },
  "kospi-signal-monitor": { title: "Korea's exports, month by month.", chart: <ExportsChart /> }
};

export function generateStaticParams() {
  return detailProjects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  return {
    title: project ? `${project.name} | Chainstox Lab` : "Chainstox Lab",
    description: project ? `${project.tagline} ${project.description}` : undefined
  };
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{children}</p>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = detailProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const live = CHARTS[project.slug];
  const others = projects.filter((p) => p.slug !== project.slug);
  const notes = [
    ["Why it matters", project.whyItMatters],
    ["What I learned", project.whatILearned],
    ["Limitations", project.limitations]
  ].filter(([, copy]) => copy);

  return (
    <main className="min-h-screen bg-black font-sans text-white antialiased selection:bg-white selection:text-black">
      <LabNav />

      <section className="relative overflow-hidden px-5 pb-12 pt-32 md:px-8 md:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-[1400px]">
          <Link href="/lab" className="text-sm text-white/45 transition hover:text-white">
            ← Chainstox Lab
          </Link>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/65">{project.kicker}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7EE2A8]/25 bg-[#7EE2A8]/10 px-3 py-1 text-xs text-[#7EE2A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2A8]" />
              {project.liveLabel}
            </span>
          </div>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <h1 className="text-[2.6rem] font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-[4.6rem]">{project.name}</h1>
              <p className="mt-5 text-xl text-white/80 md:text-2xl">{project.tagline}</p>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-white/60">{project.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/90"
                  >
                    Open the live dashboard ↗
                  </a>
                ) : live ? (
                  <a
                    href="#live"
                    className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white/90"
                  >
                    See it running
                  </a>
                ) : null}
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {live ? (
        <section id="live" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 md:px-8">
          <div className="rounded-[28px] border border-white/[0.08] bg-[#0B0B0C] p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-medium tracking-tight md:text-3xl">{live.title}</h2>
              <p className="text-[13px] text-white/40">{project.cadence}</p>
            </div>
            {live.chart}
            {project.liveUrl ? (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <p className="max-w-2xl text-[15px] leading-relaxed text-white/55">
                  This is the short version. The full dashboard adds the basket weights, the sensitivity table and controls
                  for every slope, the band width and the centre, so you can test the assumptions yourself.
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-white/[0.08] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-white/[0.14]"
                >
                  {project.liveUrl.replace("https://", "")} ↗
                </a>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <Reveal className="mx-auto max-w-[1400px] px-5 pt-6 md:px-8">
        <dl className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
          {project.facts.map(([value, label]) => (
            <div key={label} className="bg-[#0B0B0C] p-6 md:p-8">
              <dt className="text-3xl font-medium tracking-tight md:text-4xl">{value}</dt>
              <dd className="mt-2 text-[15px] leading-snug text-white/50">{label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="mx-auto max-w-[1400px] px-5 pt-28 md:px-8">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl">
          {project.steps.length} steps, each one checkable.
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {project.steps.map(([title, body], k) => (
            <li key={title} className="flex flex-col rounded-[24px] border border-white/[0.08] bg-[#0B0B0C] p-7 md:p-8">
              <span className="font-mono text-xs text-white/30">0{k + 1}</span>
              <h3 className="mt-8 text-2xl font-medium tracking-tight">{title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/60">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[12px] text-white/50">
              {tech}
            </span>
          ))}
        </div>
      </Reveal>

      {project.findings.length ? (
        <Reveal className="mx-auto max-w-[1400px] px-5 pt-28 md:px-8">
          <Eyebrow>What the data shows</Eyebrow>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {project.findings.map((f) => (
              <li key={f} className="border-t border-white/[0.12] pt-5 text-lg leading-relaxed text-white/75">
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}

      <Reveal className="mx-auto max-w-[1400px] px-5 pt-28 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {notes.map(([title, copy]) => (
            <section key={title} className="rounded-[24px] border border-white/[0.08] bg-[#0B0B0C] p-7">
              <Eyebrow>{title}</Eyebrow>
              <p className="mt-4 leading-relaxed text-white/65">{copy}</p>
            </section>
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto max-w-[1400px] px-5 py-28 md:px-8">
        <Eyebrow>Also in the lab</Eyebrow>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={projectHref(p)}
              className="group rounded-[24px] border border-white/[0.08] bg-[#0B0B0C] p-7 transition hover:border-white/20 md:p-9"
            >
              <p className="text-xs text-white/45">
                {p.kicker} · {p.liveLabel}
              </p>
              <h3 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">{p.name}</h3>
              <p className="mt-2 text-white/55">{p.tagline}</p>
              <p className="mt-6 text-sm text-white/70 transition group-hover:text-white">Open →</p>
            </Link>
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
