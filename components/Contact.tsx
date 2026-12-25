export function Contact() {
  return (
    <section id="contact" className="border-t border-char px-6 py-20 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        <div className="label md:col-span-3">§ 04 / Signal</div>
        <div className="md:col-span-9">
          <h2 className="font-sans text-display font-medium leading-[0.95] text-bone">
            <span className="block">Reach</span>
            <span className="block text-signal">out.</span>
          </h2>
          <p className="mt-8 max-w-readable text-lg text-bone/85 md:text-xl">
            Open to IT engagements at foundation or mid-firm scale —
            identity + endpoint rollouts, network deployments, boardroom AV, Windows imaging.
            Also offering audio mixing, sound design, and music production lessons.
            Happy to talk DAWs or home-lab setups too.
          </p>

          <a
            href="mailto:avious@avious.co?subject=Hello%20from%20it.imavious.org"
            className="group mt-12 flex flex-col gap-3 border-t-2 border-signal bg-char/30 p-8 transition-colors hover:bg-char/60 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-col gap-1">
              <span className="label text-signal">Open to new roles</span>
              <span className="font-sans text-2xl font-medium text-bone md:text-3xl">
                Start a conversation →
              </span>
              <span className="font-mono text-sm text-ash">avious@avious.co</span>
            </div>
            <span className="label hidden md:block">Click to email</span>
          </a>

          <div className="mt-8 grid grid-cols-1 gap-px bg-char md:grid-cols-2">
            <a
              href="https://github.com/AviouslyAvi"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-2 bg-ink p-5 transition-colors hover:bg-char"
            >
              <span className="label group-hover:text-signal">GitHub</span>
              <span className="font-mono text-sm text-bone">@AviouslyAvi ↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/abenabram/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-2 bg-ink p-5 transition-colors hover:bg-char"
            >
              <span className="label group-hover:text-signal">LinkedIn</span>
              <span className="font-mono text-sm text-bone">Avi Ben-Abram ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
