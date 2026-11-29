import { TiltCard } from "@/components/lab/TiltCard";

/* How the Market Intelligence System thinks — described from what the live terminal shows. */
export const MIS_STEPS = [
  {
    title: "Read the market",
    body: "The market story is told as a chain of facts and market expectations — inflation against the Fed's goal, what futures price for the next meeting, what it does to borrowing — and a world map of the Fed, ECB, Bank of Japan and Bank of Korea traces how policy abroad reaches US stocks. It all condenses into one regime read.",
    tag: "Regime"
  },
  {
    title: "Price vs. business",
    body: "Every company gets a workspace and a four-step thesis check: what growth the price assumes, whether the business is delivering it, what changed since the last check, and what actually moved the price — company, sector, market or macro.",
    tag: "Disagreement"
  },
  {
    title: "Only what deserves a look",
    body: "A strict filter, not a feed: a company surfaces only if a reading changed for company reasons in the last 7 days, its price and business disagree, or it reports within 14 days. At most four, in that order.",
    tag: "Attention"
  },
  {
    title: "Patterns with receipts",
    body: "Rules such as the VIX against its own three-year history are shown with how they have actually done and over what period. Every module also shows when its data was observed and cached.",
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
