import { useEffect, useRef, useState } from 'react'

const CONTACT_LINKS = [
  { icon: '📧', label: 'Email', value: 'baijug.dev@gmail.com', href: 'mailto:baijug.dev@gmail.com', color: '#F0A500' },
  { icon: '📞', label: 'Phone', value: '+91 7639825386', href: 'tel:+917639825386', color: '#2DD4BF' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/baijugangaraj', href: 'https://www.linkedin.com/in/baijugangaraj', color: '#63B3ED' },
  { icon: '🐙', label: 'GitHub', value: 'github.com/BaijuGangaraj', href: 'https://github.com/BaijuGangaraj', color: '#BD93F9' },
]

export default function Contact() {
  const ref = useRef(null)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal')?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text)
    setCopied(label)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <section id="contact" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32"
        style={{ background: 'linear-gradient(to bottom, rgba(240,165,0,0.3), transparent)' }} />

      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal flex items-center justify-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">// 06</span>
          <span className="h-px w-12" style={{ background: 'rgba(240,165,0,0.3)' }} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">Contact</span>
        </div>

        <h2 className="reveal font-syne font-black leading-none tracking-tighter mb-6"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}>
          <span className="text-white">Let&apos;s</span>{' '}
          <span className="gradient-text-amber">Build</span><br />
          <span className="gradient-text-cool">Together</span>
        </h2>

        <p className="reveal text-muted text-lg leading-relaxed max-w-xl mx-auto mb-4">
          Open to <span className="text-ink font-semibold">senior .NET</span>,{' '}
          <span className="text-ink font-semibold">AI/ML engineering</span> roles and
          technical collaborations. I respond within 24 hours.
        </p>

        {/* Availability badge */}
        <div className="reveal flex justify-center mb-14">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs"
            style={{ background: 'rgba(45,212,191,0.08)', border: '1px solid rgba(45,212,191,0.2)', color: '#2DD4BF' }}>
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            Available for immediate opportunities · Bengaluru, India
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {CONTACT_LINKS.map((c, i) => (
            <div key={i}
              className="reveal bento-card group relative flex items-center gap-4 p-5 cursor-pointer text-left"
              style={{ transitionDelay: `${i * 0.1}s` }}
              onClick={() => handleCopy(c.value, c.label)}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform group-hover:scale-110"
                style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}>
                {c.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-xs text-muted uppercase tracking-wider mb-0.5">{c.label}</div>
                <a href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="font-syne font-semibold text-sm text-ink transition-colors truncate block"
                  style={{ color: copied === c.label ? c.color : undefined }}
                  onClick={e => e.stopPropagation()}>
                  {c.value}
                </a>
              </div>
              <div className="font-mono text-xs text-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                {copied === c.label ? '✓ copied' : 'copy'}
              </div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="reveal flex flex-wrap justify-center gap-4">
          <a href="mailto:baijug.dev@gmail.com"
            className="magnetic px-8 py-4 rounded-xl bg-amber text-obsidian font-syne font-black text-base tracking-wide hover:bg-amber2 transition-all hover:-translate-y-1"
            style={{ boxShadow: '0 12px 32px rgba(240,165,0,0.25)' }}>
            Send me an Email →
          </a>
          <a href="https://www.linkedin.com/in/baijugangaraj" target="_blank" rel="noopener noreferrer"
            className="magnetic px-8 py-4 rounded-xl font-syne font-bold text-base text-ink border border-white/10 hover:border-amber/30 hover:text-amber transition-all hover:-translate-y-1">
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
