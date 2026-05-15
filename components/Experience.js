import { useEffect, useRef } from 'react'

const EXPERIENCES = [
  {
    company: 'Prodigy Systems and Services',
    role: 'Software Engineer',
    client: 'GexaEnergy',
    domain: 'Energy & Utilities',
    domainColor: '#2DD4BF',
    period: 'Oct 2025 – Present',
    location: 'Hyderabad, India',
    team: 5,
    current: true,
    stack: ['.NET Core', 'RAG', 'Semantic Kernel', 'GPT-4o', 'LangGraph', 'Azure', 'n8n'],
    achievements: [
      { metric: '35%', text: 'lift in lead processing efficiency via AI-enabled solar operations platform using RAG + LLM integrations' },
      { metric: '32%', text: 'improvement in email open rates through LLM-driven personalised drip campaigns (GPT-4o)' },
      { metric: '22%', text: 'increase in sales conversion from funnel analytics & waterfall dashboards' },
      { metric: '28%', text: 'increase in qualified prospect conversion through automated lead nurturing' },
    ],
  },
  {
    company: 'Equitas Small Finance Bank',
    role: 'Associate Consultant – IT Project Delivery',
    client: 'CBR',
    domain: 'Banking',
    domainColor: '#63B3ED',
    period: 'Jul 2024 – Sep 2025',
    location: 'Chennai, India',
    team: 4,
    current: false,
    stack: ['ASP.NET Core', 'SQL Server', 'Angular', 'EF Core', 'Azure DevOps'],
    achievements: [
      { metric: '35%', text: 'reduction in reconciliation time — Day-Close/EOD modules across 120+ branches' },
      { metric: '99%', text: 'report accuracy (from 85%) — automated RBI compliance reports; 2 days → 3 hours' },
      { metric: '40%', text: 'faster loan processing — Gold Loan & Credit Card Tracking module enhancements' },
      { metric: '50K+', text: 'customer records served via RESTful APIs for CASA real-time data exchange' },
    ],
  },
  {
    company: 'Trulogics Softwares',
    role: 'Software Developer',
    client: 'Nedbank – ERM',
    domain: 'Banking',
    domainColor: '#63B3ED',
    period: 'May 2023 – Jul 2024',
    location: 'Vijayawada, India',
    team: 10,
    current: false,
    stack: ['.NET Core', 'Web API', 'Angular', 'EF Core', 'Azure', 'Git'],
    achievements: [
      { metric: '100K+', text: 'transactions/month via RESTful Web APIs — secure JSON comms for Nedbank (South Africa)' },
      { metric: '35%', text: 'API response time reduction through async programming & query optimisation' },
      { metric: '20%', text: 'better requirement-to-delivery alignment through architectural design participation' },
      { metric: '25%', text: 'reduction in requirement gaps via UML & Activity diagram documentation' },
    ],
  },
]

const PREV = [
  { company: 'VIVID Trans Tech Solutions', role: 'PHP Developer', project: 'Hospital Management System', period: 'Dec 2022 – Mar 2023', location: 'Chennai' },
  { company: "BYJU'S – The Learning App", role: 'Sr. Business Dev. Associate', project: 'Lead Squared / Sales CRM', period: 'May 2021 – Sep 2022', location: 'Bengaluru' },
  { company: 'Amtex Softwares Solutions', role: 'Jr. .NET Developer', project: 'TTX (Microsoft)', period: 'Dec 2018 – Oct 2020', location: 'Chennai' },
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal, .reveal-left')?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="relative py-28 lg:py-36" ref={ref}>
      <div className="absolute right-0 top-1/3 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal flex items-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">// 03</span>
          <span className="h-px flex-1 max-w-12" style={{ background: 'rgba(240,165,0,0.3)' }} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">Experience</span>
        </div>

        <h2 className="reveal font-syne font-black leading-none tracking-tighter mb-16"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
          <span className="text-white">Work</span>{' '}
          <span className="gradient-text-amber">Experience</span>
        </h2>

        {/* Main timeline */}
        <div className="relative pl-8 space-y-12">
          <div className="timeline-line" />

          {EXPERIENCES.map((exp, i) => (
            <div key={i} className="reveal relative" style={{ transitionDelay: `${i * 0.15}s` }}>
              {/* Timeline dot */}
              <div className="absolute -left-8 top-6 w-3 h-3 rounded-full border-2"
                style={{
                  background: exp.current ? '#F0A500' : '#16161A',
                  borderColor: exp.current ? '#F0A500' : 'rgba(240,165,0,0.4)',
                  boxShadow: exp.current ? '0 0 16px rgba(240,165,0,0.4)' : 'none',
                }} />

              <div className={`bento-card p-6 lg:p-8 ${exp.current ? 'border-amber/20' : ''}`}
                style={{ borderColor: exp.current ? 'rgba(240,165,0,0.2)' : undefined }}>

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <h3 className="font-syne font-black text-xl text-ink">{exp.company}</h3>
                      {exp.current && (
                        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs"
                          style={{ background: 'rgba(240,165,0,0.12)', color: '#F0A500', border: '1px solid rgba(240,165,0,0.25)' }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-amber text-sm mb-1">{exp.role}</div>
                    <div className="flex items-center gap-2 text-xs text-muted flex-wrap">
                      <span className="px-2 py-0.5 rounded-full font-mono"
                        style={{ background: `${exp.domainColor}15`, color: exp.domainColor, border: `1px solid ${exp.domainColor}30` }}>
                        {exp.domain}
                      </span>
                      <span>·</span>
                      <span>{exp.location}</span>
                      <span>·</span>
                      <span>Team of {exp.team}</span>
                      {exp.client && <><span>·</span><span>Client: <strong className="text-ink">{exp.client}</strong></span></>}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-muted px-3 py-1.5 rounded-lg flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    {exp.period}
                  </div>
                </div>

                {/* Achievements */}
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {exp.achievements.map((a, j) => (
                    <div key={j} className="flex items-start gap-3 p-3 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="font-syne font-black text-lg flex-shrink-0"
                        style={{ color: '#F0A500', minWidth: '3.5rem' }}>{a.metric}</span>
                      <span className="text-xs text-muted leading-relaxed">{a.text}</span>
                    </div>
                  ))}
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map(t => (
                    <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-md"
                      style={{ background: 'rgba(240,165,0,0.06)', border: '1px solid rgba(240,165,0,0.15)', color: '#6E6E8A' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Previous roles */}
        <div className="reveal mt-12">
          <div className="font-mono text-xs uppercase tracking-widest text-muted mb-4">// Earlier Roles</div>
          <div className="grid sm:grid-cols-3 gap-3">
            {PREV.map((p, i) => (
              <div key={i} className="bento-card p-4">
                <div className="font-syne font-bold text-sm text-ink mb-1">{p.company}</div>
                <div className="text-xs text-amber font-medium mb-2">{p.role}</div>
                <div className="text-xs text-muted">{p.project}</div>
                <div className="font-mono text-xs text-muted mt-2 pt-2 border-t border-white/5">{p.period}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
