export type ResearchCaseStudyRecord = {
  slug: string;
  route: string;
  labRoute: string;
  figureNumber: string;
  title: string;
  category: string;
  status: string;
  researchQuestion: string;
  shortDescription: string;
  context: string[];
  approach: string[];
  methodology: Array<{
    layer: string;
    focus: string;
    signals: string;
    interpretation: string;
  }>;
  system: {
    architectureSummary: string;
    stack: string[];
    inputs: string[];
    pipelineSteps: string[];
  };
  output: {
    format: string;
    sampleHeader: string;
    sampleLines: Array<[string, string]>;
    interpretationNote: string;
  };
  limitations: string[];
  githubUrl: string;
  /** Full interactive dashboard, hosted on its own Cloudflare Pages project. */
  liveUrl?: string;
  relatedResearch: Array<{
    title: string;
    category: string;
    href: string;
  }>;
};

export type ArchiveCollectionEntry = {
  slug: string;
  route: string;
  catalogNumber: string;
  title: string;
  category: string;
  date: string;
  location: string;
  summary: string;
  editorialFormat: string;
  highlights: string[];
};

export const SITE_IDENTITY = {
  title: "ALVIN LIM",
  subtitle: "A Personal Archive",
  philosophy: "A curiosity about how things work — and how they could work better.",
  institution: "Universiti Malaya · Faculty of Business and Economics",
  location: "Kuala Lumpur / Selangor, Malaysia",
  pillars: [
    {
      name: "Research",
      tagline: "What I'm trying to understand.",
      href: "/research",
      indexCode: "PILLAR I"
    },
    {
      name: "Archive",
      tagline: "How I got here.",
      href: "/archive",
      indexCode: "PILLAR II"
    },
    {
      name: "Elsewhere",
      tagline: "The things in between.",
      href: "/archive/elsewhere",
      indexCode: "PILLAR III"
    }
  ]
};

export const VERIFIED_DESTINATIONS = {
  githubProfile: "https://github.com/alvinlgh23",
  email: "alvinlim976@gmail.com",
  linkedinProfile: "https://www.linkedin.com/in/lim-gi-hong-5917a6305",
  chainstoxLab: "/lab",
  sgdNeerRepo: "https://github.com/alvinlgh23/SGD-NEER-shadow-model",
  kospiRepo: "https://github.com/alvinlgh23/KOSPI_Signal_Monitor"
};

export const RESEARCH_CASE_STUDIES: Record<string, ResearchCaseStudyRecord> = {
  "sgd-neer": {
    slug: "sgd-neer",
    route: "/research/sgd-neer",
    labRoute: "/lab/projects/sgd-neer-shadow-model",
    figureNumber: "ARTIFACT 03 / CASE STUDY",
    title: "SGD-NEER Shadow Model",
    category: "MACRO / MONETARY SYSTEMS",
    status: "Independent Proxy Model · Preview",
    researchQuestion:
      "How can an independent researcher construct a transparent trade-weighted proxy to study Singapore's exchange-rate-centered monetary framework when official basket weights and policy band parameters are undisclosed?",
    shortDescription:
      "An independent attempt to understand Singapore's exchange-rate-based monetary framework.",
    context: [
      "Unlike central banks that conduct monetary policy primarily by setting a domestic short-term interest rate, the Monetary Authority of Singapore (MAS) manages the Singapore dollar against an undisclosed trade-weighted basket of currencies—the Singapore Dollar Nominal Effective Exchange Rate (S$NEER)—within a policy band whose exact slope, center, and width are not publicly disclosed.",
      "Because Singapore is a small, open economy where import prices heavily influence domestic inflation, the exchange rate serves as the primary intermediate target of monetary policy. Studying this framework in practice requires building an observable shadow proxy while remaining rigorous about what is estimated versus what is official."
    ],
    approach: [
      "The SGD-NEER Shadow Model constructs a transparent, trade-weighted geometric index of observable SGD bilateral exchange rates across Singapore's major trading partners.",
      "Using historical overlap windows, the script estimates a baseline policy center and plots both a fixed reference band and a volatility-adjusted stress band to observe where the proxy sits relative to its recent trajectory."
    ],
    methodology: [
      {
        layer: "Step 01 · Observable Bilateral FX Basket",
        focus: "Major trading-partner currency crosses against SGD",
        signals: "Observable FX pairs including USD, CNY, MYR, EUR, JPY, TWD, IDR, and regional peers via public market feeds",
        interpretation: "Forms the raw bilateral exchange-rate inputs across Singapore's primary trade relationships."
      },
      {
        layer: "Step 02 · Trade-Weighted Geometric Index",
        focus: "Proxy basket weighting and log-return aggregation",
        signals: "Normalized proxy trade weights applied to bilateral log returns",
        interpretation: "Produces a continuous Shadow S$NEER index where a higher level indicates broad Singapore dollar appreciation."
      },
      {
        layer: "Step 03 · Policy Center & Band Estimation",
        focus: "Approximating the moving policy corridor",
        signals: "Rolling trend estimation for the proxy center, +/-2% fixed reference band, and 21-day annualized volatility stress band",
        interpretation: "Visualizes whether the SGD proxy is trading near the upper bound, center, or lower bound of its estimated corridor."
      }
    ],
    system: {
      architectureSummary:
        "A self-contained Python analytical model using yfinance and Matplotlib that constructs a geometric trade-weighted SGD index, computes rolling volatility and band distance metrics, and generates visual policy-band diagnostic charts.",
      stack: ["Python", "yfinance", "Matplotlib", "FX Data Series"],
      inputs: [
        "Observable bilateral FX exchange rate series (USD/SGD and cross rates)",
        "Transparent proxy trade-weight configuration",
        "Rolling window parameters for center estimation and 21-day realized volatility"
      ],
      pipelineSteps: [
        "Download and align overlapping daily FX close series across basket currencies",
        "Compute weighted geometric index and daily log returns",
        "Estimate rolling policy center, fixed reference band, and volatility-adjusted band",
        "Output snapshot table of proxy basket contributions and multi-panel policy band chart"
      ]
    },
    output: {
      format: "Shadow S$NEER Snapshot Console & Multi-Panel Policy Band Chart",
      sampleHeader: "SHADOW S$NEER PROXY // INDEPENDENT MONETARY FRAMEWORK STUDY",
      sampleLines: [
        ["Index Formulation", "Trade-weighted geometric SGD index across observable partner currencies"],
        ["Basket Components", "USD · CNY · MYR · EUR · JPY · TWD · IDR proxy weights"],
        ["Band Diagnostics", "Estimated policy center + Fixed (+/-2%) reference band + Vol-adjusted stress band"],
        ["Volatility Metric", "21-day annualized volatility computed from Shadow_NEER_Log_Return"],
        ["Official Distinction", "Independent educational proxy — strictly distinct from official MAS S$NEER series"]
      ],
      interpretationNote:
        "This model is an independent educational and analytical proxy. It does not replicate or claim knowledge of undisclosed Monetary Authority of Singapore (MAS) parameters."
    },
    limitations: [
      "The Monetary Authority of Singapore (MAS) does not publicly disclose the official currency basket composition, exact bilateral trade weights, policy band center, slope, or band width.",
      "Proxy weights in this model are independent approximations for educational and analytical exploration; they are not official MAS weights.",
      "Daily Yahoo Finance FX closing series can exhibit timestamp misalignment across Asian, European, and North American trading sessions."
    ],
    githubUrl: "https://github.com/alvinlgh23/SGD-NEER-shadow-model",
    liveUrl: "https://neer.alvin-lim.com",
    relatedResearch: [
      {
        title: "Macroeconomics & Monetary Systems",
        category: "RESEARCH AREA",
        href: "/research/macro"
      },
      {
        title: "Market Intelligence System",
        category: "CHAINSTOX LAB",
        href: "/lab/market-intelligence-system"
      },
      {
        title: "KOSPI Signal Monitor",
        category: "CHAINSTOX LAB",
        href: "/lab/projects/kospi-signal-monitor"
      }
    ]
  }
};

