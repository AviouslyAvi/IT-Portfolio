const groups = [
  {
    heading: "Identity & Endpoint",
    items: [
      "Okta (Admin + Partners)",
      "SSO / SAML onboarding",
      "MFA lifecycle + AD integration",
      "Mosyle (macOS MDM)",
      "ManageEngine + Zoho Desktop Central",
      "OSDImageCreator",
      "M365 tenant (Exchange, SharePoint, Teams)",
      "Cheqroom asset mgmt",
    ],
  },
  {
    heading: "Network & Security",
    items: [
      "Cisco Meraki (dashboard, APs, VPN)",
      "Cisco Umbrella (DNS-layer)",
      "Cisco AnyConnect",
      "Ubiquiti (Gateway / Router / AP)",
      "IPv4 / IPv6, LAN/WAN/VLAN",
      "Splunk",
      "Incident response + phishing remediation",
      "MDM remote lock / wipe",
    ],
  },
  {
    heading: "Infrastructure & Scripting",
    items: [
      "Proxmox + Docker + Portainer",
      "Debian / Linux",
      "Pfsense, PiHole",
      "Self-hosted VPN",
      "GPU passthrough VMs",
      "PowerShell, bash, Windows batch",
      "Git + GitHub Actions CI/CD",
      "Cloudflare DNS",
    ],
  },
  {
    heading: "Signal & Sound",
    items: [
      "C++20, JUCE 8",
      "VST3 plugin development",
      "DSP: parallel chains, tempo-sync LFOs",
      "MIDI-learnable macro systems",
      "OBS Studio streaming",
      "nginx RTMP relay",
      "POE IP camera integration",
      "Zoom Rooms + Neat Panels",
    ],
  },
];

export function Stack() {
  return (
    <section id="stack" className="border-t border-char px-6 py-16 md:px-10 md:py-24">
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="label md:col-span-3">§ 03 / Stack</div>
        <h2 className="font-sans text-display font-medium leading-[0.95] text-bone md:col-span-9">
          What I run
          <br />
          <span className="text-ash">and what I build with.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 border-t border-char pt-10 md:grid-cols-4 md:gap-8">
        {groups.map((g) => (
          <div key={g.heading}>
            <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
              {g.heading}
            </h3>
            <ul className="flex flex-col gap-2">
              {g.items.map((i) => (
                <li key={i} className="text-sm leading-snug text-bone/85">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
