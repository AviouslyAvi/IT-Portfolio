export function Contact() {
  return (
    <section id="contact" className="border-t border-char px-6 py-20 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        <div className="label md:col-span-3">§ 04 / Signal</div>
        <div className="md:col-span-9">
          <h2 className="font-sans text-display font-medium leading-[0.95] text-bone">
            Got a fleet
            <br />
            <span className="text-signal">in need of a closer?</span>
          </h2>
          <p className="mt-8 max-w-readable text-lg text-bone/85 md:text-xl">
            Lumora IT takes on identity, endpoint, network, and AV projects —
            from single-site Ubiquiti deployments to multi-tenant Okta onboarding.
            Board-room AV and white-glove executive support available.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-px bg-char md:grid-cols-3">
            <a
              href="mailto:admin@lumorait.com"
              className="group flex flex-col gap-2 bg-ink p-6 transition-colors hover:bg-char"
            >
              <span className="label group-hover:text-signal">Consulting</span>
              <span className="font-mono text-sm text-bone">admin@lumorait.com</span>
            </a>
            <a
              href="mailto:abenabram613@gmail.com"
              className="group flex flex-col gap-2 bg-ink p-6 transition-colors hover:bg-char"
            >
              <span className="label group-hover:text-signal">Direct</span>
              <span className="font-mono text-sm text-bone">abenabram613@gmail.com</span>
            </a>
            <a
              href="https://github.com/AviouslyAvi"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-2 bg-ink p-6 transition-colors hover:bg-char"
            >
              <span className="label group-hover:text-signal">GitHub</span>
              <span className="font-mono text-sm text-bone">AviouslyAvi</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
