import { useEffect, useRef } from 'react'

const CERTS = [
  { icon: '☁️', name: 'Microsoft Azure Fundamentals', issuer: 'Microsoft', code: 'AZ-900', color: '#06B6D4' },
  { icon: '🤖', name: 'GitHub Copilot Code Review', issuer: 'Pluralsight', code: 'PLU', color: '#F0A500' },
  { icon: '💎', name: 'Google Gemini API', issuer: 'Udemy', code: 'UDM', color: '#6366F1' },
  { icon: '🧠', name: 'Generative AI Foundations: Prompt Engineering', issuer: 'Pluralsight', code: 'PLU', color: '#BD93F9' },
  { icon: '🦙', name: 'Architecture Behind the LLAMA Model', issuer: 'Scalar Certifications', code: 'SCL', color: '#2DD4BF' },
  { icon: '🔷', name: 'C# with .NET — Full Course', issuer: 'GUVI Certifications', code: 'GUV', color: '#63B3ED' },
  { icon: '🗄️', name: 'Mastering Stored Procedures in SQL Server', issuer: 'Pluralsight', code: 'PLU', color: '#BD93F9' },
  { icon: '⚡', name: 'Dependency Injection in .NET & ASP.NET Core', issuer: 'Udemy', code: 'UDM', color: '#F0A500' },
  { icon: '🌐', name: 'Postman Crash Course | API Testing', issuer: 'Udemy', code: 'UDM', color: '#2DD4BF' },
  { icon: '📐', name: 'C# : The Big Picture', issuer: 'Pluralsight', code: 'PLU', color: '#6366F1' },
  { icon: '🔧', name: '.NET Core + Angular Full-Stack Developer', issuer: 'Pragim Technologies', code: '4 months', color: '#F0A500' },
  { icon: '📊', name: 'Big Data Certification', issuer: 'FITA Institute', code: '3 months', color: '#06B6D4' },
]

export default function Certifications() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.07 }
    )
    ref.current?.querySelectorAll('.reveal')?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="certifications" className="relative py-28 lg:py-36" ref={ref}>
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-full pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(240,165,0,0.06), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal flex items-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">// 05</span>
          <span className="h-px flex-1 max-w-12" style={{ background: 'rgba(240,165,0,0.3)' }} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">Credentials</span>
        </div>

        <h2 className="reveal font-syne font-black leading-none tracking-tighter mb-4"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
          <span className="text-white">Certifications</span>{' '}
          <span className="gradient-text-amber">&amp; Learning</span>
        </h2>
        <p className="reveal text-muted text-base mb-14 max-w-xl">
          Continuous learning across cloud, AI, backend, and security disciplines.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTS.map((c, i) => (
            <div key={i}
              className="reveal bento-card group flex items-start gap-4 p-5"
              style={{ transitionDelay: `${i * 0.06}s` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{
                  background: `${c.color}18`,
                  border: `1px solid ${c.color}30`,
                }}>
                {c.icon}
              </div>
              <div className="min-w-0">
                <div className="font-syne font-bold text-sm text-ink leading-snug mb-1 group-hover:text-amber transition-colors">
                  {c.name}
                </div>
                <div className="font-mono text-xs text-muted">{c.issuer}</div>
                <div className="font-mono text-xs mt-1.5 px-2 py-0.5 rounded-md inline-block"
                  style={{ background: `${c.color}12`, color: c.color, border: `1px solid ${c.color}22` }}>
                  {c.code}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
