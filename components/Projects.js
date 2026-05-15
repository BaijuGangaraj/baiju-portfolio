import { useEffect, useRef } from 'react'

const PROJECTS = [
  {
    title: 'AI-Powered Solar Operations Platform',
    client: 'GexaEnergy',
    domain: 'Energy & Utilities · AI/RAG',
    color: '#2DD4BF',
    description: 'End-to-end AI-native platform for solar energy operations. Built RAG pipelines using Semantic Kernel + GPT-4o to automate lead nurturing and customer engagement workflows.',
    metrics: ['35% lead efficiency', '28% conversion lift', '22% sales conversion'],
    stack: ['.NET Core', 'RAG', 'Semantic Kernel', 'GPT-4o', 'LangGraph', 'Azure', 'n8n'],
    bg: 'from-teal-900/20 to-cyan-900/10',
    icon: '☀️',
  },
  {
    title: 'CBR Banking Platform — EOD & Compliance',
    client: 'Equitas Small Finance Bank',
    domain: 'Banking · FinTech',
    color: '#63B3ED',
    description: 'Mission-critical Day-Close/EOD modules deployed across 120+ branches. Automated RBI compliance reporting pipeline from 2-day manual process to 3-hour automated run.',
    metrics: ['120+ branches', '99% accuracy', '40% faster processing'],
    stack: ['ASP.NET Core', 'SQL Server', 'Angular', 'EF Core', 'Azure DevOps'],
    bg: 'from-blue-900/20 to-indigo-900/10',
    icon: '🏦',
  },
  {
    title: 'Electronic Relationship Management (ERM)',
    client: 'Nedbank, South Africa',
    domain: 'Banking · International',
    color: '#6366F1',
    description: 'Enterprise-grade relationship management system for one of South Africa\'s largest banks. Architected .NET Core APIs handling 100K+ monthly transactions with 35% improved response times.',
    metrics: ['100K+ txns/month', '35% faster APIs', '25% fewer gaps'],
    stack: ['.NET Core', 'Web API', 'Angular', 'EF Core', 'Azure', 'DCAR Workflows'],
    bg: 'from-indigo-900/20 to-purple-900/10',
    icon: '🌍',
  },
  {
    title: 'Hospital Management System',
    client: 'VIVID Trans Tech Solutions',
    domain: 'Healthcare',
    color: '#F0A500',
    description: 'Full-featured HMS covering patient management, appointment scheduling, billing, and reporting. Built on .NET Core + PHP hybrid architecture with integrated payment gateway.',
    metrics: ['Full HMS', 'Payment Gateway', 'Multi-module'],
    stack: ['.NET Core', 'PHP', 'SQL Server', 'Payment Gateway', 'REST APIs'],
    bg: 'from-amber-900/15 to-orange-900/10',
    icon: '🏥',
  },
  {
    title: 'Payment Gateway Integration Platform',
    client: 'Enterprise Clients',
    domain: 'FinTech · Payments',
    color: '#50FA7B',
    description: 'Secure, PCI-compliant payment gateway integration layer supporting multiple payment providers. Designed for zero-downtime processing with end-to-end encryption and audit logging.',
    metrics: ['Multi-provider', 'PCI Compliant', 'Zero downtime'],
    stack: ['ASP.NET Core', 'JWT', 'OAuth 2.0', 'SQL Server', 'Azure Key Vault'],
    bg: 'from-green-900/15 to-emerald-900/10',
    icon: '💳',
  },
  {
    title: 'TTX Enterprise Platform (Microsoft)',
    client: 'Amtex · Microsoft',
    domain: 'Enterprise · Microsoft Ecosystem',
    color: '#BD93F9',
    description: 'Enterprise .NET platform within the Microsoft TTX ecosystem. Contributed to core module development, API integrations, and database architecture in a large-scale enterprise environment.',
    metrics: ['Enterprise scale', 'Microsoft ecosystem', '.NET architecture'],
    stack: ['.NET', 'SQL Server', 'ASP.NET', 'Azure', 'SOAP', 'REST'],
    bg: 'from-purple-900/15 to-violet-900/10',
    icon: '🏢',
  },
]

export default function Projects() {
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
    <section id="projects" className="relative py-28 lg:py-36" ref={ref}
      style={{ background: 'linear-gradient(180deg, transparent, rgba(28,28,36,0.4), transparent)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="reveal flex items-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">// 04</span>
          <span className="h-px flex-1 max-w-12" style={{ background: 'rgba(240,165,0,0.3)' }} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">Projects</span>
        </div>

        <h2 className="reveal font-syne font-black leading-none tracking-tighter mb-16"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
          <span className="text-white">Featured</span>{' '}
          <span className="gradient-text-cool">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <div key={i}
              className="reveal bento-card group p-6 flex flex-col cursor-default"
              style={{ transitionDelay: `${i * 0.08}s` }}>

              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}>
                  {p.icon}
                </div>
                <span className="font-mono text-xs px-2 py-1 rounded-lg flex-shrink-0"
                  style={{ background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}25` }}>
                  {p.domain.split('·')[0].trim()}
                </span>
              </div>

              <div className="font-syne font-bold text-ink text-base mb-1 group-hover:text-amber transition-colors leading-snug">
                {p.title}
              </div>
              <div className="font-mono text-xs text-muted mb-3">{p.client}</div>

              <p className="text-muted text-sm leading-relaxed mb-4 flex-1">
                {p.description}
              </p>

              {/* Metrics */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.metrics.map(m => (
                  <span key={m} className="font-syne font-bold text-xs px-2.5 py-1 rounded-lg"
                    style={{ background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}25` }}>
                    {m}
                  </span>
                ))}
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {p.stack.map(t => (
                  <span key={t} className="font-mono text-xs text-muted/70">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
