export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-between px-6 pb-10 pt-32 md:px-10 md:pb-14 md:pt-40">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="label">Open to new roles</span>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-12">
        <h1 className="font-sans text-giant font-medium text-bone">
          <span className="block">Avi</span>
          <span className="block">Ben-Abram<span className="text-signal">.</span></span>
        </h1>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <p className="md:col-span-5 max-w-readable text-lg leading-relaxed text-bone/90 md:text-xl">
            Foundation-scale IT systems administrator. Home-lab operator. Music producer.
            I run identity, endpoint, and network operations for a Baltimore philanthropy,
            and I build and run <a href="/convergence" className="text-signal underline underline-offset-4 hover:text-bone">Convergence</a>, a live collaborative music studio.
          </p>

          <div className="md:col-span-4 md:col-start-9 flex flex-col gap-2">
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">Based</span>
              <span className="font-mono text-xs text-bone">Baltimore, MD</span>
            </div>
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">Current</span>
              <span className="font-mono text-xs text-bone">Annie E. Casey Foundation</span>
            </div>
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">Certs</span>
              <span className="font-mono text-xs text-bone">Sec+ · A+ · AZ-900*</span>
            </div>
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">Studio</span>
              <span className="font-mono text-xs text-bone">Ableton · FL · S1 · Logic · Reaper</span>
            </div>
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">Music</span>
              <a
                href="https://imavious.org"
                target="_blank"
                rel="noreferrer"
                className="group -my-2 inline-flex items-center gap-1.5 py-2 font-mono text-xs text-signal hover:text-bone transition-colors"
              >
                <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                  imavious.org
                </span>
                <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            </div>
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">GitHub</span>
              <a
                href="https://github.com/AviouslyAvi"
                target="_blank"
                rel="noreferrer"
                className="group -my-2 inline-flex items-center gap-1.5 py-2 font-mono text-xs text-signal hover:text-bone transition-colors"
              >
                <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                  @AviouslyAvi
                </span>
                <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
