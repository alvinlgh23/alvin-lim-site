"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const ROUTES = [
  { label: "For recruiters", href: "#glance" },
  { label: "For research", href: "#work" },
  { label: "For everyone else", href: "#life" }
];


/* The mark's line is nine points at fixed x. Every frame keeps all nine, so the path morphs
   point for point. Fixed numbers, not Math.random(), so the server and client render the same. */
const XS = [22, 28, 35, 42, 49, 56, 63, 70, 78];

/* The clean rising line through (22,68) (42,48) (56,y56) (78,y78), as nine y values. */
function cleanYs(y56: number, y78: number) {
  return XS.map((x) => {
    if (x <= 42) return 68 - (x - 22);
    if (x <= 56) return 48 + ((y56 - 48) * (x - 42)) / 14;
    return y56 + ((y78 - y56) * (x - 56)) / 22;
  });
}

function path(ys: number[]) {
  return XS.map((x, i) => `${i ? "L" : "M"}${x} ${Math.round(ys[i] * 10) / 10}`).join(" ");
}

const CLEAN_YS = cleanYs(60, 34);
const CLEAN = path(CLEAN_YS);

/* Messy: wild at first, calming as it goes, then the clean line. */
const CHAOS = [
  [58, 30, 74, 40, 70, 26, 66, 38, 60],
  [40, 72, 34, 66, 30, 70, 42, 24, 72],
  [64, 44, 58, 30, 62, 50, 34, 56, 46],
  [70, 56, 60, 44, 58, 56, 54, 46, 38]
];
const CHAOS_TIMES = [0, 0.18, 0.36, 0.55, 1];

/* Live: once settled, the tail drifts like a feed. */
const DRIFT = [CLEAN_YS, cleanYs(57, 30), cleanYs(62, 37), cleanYs(59, 32)];

/* A black mark lit from behind — the site's own sign: a rising line inside a rounded square. */
function GlowMark() {
  const reduced = useReducedMotion();
  const [live, setLive] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rx = useTransform(sy, [-1, 1], [10, -10]);
  const ry = useTransform(sx, [-1, 1], [-14, 14]);

  return (
    <div
      className="relative flex h-[clamp(160px,calc(100svh-500px),270px)] w-[clamp(160px,calc(100svh-500px),270px)] items-center justify-center [perspective:900px] sm:h-[300px] sm:w-[300px] md:h-[420px] md:w-[420px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.55),rgba(255,255,255,0.12)_40%,transparent_70%)] blur-2xl"
        animate={{ opacity: [0.75, 1, 0.75], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        className="relative h-[46%] w-[46%] rounded-[22%] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.35),0_0_40px_6px_rgba(255,255,255,0.35),0_0_120px_30px_rgba(255,255,255,0.18)]"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {/* The headline, acted out: a jittery scribble (messy) settles into the clean rising
              line (a system), which then keeps ticking like a live feed. Purely visual. */}
          <motion.path
            fill="none"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduced ? 1 : 0, d: reduced ? CLEAN : path(CHAOS[0]) }}
            animate={
              live
                ? { pathLength: 1, d: DRIFT.map(path) }
                : { pathLength: 1, d: reduced ? CLEAN : [...CHAOS.map(path), CLEAN] }
            }
            transition={
              live
                ? { d: { duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } }
                : {
                    pathLength: { delay: 0.5, duration: 0.5, ease: "easeOut" },
                    d: { delay: 0.5, duration: 2.2, times: CHAOS_TIMES, ease: "easeInOut" }
                  }
            }
            onAnimationComplete={() => {
              if (!live && !reduced) setLive(true);
            }}
          />
          <motion.circle
            r={4.5}
            fill="white"
            cx={78}
            initial={{ scale: 0, cy: CLEAN_YS[8] }}
            animate={{ scale: live || reduced ? 1 : 0, cy: live ? DRIFT.map((ys) => ys[8]) : CLEAN_YS[8] }}
            transition={
              live
                ? { scale: { duration: 0.3 }, cy: { duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } }
                : { duration: 0 }
            }
          />
          {live ? (
            <motion.circle
              fill="none"
              stroke="white"
              strokeWidth={1.5}
              cx={78}
              initial={{ opacity: 0, r: 4.5, cy: CLEAN_YS[8] }}
              animate={{ opacity: [0, 0.8, 0], r: [4.5, 4.5, 13], cy: DRIFT.map((ys) => ys[8]) }}
              transition={{
                opacity: { duration: 1.8, repeat: Infinity, ease: "easeOut" },
                r: { duration: 1.8, repeat: Infinity, ease: "easeOut" },
                cy: { duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
              }}
            />
          ) : null}
        </svg>
      </motion.div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section data-shortcut="Top" className="relative mx-auto grid min-h-[calc(100svh-64px)] max-w-[1240px] items-center gap-4 px-5 pb-16 pt-6 sm:gap-10 sm:pt-10 md:px-8 lg:grid-cols-[1.45fr_0.9fr_0.6fr] lg:gap-6">
      <div className="order-2 lg:order-1">
        <p style={{ animationDelay: "0.1s" }} className="rise-in text-[15px] text-white/50">
          Alvin Lim · Economics, Universiti Malaya
        </p>
        <h1
          style={{ animationDelay: "0.2s" }}
          className="rise-in mt-5 text-[2.75rem] font-medium leading-[1.05] tracking-[-0.035em] text-[#F7F8F8] sm:text-[3.5rem] lg:text-[4.2rem]"
        >
          I turn messy things into systems.
        </h1>
        <p style={{ animationDelay: "0.28s" }} className="rise-in mt-5 text-[19px] text-white/55 sm:text-[21px]">
          Markets are where I started.
        </p>
        <p style={{ animationDelay: "0.32s" }} className="rise-in mt-4">
          <Link href="/contact" className="inline-flex items-start gap-2.5 text-[15px] leading-snug text-[#F7F8F8]/85 transition hover:text-white sm:text-[16px]">
            <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7EE2A8]" />
            <span>I&apos;m looking for a macro, FX or equity research internship →</span>
          </Link>
        </p>
        <div style={{ animationDelay: "0.35s" }} className="rise-in mt-7 flex flex-wrap gap-3 sm:mt-9">
          <a
            href="/cv/Alvin-Lim-CV.pdf"
            download="Alvin-Lim-CV.pdf"
            className="rounded-full bg-[#F7F8F8] px-6 py-3 text-[16px] font-medium text-[#08090A] transition hover:bg-white"
          >
            Download CV
          </a>
          <a
            href="#work"
            className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-[16px] text-[#F7F8F8] transition hover:border-white/30 hover:bg-white/[0.07]"
          >
            See my work
          </a>
        </div>
      </div>

      <div style={{ animationDelay: "0.15s" }} className="rise-in order-1 flex justify-center lg:order-2">
        <GlowMark />
      </div>

      <ul style={{ animationDelay: "0.45s" }} className="rise-in order-3 hidden space-y-4 lg:block">
        {ROUTES.map((r) => (
          <li key={r.href}>
            <a href={r.href} className="group inline-flex items-center gap-2 text-[17px] text-[#F7F8F8]/85 transition hover:text-white">
              {r.label}
              <span className="text-white/35 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
