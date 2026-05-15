const items = [
  'ASP.NET Core', 'RAG Pipelines', 'Azure', 'AWS', 'Angular', 'SQL Server',
  'Semantic Kernel', 'GPT-4o', 'Docker', 'Kubernetes', 'Microservices',
  'TypeScript', 'LangGraph', 'Clean Architecture', 'OAuth 2.0', 'EF Core',
  'Terraform', 'CI/CD', 'Redis', 'DDD', 'CQRS', 'Azure DevOps',
]

const items2 = [
  'Prompt Engineering', 'Vector Stores', 'Pinecone', 'Chroma DB', 'ML.NET',
  'JWT Auth', 'RBAC', 'Query Optimization', 'T-SQL', 'Azure SQL', 'Banking Domain',
  'FinTech', 'Energy Domain', 'n8n', 'MCP', 'FastAPI', 'Python', 'NgRx',
  'SOLID', 'GitHub Copilot', 'Windsurf', 'Cursor',
]

function MarqueeItem({ text }) {
  return (
    <span className="flex items-center gap-3 px-6 py-2 font-mono text-xs uppercase tracking-widest text-muted whitespace-nowrap">
      <span className="w-1 h-1 rounded-full bg-amber/60 flex-shrink-0" />
      {text}
    </span>
  )
}

export default function MarqueeBand() {
  const doubled = [...items, ...items]
  const doubled2 = [...items2, ...items2]

  return (
    <div className="relative py-4 overflow-hidden border-y border-white/5" style={{background:'rgba(22,22,26,0.4)'}}>
      {/* fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{background:'linear-gradient(to right, #0C0C0E, transparent)'}} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{background:'linear-gradient(to left, #0C0C0E, transparent)'}} />

      <div className="marquee-track">
        {doubled.map((item, i) => <MarqueeItem key={i} text={item} />)}
      </div>
      <div className="marquee-track-reverse mt-1">
        {doubled2.map((item, i) => <MarqueeItem key={i} text={item} />)}
      </div>
    </div>
  )
}
