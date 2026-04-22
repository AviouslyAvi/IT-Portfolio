type Project = {
  index: string;
  title: string;
  role: string;
  year: string;
  scale: string;
  body: string;
  tech: string[];
  featured?: boolean;
  links?: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    index: "001",
    title: "Premonition — Forward-Pulling Reverb",
    role: "Designer / Builder",
    year: "2026",
    scale: "VST3 · AU · CLAP",
    body:
      "A reverb that reaches into the future — generating pre-impact swells that lead into a sound instead of trailing it. Built on iPlug2, C++ DSP, cross-platform across macOS (Universal) and Windows. Shapes anticipation, tension, and emotional momentum before the moment lands.",
    tech: ["iPlug2", "C++ DSP", "VST3 / AU / CLAP", "macOS / Windows"],
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/AviouslyAvi/premonition" }],
  },
  {
    index: "002",
    title: "Cisco Umbrella Fleet Rollout",
    role: "Co-Lead",
    year: "2025",
    scale: "~100–300 endpoints",
    body:
      "Co-led DNS-layer security rollout across mixed macOS + Windows fleet at a Baltimore foundation. Packaged Mac via Mosyle, Windows via ManageEngine / Zoho Desktop Central. Zero business disruption through cutover.",
    tech: ["Cisco Umbrella", "Mosyle", "ManageEngine", "Change Mgmt"],
  },
  {
    index: "003",
    title: "Firm-Wide Zoom Outage — IPv6 Root Cause",
    role: "Lead Diagnostician",
    year: "2025",
    scale: "Foundation-wide",
    body:
      "Diagnosed a firm-wide Zoom failure as an IPv6 network-layer issue through cross-endpoint reproduction. Partnered on a scripted remediation via ManageEngine that restored reliable Zoom across the fleet. The depth that separates a sysadmin from a ticket-closer.",
    tech: ["IPv6", "Network Forensics", "ManageEngine", "PowerShell"],
  },
  {
    index: "004",
    title: "Segmented Ubiquiti Network — Client Site",
    role: "Lead",
    year: "2025",
    scale: "Multi-VLAN client site",
    body:
      "Designed and deployed a segmented Ubiquiti network — Gateway, Router, Switch, wall-mounted APs, three isolated VLANs, IoT camera integration, and traffic shaping. Stood up three conference-room endpoints on Zoom Rooms / Teams / Google Meet alongside. Under ongoing remote management.",
    tech: ["Ubiquiti", "VLAN", "Traffic Shaping", "IoT Isolation"],
  },
  {
    index: "005",
    title: "Windows Imaging Pipeline",
    role: "Pipeline Owner",
    year: "2025",
    scale: "Full lifecycle",
    body:
      "Own the Windows imaging pipeline built on OSDImageCreator and Zoho Desktop Central — provisioning, refresh, wipe, re-image. End-to-end endpoint lifecycle for the foundation's Windows fleet.",
    tech: ["OSDImageCreator", "Zoho Desktop Central", "PowerShell", "Batch"],
  },
  {
    index: "006",
    title: "Proxmox Home Cluster",
    role: "Operator",
    year: "Ongoing",
    scale: "Multi-VM infra",
    body:
      "Personal Proxmox cluster running Docker + Portainer, self-hosted VPN, Pfsense router, PiHole, Cloudflare-fronted services, and GPU-passthrough Windows / macOS VMs. Self-hosting as a continuous education in infrastructure.",
    tech: ["Proxmox", "Docker", "Pfsense", "PiHole", "Cloudflare"],
  },
  {
    index: "007",
    title: "ChainHost — VST3 Effect Plugin",
    role: "Designer",
    year: "Ongoing",
    scale: "Ships on macOS",
    body:
      "Designed and shipped ChainHost — a VST3 effect plugin with parallel processing chains, MIDI-learnable macro knobs, tempo-synced LFOs, and a preset system. Distributed as VST3 and standalone on macOS.",
    tech: ["VST3", "Standalone", "MIDI", "macOS"],
  },
];

export function Work() {
  return (
    <section id="work" className="border-t border-char px-6 py-16 md:px-10 md:py-24">
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="label md:col-span-3">§ 02 / Selected Work</div>
        <h2 className="font-sans text-display font-medium leading-[0.95] text-bone md:col-span-9">
          <span className="block">Operations,</span>
          <span className="block text-ash">infrastructure, and signal.</span>
        </h2>
      </div>

      <ul className="divide-y divide-char border-y border-char">
        {projects.map((p) => (
          <li key={p.index} className={p.featured ? "relative border-t-2 border-t-signal" : undefined}>
            {p.featured && (
              <span className="absolute left-0 top-3 label text-signal">★ Featured</span>
            )}
            <article className="group grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-6 md:py-10">
              <div className="flex items-baseline gap-3 md:col-span-3">
                <span className={`font-mono text-[11px] tracking-wider ${p.featured ? "text-signal" : "text-ash"}`}>{p.index}</span>
                <span className="label">{p.year}</span>
              </div>

              <div className="md:col-span-6">
                <h3 className={`font-sans font-medium leading-tight text-bone transition-colors group-hover:text-signal ${p.featured ? "text-3xl md:text-[34px]" : "text-2xl md:text-3xl"}`}>
                  {p.title}
                </h3>
                <p className="mt-3 max-w-readable text-[15px] leading-[1.6] text-bone/80 md:text-[17px]">
                  {p.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-ash">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {p.links && p.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-wider">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-bone underline underline-offset-4 transition-colors hover:text-signal"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 md:col-span-3 md:items-end md:text-right">
                <span className="label">Role</span>
                <span className="font-mono text-xs text-bone">{p.role}</span>
                <span className="label mt-2">Scale</span>
                <span className="font-mono text-xs text-bone">{p.scale}</span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
