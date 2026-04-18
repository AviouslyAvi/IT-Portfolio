export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-between px-6 pb-10 pt-32 md:px-10 md:pb-14 md:pt-40">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="label">Available for consulting / Q2 2026</span>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-12">
        <h1 className="font-sans text-giant font-medium text-bone">
          Avi
          <br />
          Ben-Abram<span className="text-signal">.</span>
        </h1>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <p className="md:col-span-5 max-w-readable text-lg leading-relaxed text-bone/90 md:text-xl">
            Foundation-scale IT systems administrator. Music producer. Home-lab operator.
            I run identity, endpoint, and network operations for a Baltimore philanthropy —
            and spend my off-hours in Ableton, Logic, and a Proxmox cluster.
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
              <span className="font-mono text-xs text-bone">Ableton · Logic · FL · S1 · Reaper</span>
            </div>
            <div className="flex justify-between border-t border-char pt-3">
              <span className="label">GitHub</span>
              <a
                href="https://github.com/AviouslyAvi"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-bone hover:text-signal transition-colors"
              >
                @AviouslyAvi ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
