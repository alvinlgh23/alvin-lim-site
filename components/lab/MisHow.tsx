import { TiltCard } from "@/components/lab/TiltCard";

/* How the Market Intelligence System thinks — described from what the live terminal shows. */
export const MIS_STEPS = [
  {
    title: "Read the market",
    body: "The market story is told as a chain of checked links, from inflation and the Fed down to company profits, each one marked as a fact, a market expectation or a measurement. Sector rotation shows where the money actually went, and a world map traces how the ECB, Bank of Japan and Bank of Korea reach US stocks.",
    tag: "Regime"
  },
  {
    title: "Price vs. business",
    body: "Every company gets a five-step thesis check: what growth the price assumes, whether the business is delivering it, what changed since the last check, what moved the price, and what would break or confirm the reading. Six readings stay side by side and are never blended into one score.",
    tag: "Disagreement"
  },
  {
    title: "Only what changed",
    body: "Today is a dated feed of what changed in the last seven days, each line with a “why this line?”. AI reads the latest filings for what the numbers miss, but every note is checked against the filing and none of them counts toward a reading.",
    tag: "Attention"
  },
  {
    title: "Tested before trusted",
    body: "Every signal has to pass a test that was fixed before the result was seen, and the ones that failed stay on the page. Valuation readings are scored forward only against the S&P 500, with no backfill, and signals that carried no information were removed.",
    tag: "Track record"
  }
];

export function MisHow() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {MIS_STEPS.map((s, k) => (
        <TiltCard key={s.title} max={4} className="min-h-[240px]">
          <div className="flex h-full flex-col p-7 md:p-9">
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/65">{s.tag}</span>
              <span className="font-mono text-xs text-white/30">0{k + 1}</span>
            </div>
            <h3 className="mt-10 text-2xl font-medium tracking-tight md:text-[1.8rem]">{s.title}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-white/60">{s.body}</p>
          </div>
        </TiltCard>
      ))}
    </div>
  );
}
