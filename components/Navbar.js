import { useEffect, useState } from 'react'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const total = document.body.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass border-b border-white/5' : ''
        }`}
        style={{ paddingTop: '2px' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="font-syne font-black text-xl tracking-tight">
            <span className="text-white">Baiju</span>
            <span className="text-amber">.</span>
            <span className="text-white">G</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
              </li>
            ))}
            <li>
              <a
                href="mailto:baijug.dev@gmail.com"
                className="magnetic px-4 py-2 rounded-lg bg-amber text-obsidian font-syne font-bold text-sm tracking-wide hover:bg-amber2 transition-colors"
              >
                Hire Me
              </a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-ink transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-ink transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-ink transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden glass border-t border-white/5 px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-muted font-syne font-semibold text-sm uppercase tracking-widest hover:text-amber transition-colors"
                onClick={() => setOpen(false)}
              >
                {l}
              </a>
            ))}
            <a
              href="mailto:baijug.dev@gmail.com"
              className="w-fit px-4 py-2 rounded-lg bg-amber text-obsidian font-syne font-bold text-sm"
              onClick={() => setOpen(false)}
            >
              Hire Me
            </a>
          </div>
        )}
      </nav>
    </>
  )
}
