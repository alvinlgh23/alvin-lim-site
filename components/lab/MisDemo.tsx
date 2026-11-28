"use client";

import { useState } from "react";

export const MIS_URL = "https://chainstox.alvin-lim.com";

/* The live Market Intelligence System, framed as an app window inside the site.
   A screenshot stands in until the visitor asks for the real thing, so the page stays light.
   On phones the full app opens in a new tab instead — a desktop terminal in a 390px frame helps no one. */
export function MisDemo({ height = "min(78vh, 820px)" }: { height?: string }) {
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[320px] w-[80%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_70%)]"
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0B0C] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="ml-3 hidden truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[12px] text-white/55 sm:block">
            chainstox.alvin-lim.com
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-0.5 text-[12px] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2A8]" />
            live
          </span>
          <a
            href={MIS_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white/[0.07] px-3 py-1 text-[12px] text-white/80 transition hover:bg-white/[0.14] hover:text-white"
          >
            Open full app ↗
          </a>
        </div>

        <div className="relative" style={{ height }}>
          {live ? (
            <>
              {!loaded ? (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-white/45">Loading the live terminal…</div>
              ) : null}
              <iframe
                src={MIS_URL}
                title="Chainstox Market Intelligence System — live"
                onLoad={() => setLoaded(true)}
                className="absolute inset-0 h-full w-full bg-black"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </>
          ) : (
            <>
              <img
                src="/photos/lab/mis-today.webp"
                alt="The Market Intelligence System's Today screen: the market regime in one line, and watchlist companies where price and business disagree"
                className="absolute inset-0 h-full w-full object-cover object-top opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-8 text-center">
                <button
                  type="button"
                  onClick={() => setLive(true)}
                  className="hidden items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black shadow-[0_0_40px_rgba(255,255,255,0.25)] transition hover:bg-white/90 md:inline-flex"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <path d="M7 5v14l12-7z" fill="currentColor" />
                  </svg>
                  Try the live terminal here
                </button>
                <a
                  href={MIS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black md:hidden"
                >
                  Open the live terminal ↗
                </a>
                <p className="text-[13px] text-white/55">The real terminal, running on live data.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
