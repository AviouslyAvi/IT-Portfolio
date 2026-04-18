const tags = [
  "Okta + SSO/SAML",
  "Cisco Meraki",
  "Cisco Umbrella",
  "Mosyle MDM",
  "ManageEngine",
  "Active Directory",
  "M365 Tenant Admin",
  "Windows Imaging",
  "PowerShell",
  "Zoom Rooms AV",
  "Proxmox",
  "Docker",
  "Ubiquiti",
  "Pfsense",
  "Ableton Live",
  "FL Studio",
  "Studio One",
];

export function Identity() {
  return (
    <section className="border-t border-char px-6 py-16 md:px-10 md:py-24">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-3">
          <div className="label">§ 01 / Identity</div>
        </div>
        <div className="md:col-span-9">
          <p className="max-w-readable text-2xl font-medium leading-tight text-bone md:text-3xl">
            Identity-first operator. Root-cause depth, not ticket-closer reflex.
            4+ years on mixed-OS fleets — one Baltimore foundation, four AmLaw firms.
            Music producer off the clock.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-2 gap-y-2">
            {tags.map((t) => (
              <span
                key={t}
                className="border border-char px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-bone/80 transition-colors hover:border-signal hover:text-signal"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
