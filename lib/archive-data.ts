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
    status: "Independent Proxy Model · Live",
    researchQuestion:
      "How can an independent researcher construct a transparent trade-weighted proxy to study Singapore's exchange-rate-centered monetary framework when official basket weights and policy band parameters are undisclosed?",
    shortDescription:
      "An independent attempt to understand Singapore's exchange-rate-based monetary framework.",
    context: [
      "Unlike central banks that conduct monetary policy primarily by setting a domestic short-term interest rate, the Monetary Authority of Singapore (MAS) manages the Singapore dollar against an undisclosed trade-weighted basket of currencies—the Singapore Dollar Nominal Effective Exchange Rate (S$NEER)—within a policy band whose exact slope, center, and width are not publicly disclosed.",
      "Because Singapore is a small, open economy where import prices heavily influence domestic inflation, the exchange rate serves as the primary intermediate target of monetary policy. Studying this framework in practice requires building an observable shadow proxy while remaining rigorous about what is estimated versus what is official."
    ],
    approach: [
      "The SGD-NEER Shadow Model treats the basket as something to estimate, not assume. It lets exchange-rate data decide how much each of 12 currencies matters, and keeps a hand-set basket only as a comparison.",
      "The band is held to the same standard. Instead of following the proxy's recent trend, it is tied to what MAS announced and when, so the proxy is free to break out of it, and time spent outside shows where the assumptions fall short."
    ],
    methodology: [
      {
        layer: "Step 01 · Basket Estimation",
        focus: "Which currencies the Singapore dollar moves with",
        signals: "Weekly returns of SGD and 12 currencies (USD, CNY, MYR, EUR, JPY, KRW, TWD, IDR, THB, AUD, INR, GBP), each measured in Swiss francs (CHF)",
        interpretation: "A larger coefficient means a closer co-movement. It is an inference about the basket, not a disclosure, and currencies that move together, such as USD and CNY, are hard to separate."
      },
      {
        layer: "Step 02 · Index Construction",
        focus: "One line for broad Singapore dollar strength",
        signals: "Daily SGD crosses, weighted by a 104-week estimate that is re-run every four weeks and applied from the next day",
        interpretation: "A rising index means the Singapore dollar is strengthening against the basket as a whole, which can differ from what USD/SGD alone shows."
      },
      {
        layer: "Step 03 · Band Position",
        focus: "Where the proxy sits against the MAS calendar",
        signals: "Dated slope changes and re-centres, an assumed slope for each period and a ±2% half-width",
        interpretation: "The reading is the distance from the estimated centre: upper half, lower half or outside. It depends on the assumed width and centre, so the dashboard shows how it changes when they move."
      }
    ],
    system: {
      architectureSummary:
        "A Python project that downloads FX quotes, estimates the basket, builds the index and writes the results to a data file. GitHub Actions reruns it every weekday, and an interactive dashboard on Cloudflare Pages recomputes the band in the browser as the assumptions change.",
      stack: ["Python", "pandas", "NumPy", "SciPy", "yfinance", "GitHub Actions", "Plotly.js"],
      inputs: [
        "Daily Yahoo Finance quotes: SGD crosses for the index, and USD-quoted rates for the regression",
        "The dated MAS policy calendar: when the slope changed and when the band was re-centred",
        "Assumed slope sizes and a ±2% default half-width"
      ],
      pipelineSteps: [
        "Run the tests, download the quotes and remove one-day spikes that reverse the next day",
        "Estimate the basket on the full sample and on rolling windows, then build an index for each set of weights",
        "Export the indices, calendar, weights and reference readings to a data file, committed when it changes",
        "Recompute the band in the browser, check it against the Python readings and redraw when a control moves"
      ]
    },
    output: {
      format: "Interactive Dashboard & Daily Data File",
      sampleHeader: "SHADOW S$NEER PROXY // INDEPENDENT MONETARY FRAMEWORK STUDY",
      sampleLines: [
        ["Index Formulation", "Chain-linked geometric index of 12 SGD crosses, set to 100 at the start of 2022"],
        ["Basket Components", "USD · CNY · MYR · EUR · JPY · KRW · TWD · IDR · THB · AUD · INR · GBP"],
        ["Band Diagnostics", "Estimated centre, ±2% band, position against the centre and share of days outside"],
        ["Sensitivity", "The same readings under other band widths and centre levels"],
        ["Official Distinction", "Independent educational proxy — strictly distinct from official MAS S$NEER series"]
      ],
      interpretationNote:
        "This model is an independent educational and analytical proxy. It does not replicate or claim knowledge of undisclosed Monetary Authority of Singapore (MAS) parameters."
    },
    limitations: [
      "The Monetary Authority of Singapore (MAS) does not publicly disclose the official currency basket composition, exact bilateral trade weights, policy band centre, slope, or band width.",
      "The inferred weights, slope sizes and ±2% width are estimates, not MAS figures, and a small shift in the centre changes today's reading.",
      "Yahoo Finance quotes can be stale or noisy for restricted currencies (CNY, KRW, TWD, INR, IDR), and closes in Asia and the West do not line up, which is why the regression uses weekly returns."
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
