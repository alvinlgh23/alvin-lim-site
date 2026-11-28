"use client";

import { useMemo, useState } from "react";

/* Where MIS started: a three-tab spreadsheet. The first two tabs are shown cell for cell,
   with their formulas; the calculator below runs those same formulas live. */

type Cell = { ref: string; label: string; value?: string; formula?: string; note?: string };

const TABS: { name: string; rows: Cell[] }[] = [
  {
    name: "Market Expected ROI",
    rows: [
      { ref: "B4", label: "S&P 500 current index", value: "6,964.82" },
      { ref: "B5", label: "Trailing EPS", value: "230.00" },
      { ref: "B6", label: "Forward EPS", value: "250.00" },
      { ref: "B7", label: "Trailing PE", value: "30.28", formula: "=B4/B5" },
      { ref: "B8", label: "Forward PE", value: "27.86", formula: "=B4/B6" },
      { ref: "B9", label: "Earnings yield (=1/PE)", value: "3.59%", formula: "=1/B8" },
      { ref: "B10", label: "10Y Treasury yield", value: "4.22%" },
      { ref: "B11", label: "Dividend yield", value: "1.13%" },
      { ref: "B12", label: "Long-term EPS growth", value: "6.00%" },
      { ref: "B13", label: "Equity risk premium", value: "−0.63%", formula: "=B9-B10", note: "Higher the better" }
    ]
  },
  {
    name: "Long-Term Return Model",
    rows: [
      { ref: "B3", label: "Forward PE", value: "27.86", formula: "='Market Expected ROI'!B8" },
      { ref: "B4", label: "Target PE (10Y)", value: "20.0" },
      { ref: "B5", label: "Years", value: "10" },
      { ref: "B6", label: "Long-term EPS growth", value: "6.00%" },
      { ref: "B7", label: "Dividend yield", value: "1.50%" },
      { ref: "B8", label: "Valuation change (annualised)", value: "−3.26%", formula: "=(B4/B3)^(1/B5)-1" },
      { ref: "B10", label: "Expected annual return (10Y)", value: "4.24%", formula: "=B6+B7+B8" }
    ]
  },
  {
    name: "Company DCF Model",
    rows: [
      { ref: "B4", label: "Revenue, current ($M)", value: "24,750" },
      { ref: "B5", label: "Revenue growth", value: "20.0%" },
      { ref: "B6", label: "Operating margin", value: "40.0%" },
      { ref: "B7", label: "Tax rate", value: "21.0%" },
      { ref: "B11", label: "WACC", value: "7.0%" },
      { ref: "B12", label: "Terminal growth", value: "3.0%" },
      { ref: "F20", label: "Revenue, year 5", value: "61,586", formula: "=prior × (1 + B5)" },
      { ref: "F22", label: "NOPAT, year 5", value: "19,461", formula: "=Revenue × B6 × (1 − B7)" },
      { ref: "F26", label: "Free cash flow, year 5", value: "14,473", formula: "=NOPAT + D&A − capex − ΔWC" },
      { ref: "B28", label: "Terminal value", value: "372,672", formula: "=F26 × (1 + B12) / (B11 − B12)" },
      { ref: "B33", label: "Enterprise value", value: "307,272", formula: "=Σ discounted FCF + discounted TV" },
      { ref: "B34", label: "Equity value", value: "273,456", formula: "=B33 − net debt (33,816)" },
      { ref: "B35", label: "Intrinsic price", value: "$36.79", formula: "=B34 / shares (7,432M)" }
    ]
  }
];

const SCENARIOS = {
  Bear: { growth: 4, targetPe: 16 },
  Base: { growth: 6, targetPe: 20 },
  Bull: { growth: 8, targetPe: 25 }
} as const;

function Slider({
  label,
  value,
  set,
  min,
  max,
  step,
  fmt
}: {
  label: string;
  value: number;
  set: (v: number) => void;
  min: number;
  max: number;
  step: number;
  fmt: (v: number) => string;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-[13px]">
        <span className="text-white/50">{label}</span>
        <span className="font-mono text-white">{fmt(value)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(parseFloat(e.target.value))} className="mt-2 w-full accent-white" />
    </label>
  );
}

