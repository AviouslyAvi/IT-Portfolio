import type { Metadata } from "next";
import { Footer } from "@/components/Footer";

const TRY_URL = "https://app.convergencedaw.com/try?r=portfolio";

export const metadata: Metadata = {
  title: "Convergence case study | Avi Ben-Abram",
  description:
    "A browser music studio where several people edit one song live. Designed, built and run by Avi Ben-Abram on hardened Linux servers.",
  openGraph: {
    title: "Convergence: a live collaborative music studio",
    description:
      "Several people, one song, edited live in the browser. Designed, built and operated by Avi Ben-Abram.",
    url: "https://it.imavious.org/convergence",
    images: [{ url: "/convergence/together.jpg", width: 2000, height: 900 }],
  },
};

const facts = [
  { label: "Role", value: "Designer, builder, operator" },
  { label: "Status", value: "Private alpha, live" },
  { label: "Runs on", value: "Browser + desktop app" },
  { label: "Hosting", value: "Two Linux VPSs" },
];

const features = [
  {
    title: "One song, everyone in it",
    body:
      "Every edit is a small operation the server orders and sends to the whole room, so two people can move notes, clips and faders in the same song at the same time and stay in sync.",
    img: "/convergence/together.jpg",
    alt: "The Convergence arrangement view with a second person, Kofi, editing the same song live",
  },
  {
    title: "Record someone in another city",
    body:
      "An engineer records a remote artist through a WebRTC recording plugin I built and then folded into the app. The artist hears the session, the count-in and the click, and the take lands in the engineer's song.",
    img: "/convergence/booth.jpg",
    alt: "A remote singer's take recording live into the Vocals track, with the singer's booth controls",
  },
  {
    title: "A real mixer and editor",
    body:
      "Mixer with inserts and sends, a piano roll, audio editing, shared plugins, and keyboard layouts that match the DAW each person already knows. Projects open and save as Ableton Live sets, and a running Live set can sync into a room.",
    img: "/convergence/mixer.jpg",
    alt: "The Convergence mixer with channel strips and inserts",
  },
];

const ops = [
  ["Access", "SSH keys only, root password login off, fail2ban banning repeat offenders"],
  ["Network", "Default-deny firewall allowing only SSH and web traffic; the app listens on localhost behind Caddy"],
  ["Transport", "Automatic HTTPS with HSTS and HTTP-to-HTTPS redirects"],
  ["Services", "systemd units under their own user with memory caps and a read-only system"],
  ["Secrets", "Environment files readable by root only, never in the repo"],
  ["Recovery", "Nightly backups, an automatic restore drill, failure alerts, and release folders for one-step rollback"],
  ["Storage", "Audio in Cloudflare R2; room voice on LiveKit with a coturn relay on a second server"],
];

const stack = [
  "Node.js", "Express", "Socket.IO", "Web Audio", "WebRTC", "Electron",
  "C++ plugin host", "Postgres", "Caddy", "systemd", "Cloudflare R2", "LiveKit", "coturn", "Playwright",
];

export default function ConvergenceCaseStudy() {
  return (
    <main id="top" className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-ink/70 backdrop-blur-md border-b border-char/60">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-6 py-3 md:px-10 md:py-4">
          <a href="/" className="-my-2 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone">
            imavious<span className="text-signal">.</span>org
          </a>
          <a href="/#work" className="link-underline -my-2 py-2 px-1 font-mono text-[11px] uppercase tracking-[0.2em] text-bone">
            All work
          </a>
        </div>
      </header>

      <section className="px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
        <div className="label">Case study / 2026</div>
        <h1 className="mt-6 font-sans text-display font-medium text-bone">
          Convergence<span className="text-signal">.</span>
        </h1>
        <p className="mt-8 max-w-readable text-lg leading-relaxed text-bone/90 md:text-xl">
          A browser music studio where several people edit one song live. Producers have wanted to
          work in the same session from different places for years, and the usual answer is still
          sending files back and forth. I designed, built and run Convergence to fix that.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={TRY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-[12px] uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-90"
          >
            Try it as a guest <span aria-hidden>↗</span>
          </a>
          <span className="font-mono text-[11px] text-ash">
            No email. Your own copy of a demo song, deleted after 24 hours. Best on a computer.
          </span>
        </div>

        <dl className="mt-14 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="border-t border-char pt-3">
              <dt className="label">{f.label}</dt>
              <dd className="mt-1 font-mono text-xs text-bone">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-char px-6 py-16 md:px-10 md:py-24">
        <div className="label mb-12">§ 01 / What it does</div>
        <div className="flex flex-col gap-20">
          {features.map((f, i) => (
            <figure key={f.title} className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <span className="font-mono text-[11px] tracking-wider text-signal">0{i + 1}</span>
                <h2 className="mt-3 font-sans text-2xl font-medium text-bone md:text-3xl">{f.title}</h2>
                <p className="mt-4 max-w-readable text-[15px] leading-[1.6] text-bone/80 md:text-[17px]">{f.body}</p>
              </div>
              <div className="md:col-span-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.img} alt={f.alt} loading="lazy" className="w-full border border-char" />
              </div>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-char px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <div className="label md:col-span-3">§ 02 / How it&apos;s built</div>
          <div className="md:col-span-9">
            <p className="max-w-readable text-[15px] leading-[1.6] text-bone/80 md:text-[17px]">
              The server owns the order of every change. Clients apply their own edits right away,
              then roll back and replay if the server ordered someone else&apos;s first, so the song
              never forks. Audio is scheduled ahead of time on the Web Audio clock, and a native
              plugin host lets the desktop app load the VST3 and AU plugins people already own.
              Every song edit is covered by automated tests, with browser tests driving the real app.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-ash">
              {stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-char px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-3">
            <div className="label">§ 03 / Running it</div>
            <p className="mt-4 max-w-xs text-[15px] leading-[1.6] text-bone/70">
              The sysadmin half. I ran my own security audit on both servers, then fixed what it found.
            </p>
          </div>
          <dl className="divide-y divide-char border-y border-char md:col-span-9">
            {ops.map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 gap-2 py-5 md:grid-cols-9 md:gap-6">
                <dt className="label md:col-span-2 md:pt-1">{k}</dt>
                <dd className="text-[15px] leading-[1.6] text-bone/85 md:col-span-7 md:text-[16px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-char px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <div className="label md:col-span-3">§ 04 / How I work</div>
          <p className="max-w-readable text-[15px] leading-[1.6] text-bone/80 md:col-span-9 md:text-[17px]">
            I build Convergence with an AI-assisted workflow I set up around Claude Code, plus hand
            coding. I write the plans, make the product and design calls, review the changes, and run
            the tests, deploys and servers myself. Parallel work happens on separate branches with a
            handoff note for each, the same discipline I use for change control at work.
          </p>
        </div>
      </section>

      <section className="border-t border-char px-6 py-20 md:px-10 md:py-28">
        <h2 className="font-sans text-display font-medium text-bone">
          <span className="block">Hear it for</span>
          <span className="block text-ash">yourself.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href={TRY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-[12px] uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-90"
          >
            Try it as a guest <span aria-hidden>↗</span>
          </a>
          <a href="/#contact" className="link-underline font-mono text-[11px] uppercase tracking-[0.2em] text-bone">
            Ask me about it
          </a>
        </div>
        <p className="mt-6 max-w-readable font-mono text-[11px] leading-relaxed text-ash">
          The code is private. I&apos;m happy to walk through it on a call.
        </p>
      </section>

      <Footer />
    </main>
  );
}
