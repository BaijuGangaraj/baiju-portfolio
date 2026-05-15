import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.12 }
    )
    const els = ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const facts = [
    { icon: '📍', label: 'Location', value: 'Bengaluru, India' },
    { icon: '💼', label: 'Current', value: 'Software Engineer @ Prodigy' },
    { icon: '🎯', label: 'Status', value: 'Open to Work' },
    { icon: '🏦', label: 'Domains', value: 'Banking · FinTech · Energy · Healthcare' },
    { icon: '🎓', label: 'Education', value: 'B.E. CSE, 2017' },
    { icon: '🌐', label: 'Languages', value: 'EN · TE · HI · ML · TA' },
  ]

  return (
    <section id="about" className="relative py-28 lg:py-36" ref={ref}>
      {/* Ambient */}
      <div className="absolute left-0 top-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,165,0,0.05) 0%, transparent 70%)', filter: 'blur(50px)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">// 01</span>
          <span className="h-px flex-1 max-w-12" style={{ background: 'rgba(240,165,0,0.3)' }} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">About</span>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-start">
          {/* Left text */}
          <div className="lg:col-span-3">
            <h2 className="reveal font-syne font-black leading-none tracking-tighter mb-8"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
              <span className="text-white">Architect</span><br />
              <span className="gradient-text-cool">of Systems,</span><br />
              <span className="text-white">Native to </span>
              <span className="gradient-text-amber">AI.</span>
            </h2>

            <div className="space-y-4 text-muted leading-relaxed text-base">
              <p className="reveal" style={{ transitionDelay: '0.1s' }}>
                I&apos;m a <span className="text-ink font-semibold">Senior Full-Stack .NET Engineer</span> with
                5+ years delivering scalable, secure enterprise systems — from large South African
                banking platforms (Nedbank) to AI-powered solar energy operations across India.
              </p>
              <p className="reveal" style={{ transitionDelay: '0.2s' }}>
                My core strength is <span className="text-ink font-semibold">ASP.NET Core architecture</span> combined
                with cloud-native design on Azure & AWS, advanced SQL Server performance tuning,
                and clean microservices delivered with SOLID principles.
              </p>
              <p className="reveal" style={{ transitionDelay: '0.3s' }}>
                What sets me apart: I&apos;ve shipped <span className="text-ink font-semibold">real RAG pipelines</span>,
                integrated GPT-4o and Gemini into .NET workflows via Semantic Kernel, and built
                multi-agent orchestration with LangGraph, n8n, and MCP — production features
                that moved real business metrics, not just prototypes.
              </p>
              <p className="reveal" style={{ transitionDelay: '0.4s' }}>
                I&apos;ve also delivered a <span className="text-ink font-semibold">Hospital Management System</span>,
                integrated <span className="text-ink font-semibold">payment gateways</span>, and worked
                across <span className="text-ink font-semibold">sales CRM platforms</span> — bringing
                full-spectrum enterprise experience to every engagement.
              </p>
            </div>

            {/* Links */}
            <div className="reveal flex flex-wrap gap-4 mt-10" style={{ transitionDelay: '0.5s' }}>
              <a href="https://www.linkedin.com/in/baijugangaraj" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/10 text-sm text-ink font-medium hover:border-amber/40 hover:text-amber transition-all">
                💼 LinkedIn
              </a>
              <a href="https://github.com/BaijuGangaraj" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/10 text-sm text-ink font-medium hover:border-white/30 hover:text-ink transition-all">
                🐙 GitHub
              </a>
              <a href="mailto:baijug.dev@gmail.com"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/10 text-sm text-ink font-medium hover:border-teal/40 hover:text-teal transition-all">
                📧 Email
              </a>
            </div>
          </div>

          {/* Right — fact card */}
          <div className="lg:col-span-2 reveal-right">
            <div className="glass rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
                <span className="font-mono text-xs text-muted uppercase tracking-widest">profile.json</span>
              </div>
              <div className="p-2">
                {facts.map((f, i) => (
                  <div key={i}
                    className="flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors hover:bg-white/3 group">
                    <span className="text-lg flex-shrink-0">{f.icon}</span>
                    <div>
                      <div className="font-mono text-xs text-muted uppercase tracking-wider mb-0.5">{f.label}</div>
                      <div className="text-ink text-sm font-medium group-hover:text-amber transition-colors">{f.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
