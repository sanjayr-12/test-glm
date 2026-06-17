"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";

const HelmetCanvas = dynamic(() => import("./HelmetCanvas"), {
  ssr: false,
});

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const line: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const layerFade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: EASE } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Normalized pointer position (-0.5 .. 0.5), smoothed with springs
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 50, damping: 18, mass: 0.5 });

  // Layer 1 — background "44": slowest, drifts with the scene
  const bgX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-20, 20]);

  // Layer 2 — 3D helmet canvas: fastest, moves opposite for depth
  const helmetX = useTransform(sx, [-0.5, 0.5], [45, -45]);
  const helmetY = useTransform(sy, [-0.5, 0.5], [28, -28]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      initial="hidden"
      animate="show"
      className="relative min-h-screen overflow-hidden px-6 pb-10 pt-28 sm:px-10 md:px-16"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="glow-red absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#08080a_85%)]" />
      </div>

      {/* Layer 1 — background typography (slowest parallax) */}
      <motion.div
        variants={layerFade}
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <span className="select-none font-display text-[44vw] font-bold leading-none text-white/[0.02] md:text-[34vw]">
          44
        </span>
      </motion.div>

      {/* Layer 2 — 3D helmet canvas (fastest parallax) */}
      <motion.div
        variants={layerFade}
        style={{ x: helmetX, y: helmetY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <HelmetCanvas />
      </motion.div>

      {/* Layer 3 — editorial text content */}
      <motion.div
        variants={container}
        className="relative z-20 flex min-h-[calc(100vh-7rem)] flex-col justify-between"
      >
        <motion.div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted">
          <motion.span variants={line}>Scuderia Ferrari</motion.span>
          <motion.span variants={line} className="hidden sm:inline">
            2026 Season
          </motion.span>
        </motion.div>

        <div className="max-w-5xl">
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
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        variants={line}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-faint md:flex"
      >
        <span>Scroll</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-red to-transparent" />
      </motion.div>
    </motion.section>
  );
}
