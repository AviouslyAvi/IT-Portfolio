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
    title: "Cisco Umbrella Fleet Rollout",
    role: "Co-Lead",
    year: "2025",
    scale: "~100–300 endpoints",
    body:
      "Co-led DNS-layer security rollout across mixed macOS + Windows fleet at a Baltimore foundation. Packaged Mac via Mosyle, Windows via ManageEngine / Zoho Desktop Central. Zero business disruption through cutover.",
    tech: ["Cisco Umbrella", "Mosyle", "ManageEngine", "Change Mgmt"],
    featured: true,
  },
  {
    index: "002",
    title: "Firm-Wide Zoom Outage — IPv6 Root Cause",
    role: "Lead Diagnostician",
    year: "2025",
    scale: "Foundation-wide",
    body:
      "Diagnosed a firm-wide Zoom failure as an IPv6 network-layer issue through cross-endpoint reproduction. Partnered on a scripted remediation via ManageEngine that restored reliable Zoom across the fleet. The depth that separates a sysadmin from a ticket-closer.",
    tech: ["IPv6", "Network Forensics", "ManageEngine", "PowerShell"],
  },
  {
    index: "003",
    title: "Segmented Ubiquiti Network — Client Site",
    role: "Lead",
    year: "2025",
    scale: "Multi-VLAN client site",
    body:
      "Designed and deployed a segmented Ubiquiti network — Gateway, Router, Switch, wall-mounted APs, three isolated VLANs, IoT camera integration, and traffic shaping. Stood up three conference-room endpoints on Zoom Rooms / Teams / Google Meet alongside. Under ongoing remote management.",
    tech: ["Ubiquiti", "VLAN", "Traffic Shaping", "IoT Isolation"],
  },
  {
    index: "004",
    title: "Windows Imaging Pipeline",
    role: "Pipeline Owner",
    year: "2025",
    scale: "Full lifecycle",
    body:
      "Own the Windows imaging pipeline built on OSDImageCreator and Zoho Desktop Central — provisioning, refresh, wipe, re-image. End-to-end endpoint lifecycle for the foundation's Windows fleet.",
    tech: ["OSDImageCreator", "Zoho Desktop Central", "PowerShell", "Batch"],
  },
  {
    index: "005",
    title: "Proxmox Home Cluster",
    role: "Operator",
    year: "Ongoing",
    scale: "Multi-VM infra",
    body:
      "Personal Proxmox cluster running Docker + Portainer, self-hosted VPN, Pfsense router, PiHole, Cloudflare-fronted services, and GPU-passthrough Windows / macOS VMs. Self-hosting as a continuous education in infrastructure.",
    tech: ["Proxmox", "Docker", "Pfsense", "PiHole", "Cloudflare"],
  },
  {
    index: "006",
    title: "Watch-Party — Cloudflare Worker Relay",
    role: "Designer / Builder",
    year: "2026",
    scale: "Serverless · Multi-user",
    body:
      "Teleparty-style synchronized watch party for any site with a video player. Chrome MV3 extension on the client, Cloudflare Worker + Durable Object relay on the backend. Play/pause/seek sync, admin-controlled playback, 128-bit room IDs with optional passphrase, in-app update banner. Serverless edge deploy — no servers to babysit.",
    tech: ["Cloudflare Workers", "Durable Objects", "Chrome MV3", "TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/AviouslyAvi/Watch-Party" }],
  },
  {
    index: "007",
    title: "Avious Claude Commands — Plugin Framework",
    role: "Author / Maintainer",
    year: "2026",
    scale: "Personal automation",
    body:
      "Consolidated Claude Code plugin shipping slash commands, skills, and hooks for prompt engineering, transcript capture, workspace routing, and brand-voice polish. Python under the hood, distributed via Claude's plugin marketplace. The automation layer I use daily on top of every IT and music project in this portfolio.",
    tech: ["Python", "Claude Code Plugins", "Hooks", "Slash Commands"],
    links: [{ label: "GitHub", href: "https://github.com/AviouslyAvi/Avious-Claude-Commands" }],
  },
  {
    index: "008",
    title: "Audio engineering — Premonition & ChainHost",
    role: "Designer / Builder",
    year: "2026",
    scale: "VST3 · AU · CLAP",
    body:
      "Two shipped audio plugins, off the clock. Premonition — a forward-pulling reverb that generates pre-impact swells leading into a sound. ChainHost — a VST3 effect host with parallel processing chains, MIDI-learnable macros, tempo-synced LFOs, preset system. iPlug2 / JUCE, C++ DSP, cross-platform macOS + Windows.",
    tech: ["iPlug2 / JUCE", "C++ DSP", "VST3 / AU / CLAP", "macOS / Windows"],
    links: [
      { label: "Premonition", href: "https://github.com/AviouslyAvi/Premonition-VST" },
      { label: "ChainHost", href: "https://github.com/AviouslyAvi/ChainHost-VST" },
    ],
  },
];

export function Work() {
  return (
    <section id="work" className="border-t border-char px-6 py-16 md:px-10 md:py-24">
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="label md:col-span-3">§ 02 / Selected Work</div>
        <h2 className="font-sans text-display font-medium leading-[0.95] text-bone md:col-span-9">
          <span className="block">Identity, endpoint, and cloud —</span>
          <span className="block text-ash">with signal.</span>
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
