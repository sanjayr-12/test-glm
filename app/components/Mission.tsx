import { Reveal } from "./Reveal";

export default function Mission() {
  return (
    <section
      id="mission"
      className="relative overflow-hidden px-6 py-32 sm:px-10 md:px-16 md:py-48"
    >
      <div className="glow-red pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2" />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-red">
            Mission 44
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <blockquote className="tracking-luxe font-display text-3xl font-medium leading-[1.15] sm:text-4xl md:text-5xl">
            “Winning on the track is only the beginning. The real race is for a
            <span className="text-red"> fairer future</span> — for every young
            person given the chance to succeed.”
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center gap-6">
            <p className="text-sm uppercase tracking-[0.2em] text-muted">
              Lewis Hamilton — Founder
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-3 text-xs uppercase tracking-[0.2em] text-fg transition-all duration-500 hover:border-red hover:bg-red hover:text-white"
            >
              Discover Mission 44
              <span className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
