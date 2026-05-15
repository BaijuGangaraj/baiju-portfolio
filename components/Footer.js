export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t py-10 px-6 lg:px-10"
      style={{ borderColor: 'rgba(255,255,255,0.05)', background: 'rgba(12,12,14,0.8)' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-syne font-black text-lg">
            <span className="text-white">Baiju</span>
            <span className="text-amber">.</span>
            <span className="text-white">G</span>
          </span>
          <span className="font-mono text-xs text-muted">Full-Stack .NET Engineer & AI Architect</span>
        </div>
        <div className="font-mono text-xs text-muted text-center">
          © {year} Baiju Gangaraj · Bengaluru, India
        </div>
        <div className="flex gap-5">
          {[
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/baijugangaraj' },
            { label: 'GitHub', href: 'https://github.com/BaijuGangaraj' },
            { label: 'Email', href: 'mailto:baijug.dev@gmail.com' },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs text-muted hover:text-amber transition-colors uppercase tracking-wider">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
