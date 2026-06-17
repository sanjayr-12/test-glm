"use client";

import { motion, type Variants } from "motion/react";
import { Reveal, EASE } from "./Reveal";
import { ventures, type Venture } from "@/app/lib/content";

const cardVariants: Variants = {
  rest: { y: 0 },
  hover: {
    y: -8,
    transition: { duration: 0.5, ease: EASE },
  },
};

const washVariants: Variants = {
  rest: { scaleY: 0 },
  hover: {
    scaleY: 1,
    transition: { duration: 0.55, ease: EASE },
  },
};

const metricVariants: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.08,
    transition: { duration: 0.5, ease: EASE },
  },
};

const arrowVariants: Variants = {
  rest: { opacity: 0, x: -10 },
  hover: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

function VentureCard({ venture, index }: { venture: Venture; index: number }) {
  return (
    <Reveal delay={index * 0.1} className="h-full">
      <motion.article
        initial="rest"
        animate="rest"
        whileHover="hover"
        variants={cardVariants}
        className="group relative flex h-full min-h-[30rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-surface p-8 transition-colors duration-500 hover:border-red/40"
      >
        {/* Expanding red wash */}
        <motion.div
          variants={washVariants}
          className="absolute inset-0 origin-bottom bg-gradient-to-t from-red-deep via-red to-red/70"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.25em] text-muted transition-colors duration-500 group-hover:text-white/80">
            <span>{venture.category}</span>
            <span>{venture.year}</span>
          </div>
          <h3 className="mt-10 font-display text-4xl font-bold tracking-tight transition-colors duration-500 group-hover:text-white">
            {venture.name}
          </h3>
          <p className="mt-3 text-sm text-muted transition-colors duration-500 group-hover:text-white/85">
            {venture.tagline}
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-faint transition-colors duration-500 group-hover:text-white/70">
            {venture.description}
          </p>
        </div>

        <div className="relative z-10 mt-10 flex items-end justify-between">
          <div>
            <motion.div
              variants={metricVariants}
              className="font-display text-5xl font-bold tracking-tight text-fg transition-colors duration-500 group-hover:text-white"
            >
              {venture.metric}
            </motion.div>
            <div className="mt-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors duration-500 group-hover:text-white/70">
              {venture.metricLabel}
            </div>
          </div>
          <motion.div
            variants={arrowVariants}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white"
            aria-hidden
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Ventures() {
  return (
    <section
      id="ventures"
      className="relative overflow-hidden px-6 py-28 sm:px-10 md:px-16 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-red">
                Beyond the Grid
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="tracking-luxe font-display text-5xl font-bold leading-[0.95] sm:text-6xl md:text-7xl">
                Ventures
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted">
              A portfolio built on purpose — investing in people, the planet,
              and the culture that moves the world forward.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ventures.map((venture, i) => (
            <VentureCard key={venture.id} venture={venture} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
