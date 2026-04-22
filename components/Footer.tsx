export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-char px-6 py-10 md:px-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
            imavious<span className="text-signal">.</span>org
          </span>
          <span className="font-mono text-[11px] text-ash">
            © {year} Avi Ben-Abram · Baltimore, MD
          </span>
        </div>
        <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
          <a href="#top" className="-my-2 py-2 hover:text-signal">Top ↑</a>
          <span>Built in public</span>
          <span>v0.1</span>
        </div>
      </div>
    </footer>
  );
}
