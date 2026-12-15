export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink/70 backdrop-blur-md border-b border-char/60">
      <div className="mx-auto flex max-w-[1680px] items-center justify-between px-6 py-3 md:px-10 md:py-4">
        <a
          href="#top"
          className="-my-2 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone"
        >
          imavious<span className="text-signal">.</span>org
        </a>
        <nav
          aria-label="Primary"
          className="hidden gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-bone md:flex"
        >
          <a href="/convergence" className="link-underline -my-2 py-2 px-1">Convergence</a>
          <a href="#work" className="link-underline -my-2 py-2 px-1">Work</a>
          <a href="#stack" className="link-underline -my-2 py-2 px-1">Stack</a>
          <a href="#contact" className="link-underline -my-2 py-2 px-1">Contact</a>
        </nav>
      </div>
    </header>
  );
}
