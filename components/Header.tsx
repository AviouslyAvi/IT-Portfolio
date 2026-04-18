export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <div className="mx-auto flex max-w-[1680px] items-center justify-between px-6 py-5 md:px-10 md:py-6">
        <a href="#top" className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone">
          imavious<span className="text-signal">.</span>org
        </a>
        <nav className="hidden gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-bone md:flex">
          <a href="#work" className="link-underline">Work</a>
          <a href="#stack" className="link-underline">Stack</a>
          <a href="#contact" className="link-underline">Contact</a>
        </nav>
      </div>
    </header>
  );
}
