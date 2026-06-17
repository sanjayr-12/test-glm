import { Reveal, Parallax } from "./Reveal";
import { careerStats, wins2026 } from "@/app/lib/content";

export default function Career() {
  return (
    <section id="career" className="relative overflow-hidden px-6 py-28 sm:px-10 md:px-16 md:py-40">
      <Parallax
        speed={50}
        className="pointer-events-none absolute -right-10 top-10 select-none"
      >
        <span className="font-display text-[28vw] font-bold leading-none text-white/[0.02]">
          2026
        </span>
      </Parallax>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-red">
              The 2026 Season
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="tracking-luxe font-display text-5xl font-bold leading-[0.95] sm:text-6xl md:text-7xl">
              A year written
              <br />
              in <span className="text-red">red.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
              The move to Maranello reignited a legacy. Six victories in the
              2026 campaign — each one a statement that the pursuit of an
              eighth world title is alive and relentless.
            </p>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] md:grid-cols-4">
          {careerStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="bg-bg/40 p-8">
                <div className="font-display text-5xl font-bold tracking-tight md:text-6xl">
                  {stat.value}
                </div>
                <div className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Wins list */}
        <div className="mt-24">
          <Reveal>
            <h3 className="mb-2 text-xs uppercase tracking-[0.3em] text-faint">
              Race Wins — 2026
            </h3>
          </Reveal>

          {wins2026.map((win, i) => (
            <Reveal key={win.round} delay={i * 0.06}>
              <div className="group grid grid-cols-12 items-baseline gap-4 border-t border-white/10 py-8 transition-colors duration-500 hover:bg-white/[0.015]">
                <div className="col-span-2 font-display text-3xl font-bold text-red/80 transition-colors duration-500 group-hover:text-red md:text-4xl">
                  {String(win.round).padStart(2, "0")}
                </div>
                <div className="col-span-10 md:col-span-4">
                  <h4 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                    {win.grandPrix}
                  </h4>
                  <p className="mt-1 text-sm text-faint">{win.circuit}</p>
                </div>
                <div className="col-span-6 md:col-span-2 text-xs uppercase tracking-[0.2em] text-muted">
                  {win.date}
                </div>
                <p className="col-span-12 text-sm leading-relaxed text-muted md:col-span-4">
                  {win.highlight}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
