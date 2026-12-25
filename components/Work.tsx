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
    title: "Convergence: a Live Collaborative DAW",
    role: "Designer / Builder / Operator",
    year: "2026",
    scale: "Browser + desktop · 2 Linux VPSs",
    body:
      "A browser music studio where several people edit one song live, share plugins, record a remote artist and sync a running Ableton Live set. I built it and run it on two Linux servers I hardened myself: SSH keys only, fail2ban, a default-deny firewall, sandboxed services, nightly backups with restore drills.",
    tech: ["Node.js", "WebRTC", "Web Audio", "Electron", "Caddy", "Cloudflare R2"],
    featured: true,
    links: [
      { label: "Try it as a guest", href: "https://app.convergencedaw.com/try?r=portfolio" },
      { label: "Case study", href: "/convergence" },
    ],
  },
  {
    index: "002",
    title: "Cisco Umbrella Fleet Rollout",
    role: "Co-Lead",
    year: "2025",
    scale: "300+ endpoints",
    body:
      "Co-led a DNS-layer security rollout across a mixed macOS and Windows fleet at a Baltimore foundation. Packaged Mac via Mosyle and Windows via ManageEngine / Zoho Desktop Central, with no business disruption through cutover.",
    tech: ["Cisco Umbrella", "Mosyle", "ManageEngine", "Change Mgmt"],
  },
  {
    index: "003",
    title: "10 Gb Circuit Cutover Across Two Buildings",
    role: "Co-Planner / Cutover",
    year: "2025",
    scale: "9 floors · ~1,000 runs",
    body:
      "Co-planned the move to a 10 Gb circuit with a network engineer and configured the cutover. Swapped SFP modules and moved the uplink to fiber with the ISP, re-patched nearly 1,000 network runs over about three days per building, then checked every room.",
    tech: ["Fiber / SFP", "Patch Panels", "Cisco Meraki", "ISP Coordination"],
  },
  {
    index: "004",
    title: "Foundation-Wide Zoom Outage: IPv6 Root Cause",
    role: "Lead Diagnostician",
    year: "2025",
    scale: "Foundation-wide",
    body:
      "Diagnosed a foundation-wide Zoom failure as an IPv6 network-layer issue through cross-endpoint reproduction, then partnered on a scripted fix via ManageEngine that restored reliable calls across the fleet.",
    tech: ["IPv6", "Network Forensics", "ManageEngine", "PowerShell"],
  },
  {
    index: "005",
    title: "Client Outage Root Cause: UniFi STP + RF",
    role: "Consultant",
    year: "2026",
    scale: "Client site",
    body:
      "A client kept dropping offline behind SFP-loss and STP-flapping alerts. A read-only UniFi API probe script I wrote showed three causes: STP edge and auto-recovery safeguards were off, a fibre link on a PoE switch was failing, and every access point shared one 2.4 GHz channel. Fixed all three, re-planned the channels and wrote the incident report.",
    tech: ["Ubiquiti UniFi", "STP", "RF Planning", "bash + UniFi API"],
  },
  {
    index: "006",
    title: "Segmented Ubiquiti Network: Client Site",
    role: "Lead",
    year: "2025",
    scale: "Multi-VLAN client site",
    body:
      "Designed and deployed a segmented Ubiquiti network: gateway, switch, wall-mounted APs, three isolated VLANs, IoT camera integration and traffic shaping. Built the client's Microsoft 365 tenant from scratch, with Teams Rooms on Poly cameras. Under ongoing remote management.",
    tech: ["Ubiquiti", "VLAN", "Microsoft 365", "Teams Rooms"],
  },
  {
    index: "007",
    title: "Windows Imaging Pipeline",
    role: "Pipeline Owner",
    year: "2025",
    scale: "Full lifecycle",
    body:
      "Own the Windows imaging pipeline built on OSDImageCreator and Zoho Desktop Central: provisioning, refresh, wipe and re-image across the foundation's Windows fleet.",
    tech: ["OSDImageCreator", "Zoho Desktop Central", "PowerShell", "Batch"],
  },
  {
    index: "008",
    title: "Proxmox Home Cluster",
    role: "Operator",
    year: "Ongoing",
    scale: "Multi-VM infra",
    body:
      "Personal Proxmox cluster running Docker + Portainer, a self-hosted VPN, pfSense, PiHole, Cloudflare-fronted services and GPU-passthrough Windows / macOS VMs. Self-hosting as a continuous education in infrastructure.",
    tech: ["Proxmox", "Docker", "pfSense", "PiHole", "Cloudflare"],
  },
  {
    index: "009",
    title: "Watch-Party: Cloudflare Worker Relay",
    role: "Designer / Builder",
    year: "2026",
    scale: "Serverless · Multi-user",
    body:
      "Synchronized watch party for any site with a video player. Chrome MV3 extension on the client, Cloudflare Worker + Durable Object relay on the backend, 128-bit room IDs with an optional passphrase. Serverless edge deploy with no servers to babysit.",
    tech: ["Cloudflare Workers", "Durable Objects", "Chrome MV3", "TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/AviouslyAvi/Watch-Party" }],
  },
  {
    index: "010",
    title: "Avious Claude Commands: Plugin Framework",
    role: "Author / Maintainer",
    year: "2026",
    scale: "Personal automation",
    body:
      "Claude Code plugin with slash commands, skills and hooks for prompt engineering, transcript capture, workspace routing and voice polish. The automation layer I use on every project here, and the same approach I teach colleagues: 30+ people coached one-on-one on AI workflows.",
    tech: ["Python", "Claude Code Plugins", "Hooks", "Slash Commands"],
    links: [{ label: "GitHub", href: "https://github.com/AviouslyAvi/Avious-Claude-Commands" }],
  },
  {
    index: "011",
    title: "Music Tools: Plugins, Live Extensions, Fretbuddy",
    role: "Designer / Builder",
    year: "2026",
    scale: "VST3 · AU · CLAP · Web",
    body:
      "Premonition, a reverse-reverb riser plugin, and ChainHost, a parallel-chain effect host. Ableton Live extensions for sample matching and an articulation-aware piano roll. Fretbuddy, a fretboard rhythm game with live pitch detection that I built to learn the guitar neck.",
    tech: ["iPlug2 / JUCE", "TypeScript", "Web Audio", "Pitch Detection"],
    links: [
      { label: "Fretbuddy", href: "https://fretbuddy.avious.co" },
    ],
  },
];

export function Work() {
  return (
    <section id="work" className="border-t border-char px-6 py-16 md:px-10 md:py-24">
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="label md:col-span-3">§ 02 / Selected Work</div>
        <h2 className="font-sans text-display font-medium leading-[0.95] text-bone md:col-span-9">
          <span className="block">Identity, endpoint, network,</span>
          <span className="block text-ash">and the things I build.</span>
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
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                        className="text-bone underline underline-offset-4 transition-colors hover:text-signal"
                      >
                        {l.label} {l.href.startsWith("http") ? "↗" : "→"}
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
