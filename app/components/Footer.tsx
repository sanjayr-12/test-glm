import { Reveal } from "./Reveal";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16 sm:px-10 md:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div>
              <div className="font-display text-3xl font-bold tracking-tight">
                LH<span className="text-red">.</span>
              </div>
              <p className="mt-3 max-w-xs text-sm text-muted">
                Champion. Founder. Visionary. Always pushing forward.
              </p>
            </div>

            <div className="flex flex-col gap-2 text-sm text-muted">
              <a href="#career" className="transition-colors hover:text-fg">
                Career
              </a>
              <a href="#ventures" className="transition-colors hover:text-fg">
                Ventures
              </a>
              <a href="#mission" className="transition-colors hover:text-fg">
                Mission 44
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-faint sm:flex-row sm:items-center">
          <p>© 2026 Lewis Hamilton. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Still. We Rise.</p>
        </div>
      </div>
    </footer>
  );
}