export function MisOrigin() {
  const [tab, setTab] = useState(0);
  const [index, setIndex] = useState(6964.82);
  const [fwdEps, setFwdEps] = useState(250);
  const [tsy, setTsy] = useState(4.22);
  const [growth, setGrowth] = useState(6);
  const [div, setDiv] = useState(1.5);
  const [targetPe, setTargetPe] = useState(20);

  const out = useMemo(() => {
    const fwdPe = index / fwdEps;
    const ey = 1 / fwdPe;
    const erp = ey - tsy / 100;
    const valChange = Math.pow(targetPe / fwdPe, 1 / 10) - 1;
    const ret = growth / 100 + div / 100 + valChange;
    return { fwdPe, ey, erp, valChange, ret };
  }, [index, fwdEps, tsy, growth, div, targetPe]);

  const pct = (v: number) => `${v >= 0 ? "" : "−"}${Math.abs(v * 100).toFixed(2)}%`;
  const active = (Object.keys(SCENARIOS) as (keyof typeof SCENARIOS)[]).find(
    (k) => SCENARIOS[k].growth === growth && SCENARIOS[k].targetPe === targetPe
  );

  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
      {/* The spreadsheet, as it was */}
      <div className="overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0B0B0C]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="ml-3 truncate font-mono text-[12px] text-white/50">Predict Model (Market).xlsx</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-white/[0.07] font-mono text-[11px] text-white/35">
                <th className="w-12 px-3 py-2 font-normal">cell</th>
                <th className="px-3 py-2 font-normal">item</th>
                <th className="px-3 py-2 text-right font-normal">value</th>
                <th className="px-3 py-2 font-normal">formula</th>
              </tr>
            </thead>
            <tbody>
              {TABS[tab].rows.map((c) => (
                <tr key={c.ref} className="border-b border-white/[0.05] last:border-0">
                  <td className="px-3 py-2 font-mono text-[11.5px] text-white/35">{c.ref}</td>
                  <td className="px-3 py-2 text-white/80">
                    {c.label}
                    {c.note ? <span className="ml-2 text-[11.5px] text-white/35">· {c.note}</span> : null}
                  </td>
                  <td className="px-3 py-2 text-right font-mono text-white">{c.value ?? ""}</td>
                  <td className="px-3 py-2 font-mono text-[12px] text-[#8AB4FF]/85">{c.formula ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-1 overflow-x-auto border-t border-white/[0.07] bg-black/40 px-2 py-2">
          {TABS.map((t, k) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setTab(k)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-[12.5px] transition ${
                tab === k ? "bg-white/[0.1] text-white" : "text-white/45 hover:text-white/80"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* The same formulas, live */}
      <div className="flex flex-col rounded-[28px] border border-white/[0.08] bg-[#0B0B0C] p-6 md:p-8">
        <p className="text-[15px] font-medium text-white">The same formulas, live</p>
        <p className="mt-1 text-[13.5px] text-white/45">Move an input; the risk premium and 10-year return recalculate exactly as the spreadsheet does.</p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
            <p className="text-[12px] text-white/45">Equity risk premium</p>
            <p className={`mt-1 text-3xl font-medium tracking-[-0.04em] ${out.erp < 0 ? "text-[#FF8A5B]" : "text-[#7EE2A8]"}`}>{pct(out.erp)}</p>
            <p className="mt-1 text-[12px] text-white/40">earnings yield {pct(out.ey)} − 10Y</p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
            <p className="text-[12px] text-white/45">Expected return, 10Y</p>
            <p className="mt-1 text-3xl font-medium tracking-[-0.04em] text-white">{pct(out.ret)}</p>
            <p className="mt-1 text-[12px] text-white/40">valuation drag {pct(out.valChange)} / yr</p>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          {(Object.keys(SCENARIOS) as (keyof typeof SCENARIOS)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setGrowth(SCENARIOS[k].growth);
                setTargetPe(SCENARIOS[k].targetPe);
              }}
              className={`rounded-full px-4 py-1.5 text-[13px] transition ${
                active === k ? "bg-white text-black" : "bg-white/[0.06] text-white/70 hover:bg-white/[0.12] hover:text-white"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4">
          <Slider label="S&P 500 level" value={index} set={setIndex} min={4000} max={9000} step={10} fmt={(v) => v.toLocaleString(undefined, { maximumFractionDigits: 0 })} />
          <Slider label="Forward EPS" value={fwdEps} set={setFwdEps} min={180} max={320} step={1} fmt={(v) => v.toFixed(0)} />
          <Slider label="10Y Treasury yield" value={tsy} set={setTsy} min={1} max={7} step={0.01} fmt={(v) => `${v.toFixed(2)}%`} />
          <Slider label="Long-term EPS growth" value={growth} set={setGrowth} min={0} max={12} step={0.5} fmt={(v) => `${v.toFixed(1)}%`} />
          <Slider label="Dividend yield" value={div} set={setDiv} min={0} max={4} step={0.05} fmt={(v) => `${v.toFixed(2)}%`} />
          <Slider label="Target PE in 10 years" value={targetPe} set={setTargetPe} min={10} max={35} step={0.5} fmt={(v) => v.toFixed(1)} />
        </div>
        <p className="mt-6 text-[12px] leading-relaxed text-white/35">
          Forward PE {out.fwdPe.toFixed(2)}. Return = EPS growth + dividend yield + (target PE ÷ forward PE)^(1/10) − 1. An illustration of the original model, not a forecast.
        </p>
      </div>
    </div>
  );
}
