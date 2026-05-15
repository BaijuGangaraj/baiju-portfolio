import { useEffect, useState, useRef } from 'react'
import dynamic from 'next/dynamic'

const NeuralCanvas = dynamic(() => import('./NeuralCanvas'), { ssr: false })

const ROLES = [
  'Full-Stack .NET Engineer',
  'AI & RAG Architect',
  'Cloud Solutions Engineer',
  'Microservices Specialist',
  'SQL Server Expert',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [visible, setVisible] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  useEffect(() => {
    const current = ROLES[roleIndex]
    if (!deleting && displayed.length < current.length) {
      timerRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === current.length) {
      timerRef.current = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timerRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timerRef.current)
  }, [displayed, deleting, roleIndex])

  const stats = [
    { num: '5+', label: 'Years Experience' },
    { num: '3', label: 'Domains' },
    { num: '100K+', label: 'API Txns/Month' },
    { num: '12', label: 'Certifications' },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <NeuralCanvas />

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,165,0,0.04) 0%, transparent 65%)', filter: 'blur(60px)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Typography */}
          <div>
            {/* Eyebrow */}
            <div
              className={`flex items-center gap-3 mb-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: '0.1s' }}
            >
              <span className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase"
                style={{ color: 'var(--teal)' }}>
                <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
                Available for Senior Roles
              </span>
              <span className="text-white/10">·</span>
              <span className="font-mono text-xs tracking-widest uppercase text-muted">Bengaluru, India</span>
            </div>

            {/* Name — editorial large */}
            <div
              className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '0.25s' }}
            >
              <h1 className="font-syne font-black leading-none tracking-tighter mb-2"
                style={{ fontSize: 'clamp(4rem, 9vw, 7.5rem)' }}>
                <span className="text-white">Baiju</span>
              </h1>
              <h1 className="font-syne font-black leading-none tracking-tighter"
                style={{ fontSize: 'clamp(4rem, 9vw, 7.5rem)' }}>
                <span className="gradient-text-amber text-glow-amber">G.</span>
              </h1>
            </div>

            {/* Terminal role */}
            <div
              className={`mt-6 mb-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '0.4s' }}
            >
              <div className="flex items-center gap-2 pl-4 border-l-2 border-amber">
                <span className="font-mono text-muted text-sm">$</span>
                <span className="font-mono text-sm" style={{ color: '#E8E8F0' }}>
                  role = &quot;<span className="text-amber">{displayed}</span>
                  <span className="inline-block w-0.5 h-4 bg-amber ml-0.5 animate-pulse align-middle" />
                  &quot;
                </span>
              </div>
            </div>

            {/* Description */}
            <p
              className={`text-muted leading-relaxed max-w-lg mb-10 text-base transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '0.55s' }}
            >
              Senior engineer with <span className="text-ink font-semibold">5+ years</span> building
              enterprise platforms across Banking, FinTech & Energy. Specialised in{' '}
              <span className="text-ink font-semibold">.NET Core architecture</span>,{' '}
              <span className="text-ink font-semibold">AI-native RAG systems</span>, and{' '}
              <span className="text-ink font-semibold">cloud-native deployment</span> on Azure & AWS.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-wrap gap-4 mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '0.7s' }}
            >
              <a
                href="#experience"
                className="magnetic px-7 py-3.5 rounded-xl bg-amber text-obsidian font-syne font-bold text-sm tracking-wide hover:bg-amber2 transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ boxShadow: '0 8px 24px rgba(240,165,0,0.2)' }}
              >
                View Experience ↓
              </a>
              <a
                href="https://www.linkedin.com/in/baijugangaraj"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic px-7 py-3.5 rounded-xl font-syne font-bold text-sm tracking-wide text-ink border border-white/10 hover:border-amber/40 hover:text-amber transition-all hover:-translate-y-0.5"
              >
                LinkedIn →
              </a>
              {/* ✏️ Replace # with your PDF resume link */}
              <a
                href="https://drive.google.com/file/d/1g2nYXEcnTZbKnrO1UF5tyGBDS01qhvdT/view"
                className="magnetic px-7 py-3.5 rounded-xl font-syne font-bold text-sm tracking-wide text-muted border border-white/6 hover:border-white/20 hover:text-ink transition-all hover:-translate-y-0.5"
              >
                ⬇ Resume
              </a>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '0.85s' }}
            >
              {stats.map((s) => (
                <div key={s.label} className="bento-card p-4 text-center">
                  <div className="font-syne font-black text-2xl gradient-text-amber">{s.num}</div>
                  <div className="text-muted text-xs mt-1 font-mono uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Code card */}
          <div
            className={`hidden lg:block transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
            style={{ transitionDelay: '0.5s' }}
          >
            <div className="glass rounded-2xl overflow-hidden" style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.08)' }}>
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="font-mono text-xs text-muted ml-2">baiju.profile.cs</span>
              </div>
              <div className="p-6 font-mono text-sm leading-8">
                <div><span style={{color:'#FF79C6'}}>public class</span> <span style={{color:'#F0A500'}}>BaijuG</span> {'{'}</div>
                <div className="pl-4"><span style={{color:'#FF79C6'}}>string</span> <span style={{color:'#2DD4BF'}}>Name</span> = <span style={{color:'#50FA7B'}}>&quot;Baiju Gangaraj&quot;</span>;</div>
                <div className="pl-4"><span style={{color:'#FF79C6'}}>string</span> <span style={{color:'#2DD4BF'}}>Role</span> = <span style={{color:'#50FA7B'}}>&quot;Senior .NET + AI Engineer&quot;</span>;</div>
                <div className="pl-4"><span style={{color:'#FF79C6'}}>int</span> <span style={{color:'#2DD4BF'}}>YearsExp</span> = <span style={{color:'#BD93F9'}}>5</span>;</div>
                <div className="pl-4 mt-1"><span style={{color:'#FF79C6'}}>string[]</span> <span style={{color:'#2DD4BF'}}>AI</span> = {'{'}</div>
                <div className="pl-8"><span style={{color:'#50FA7B'}}>&quot;RAG&quot;</span>, <span style={{color:'#50FA7B'}}>&quot;Semantic Kernel&quot;</span>,</div>
                <div className="pl-8"><span style={{color:'#50FA7B'}}>&quot;GPT-4o&quot;</span>, <span style={{color:'#50FA7B'}}>&quot;LangGraph&quot;</span></div>
                <div className="pl-4">{'}'};</div>
                <div className="pl-4 mt-1"><span style={{color:'#FF79C6'}}>string[]</span> <span style={{color:'#2DD4BF'}}>Cloud</span> = {'{'} <span style={{color:'#50FA7B'}}>&quot;Azure&quot;</span>, <span style={{color:'#50FA7B'}}>&quot;AWS&quot;</span>, <span style={{color:'#50FA7B'}}>&quot;Docker&quot;</span> {'}'};</div>
                <div className="pl-4 mt-1"><span style={{color:'#FF79C6'}}>string[]</span> <span style={{color:'#2DD4BF'}}>DB</span> = {'{'} <span style={{color:'#50FA7B'}}>&quot;SQL Server&quot;</span>, <span style={{color:'#50FA7B'}}>&quot;Azure SQL&quot;</span> {'}'};</div>
                <div className="pl-4 mt-1"><span style={{color:'#FF79C6'}}>bool</span> <span style={{color:'#2DD4BF'}}>OpenToWork</span> = <span style={{color:'#BD93F9'}}>true</span>;<span className="inline-block w-0.5 h-4 bg-amber ml-1 animate-pulse align-middle" /></div>
                <div>{'}'}</div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -right-6 top-1/3 glass rounded-xl px-4 py-3 text-xs font-mono" style={{border:'1px solid rgba(99,102,241,0.3)', color:'#6366F1'}}>
              🤖 AI-Native
            </div>
            <div className="absolute -left-4 bottom-1/3 glass rounded-xl px-4 py-3 text-xs font-mono" style={{border:'1px solid rgba(45,212,191,0.3)', color:'#2DD4BF'}}>
              ☁️ Cloud Certified
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted">
        <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 relative overflow-hidden bg-white/5">
          <div className="absolute top-0 w-full bg-amber animate-bounce" style={{height:'40%'}} />
        </div>
      </div>
    </section>
  )
}
