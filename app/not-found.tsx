import Link from "next/link";

export const metadata = {
  title: "404 · Not Found — imavious",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-between px-6 py-16 md:px-10 md:py-20">
      <div className="flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
        </span>
        <span className="label">§ 404 / signal lost</span>
      </div>

      <div className="flex flex-col gap-10">
        <h1 className="font-sans text-giant font-medium leading-[0.88] text-bone">
          <span className="block">Nothing</span>
          <span className="block text-ash">routes here<span className="text-signal">.</span></span>
        </h1>

        <p className="max-w-readable text-lg text-bone/85 md:text-xl">
          The path you followed doesn&apos;t resolve on this subdomain. Either
          the link is stale or the page never existed. No harm — try a known
          route.
        </p>

        <div className="flex flex-wrap gap-px bg-char">
          <Link
            href="/"
            className="group flex min-w-[220px] items-center justify-between gap-6 bg-ink p-5 transition-colors hover:bg-char"
          >
            <span className="label group-hover:text-signal">Home</span>
            <span className="font-mono text-sm text-bone">it.imavious.org ↗</span>
          </Link>
          <Link
            href="/#work"
            className="group flex min-w-[220px] items-center justify-between gap-6 bg-ink p-5 transition-colors hover:bg-char"
          >
            <span className="label group-hover:text-signal">Work</span>
            <span className="font-mono text-sm text-bone">§ 02</span>
          </Link>
          <Link
            href="/#contact"
            className="group flex min-w-[220px] items-center justify-between gap-6 bg-ink p-5 transition-colors hover:bg-char"
          >
            <span className="label group-hover:text-signal">Contact</span>
            <span className="font-mono text-sm text-bone">§ 04</span>
          </Link>
        </div>
      </div>

      <div className="flex justify-between border-t border-char pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
        <span>imavious<span className="text-signal">.</span>org</span>
        <span>status: 404</span>
      </div>
    </main>
  );
}