export const ARCHIVE_COLLECTION_ENTRIES: ArchiveCollectionEntry[] = [
  {
    slug: "education",
    route: "/archive/education",
    catalogNumber: "ARCHIVE 01 / AUTOBIOGRAPHICAL ESSAY",
    title: "Education & Direction",
    category: "ACADEMIC TRANSITION",
    date: "UKM → Universiti Malaya",
    location: "Malaysia",
    summary: "From studying law to economics, and the decisions that changed my direction.",
    editorialFormat: "Five-Part Autobiographical Essay",
    highlights: [
      "01 — An Early Ambition: Economic policy, resource allocation, and city planning",
      "02 — Choosing Law: Universiti Kebangsaan Malaysia and reassessing the path",
      "03 — Entering Economics: Transferring to Universiti Malaya",
      "04 — The Campus Election: 2024 candidacy with NewGen at FBE",
      "05 — Choosing Another Direction: Stepping away from politics toward research"
    ]
  },
  {
    slug: "campus-election",
    route: "/archive/campus-election",
    catalogNumber: "ARCHIVE 02 / HISTORICAL RECORD",
    title: "Campus Election",
    category: "CAMPUS LIFE",
    date: "November 2024",
    location: "Universiti Malaya · Faculty of Business and Economics",
    summary: "A student representative candidacy in 2024, and a closer look at political participation.",
    editorialFormat: "Documentary Historical Record",
    highlights: [
      "Selected to stand as a Faculty of Business and Economics candidate with NewGen",
      "Engaged across student groups including UMANY and Demokrat",
      "Recorded candidly: not elected, and how the experience reshaped personal direction"
    ]
  },
  {
    slug: "behind-the-scenes",
    route: "/archive/behind-the-scenes",
    catalogNumber: "ARCHIVE 03 / DOCUMENTARY SEQUENCE",
    title: "Behind the Scenes",
    category: "EXPERIENCES & PRODUCTION",
    date: "Selected Production & Event Records",
    location: "Venues, Backstage & Set Environments",
    summary: "Events, production environments, and the work that happens before an audience arrives.",
    editorialFormat: "Documentary Contact Sheet & Production Notes",
    highlights: [
      "Event setup, cue coordination, and backstage logistics before doors open",
      "Live venue transitions and production floor environments",
      "A small on-camera role in a music video"
    ]
  },
  {
    slug: "elsewhere",
    route: "/archive/elsewhere",
    catalogNumber: "ARCHIVE 04 / PERSONAL FIELD JOURNAL",
    title: "Elsewhere",
    category: "FIELD NOTES & INTERESTS",
    date: "Ongoing Field Notes",
    location: "Atlantic City · New York · Kuala Lumpur · Seoul",
    summary: "Work, travel, music, and observations collected along the way.",
    editorialFormat: "Three-Part Field Journal",
    highlights: [
      "01 — Work & Travel: Summer work and daily life in Atlantic City, United States",
      "02 — Places & Field Notes: Cities, streets, urban architecture, and transit notes",
      "03 — Personal Interests: Classical guitar practice, music, and secondary-school phone repairs"
    ]
  }
];
