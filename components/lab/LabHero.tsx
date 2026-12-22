import Link from "next/link";
import { MarketField } from "@/components/lab/MarketField";

/* The entrance is plain CSS (.rise-in), so the text is on screen without waiting for any script. */
export function LabHero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-24 pt-28">
      <div className="absolute inset-0">
        <MarketField />
        {/* Keep the type readable: darken the centre, fade the field into the page */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_42%,rgba(0,0,0,0.85),rgba(0,0,0,0.25)_70%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div style={{ animationDelay: "0.1s" }} className="rise-in">
          <Link
            href="#mis"
            className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-2 text-sm text-white/85 backdrop-blur-md transition hover:border-white/25"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7EE2A8]/15 px-2.5 py-0.5 text-xs font-medium text-[#7EE2A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2A8]" />
              Live
            </span>
            Market Intelligence System
            <span className="text-quiet">now open</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.08] transition group-hover:bg-white/[0.16]">↗</span>
          </Link>
        </div>

        <h1
          style={{ animationDelay: "0.25s" }}
          className="rise-in mt-9 text-[2.9rem] font-medium leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl md:text-[5.5rem]"
        >
          Research systems
          <br />
          for reading{" "}
          <span className="relative inline-block">
            markets
            <span
              aria-hidden="true"
              style={{ animationDelay: "1s" }}
              className="draw-in absolute -bottom-1 left-0 right-0 h-[3px] origin-left rounded-full bg-white/70 md:-bottom-2"
            />
          </span>
          .
        </h1>

        <p
          style={{ animationDelay: "0.45s" }}
          className="rise-in mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/65 md:text-xl"
        >
          US equities, the Singapore dollar and Korea&apos;s exports.
          <br className="hidden sm:block" /> Three systems, all running on real data.
        </p>

        <div
          style={{ animationDelay: "0.6s" }}
          className="rise-in mt-11 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#mis"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-black transition hover:bg-white/90"
          >
            Meet the flagship
            <span className="transition group-hover:translate-x-0.5">›</span>
          </a>
          <a
            href="#live"
            className="inline-flex items-center rounded-full bg-white/[0.08] px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition hover:bg-white/[0.14]"
          >
            See the models running
          </a>
        </div>
      </div>
    </section>
  );
}
