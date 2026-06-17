"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "motion/react";

const HelmetCanvas = dynamic(() => import("./HelmetCanvas"), {
  ssr: false,
  loading: () => null,
});

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const line: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pb-10 pt-28 sm:px-10 md:px-16"
    >
      {/* Ambient glows behind the helmet */}
      <div className="pointer-events-none absolute inset-0">
        <div className="glow-red absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#08080a_85%)]" />
      </div>

      {/* 3D helmet */}
      <HelmetCanvas />

      {/* Faint 44 watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="select-none font-display text-[42vw] font-bold leading-none text-white/[0.015] md:text-[34vw]">
          44
        </span>
      </div>

      {/* Top kicker */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted"
      >
        <motion.span variants={line}>Scuderia Ferrari</motion.span>
        <motion.span variants={line} className="hidden sm:inline">
          2026 Season
        </motion.span>
      </motion.div>

      {/* Bottom headline */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl"
      >
        <motion.h1
          variants={line}
          className="tracking-luxe font-display text-[15vw] font-bold leading-[0.85] sm:text-[12vw] md:text-[9rem]"
        >
          LEWIS
          <br />
          <span className="text-red">HAMILTON</span>
        </motion.h1>

        <motion.div
          variants={line}
          className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Seven-time Formula 1 World Champion. A new chapter in red —
            chasing an unprecedented eighth title with Scuderia Ferrari.
          </p>
          <a
            href="#career"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-fg transition-colors hover:text-red"
          >
            Explore the journey
            <span className="inline-block h-px w-10 bg-red transition-all duration-500 group-hover:w-16" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-faint md:flex"
      >
        <span>Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-red to-transparent" />
      </motion.div>
    </section>
  );
}
