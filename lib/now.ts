/*
  The Now board. Edit this file to update the page — change `updated` whenever you do.
  Live numbers (the S$NEER reading, the latest Korea export month) are filled in
  automatically from /public/data; everything written here is shown as-is.
*/

export type NowItem = {
  title: string;
  note: string;
  href?: string;
  /** "live" pulses; "beta" and "in progress" are quiet labels. */
  status?: "live" | "beta" | "in progress" | "scheduled";
  /** Attach a live reading from the data files. */
  metric?: "neer" | "exports";
};

export const NOW = {
  updated: "2026-12-22",

  running: [
    {
      title: "Market Intelligence System",
      status: "live",
      note: "My flagship, live at chainstox.alvin-lim.com. The December version adds a dated feed of what changed, AI notes checked against each filing, and a forward-only track record.",
      href: "/lab/market-intelligence-system"
    },
    {
      title: "SGD-NEER Shadow Model",
      status: "live",
      metric: "neer",
      note: "Rebuilds Singapore's undisclosed policy band from public FX. The model refreshes every weekday at 07:00 SGT.",
      href: "/research/sgd-neer"
    },
    {
      title: "Korea export tracker",
      status: "live",
      metric: "exports",
      note: "MOTIR's monthly releases across 20 product groups — the export side of the KOSPI Signal Monitor.",
      href: "/lab/projects/kospi-signal-monitor"
    }
  ] satisfies NowItem[],

  reading: [
    {
      title: "Semiconductor industry & architecture",
      status: "in progress",
      note: "Organising notes on mobile SoC evolution, chip architecture trade-offs, and the economics of leading-edge manufacturing.",
      href: "/research/semiconductors"
    }
  ] satisfies NowItem[],

  next: [
    {
      title: "Semiconductor research, written up",
      note: "Turning the notes above into a published case study.",
      href: "/research/semiconductors"
    },
    {
      title: "The first track-record check",
      note: "The Market Intelligence System's first valuation readings reach their one-month mark on 22 December. No score against the S&P 500 shows until 20 readings from 10 companies have run their full window.",
      href: "/lab/market-intelligence-system"
    }
  ] satisfies NowItem[],

  also: [
    { title: "Study", note: "Economics at Universiti Malaya — expected to graduate in 2028.", href: "/archive/education" },
    { title: "Guitar", note: "Regular classical guitar practice, after Trinity Grade 5 with Distinction.", href: "/archive/elsewhere" }
  ] satisfies NowItem[]
};
