import { useEffect, useRef, useState } from 'react'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'database', label: 'SQL Server' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'security', label: 'Security' },
  { id: 'tools', label: 'Tools' },
]

const SKILL_GROUPS = [
  {
    id: 'backend', cat: 'backend', icon: '⚙️', title: 'Backend & Core',
    yrs: '5 years', color: '#F0A500',
    tags: ['C#', '.NET 8', 'ASP.NET Core', 'Web API', 'Minimal APIs', 'RESTful APIs',
      'API Versioning', 'EF Core', 'ADO.NET', 'LINQ', 'Clean Architecture',
      'SOLID', 'Dependency Injection', 'Middleware', 'API Lifecycle'],
  },
  {
    id: 'microservices', cat: 'backend', icon: '🏗️', title: 'Microservices & Architecture',
    yrs: '3 years', color: '#F0A500',
    tags: ['Microservices', 'DDD', 'GoF Patterns', 'CQRS', 'gRPC', 'Redis',
      'Polly', 'API Gateway', 'Circuit Breaker', 'Event-Driven', 'N-Tier'],
  },
  {
    id: 'ai-prog', cat: 'ai', icon: '🤖', title: 'AI Programming & Integration',
    yrs: 'Production', color: '#6366F1',
    tags: ['Python', 'FastAPI', '.NET 8 AI Integration', 'OpenAI API', 'API-based AI Dev'],
  },
  {
    id: 'genai', cat: 'ai', icon: '💡', title: 'Generative AI & LLMs',
    yrs: 'Production', color: '#6366F1',
    tags: ['Azure OpenAI', 'GPT-4o', 'Claude API', 'Gemini', 'Prompt Engineering',
      'Prompt Chaining', 'Prompt Templates', 'Structured Outputs'],
  },
  {
    id: 'agentic', cat: 'ai', icon: '🧠', title: 'Agentic AI & Orchestration',
    yrs: 'Production', color: '#6366F1',
    tags: ['Semantic Kernel (C#)', 'LangGraph', 'LangChain', 'Function Calling',
      'Multi-Agent Workflows', 'MCP', 'n8n', 'AI Workflow Orchestration'],
  },
  {
    id: 'rag', cat: 'ai', icon: '🔍', title: 'RAG & Retrieval Systems',
    yrs: 'Production', color: '#6366F1',
    tags: ['RAG Pipelines', 'Azure AI Search', 'Semantic Search', 'Vector Embeddings',
      'Pinecone', 'Cosmos DB Vector', 'Chroma DB', 'Vector Stores'],
  },
  {
    id: 'ml', cat: 'ai', icon: '📊', title: 'Applied ML & Python Data',
    yrs: 'Active', color: '#6366F1',
    tags: ['ML.NET', 'Regression', 'Anomaly Detection', 'RAGAS', 'Model Evaluation',
      'Numpy', 'Pandas', 'Azure AutoML', 'GitHub Copilot', 'Windsurf', 'Cursor'],
  },
  {
    id: 'azure', cat: 'cloud', icon: '🔷', title: 'Microsoft Azure',
    yrs: '3 years', color: '#06B6D4',
    tags: ['App Services', 'Azure Functions', 'Logic Apps', 'Service Bus', 'Key Vault',
      'AKS', 'API Management', 'Application Insights', 'Azure DevOps', 'Managed Identity'],
  },
  {
    id: 'aws', cat: 'cloud', icon: '🟠', title: 'Amazon Web Services',
    yrs: '2 years', color: '#06B6D4',
    tags: ['EC2', 'S3', 'RDS', 'Lambda', 'API Gateway', 'CloudWatch',
      'IAM', 'DynamoDB', 'SQS', 'SNS', 'Cognito', 'Secrets Manager'],
  },
  {
    id: 'devops', cat: 'cloud', icon: '🚀', title: 'DevOps & Infrastructure',
    yrs: '3 years', color: '#06B6D4',
    tags: ['Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'GitHub Actions',
      'Azure DevOps Pipelines', 'Zero-Downtime Deployment'],
  },
  {
    id: 'sql-core', cat: 'database', icon: '🗄️', title: 'SQL Server — Core',
    yrs: '5 years', color: '#BD93F9',
    tags: ['SQL Server 2016/2019/2022', 'T-SQL', 'Stored Procedures', 'Functions',
      'Views', 'Joins', 'Temporary Tables', 'Constraints', 'Primary Keys',
      'Foreign Keys', 'Normalization', 'DDL', 'DML', 'Triggers', 'Transactions'],
  },
  {
    id: 'sql-perf', cat: 'database', icon: '⚡', title: 'SQL Performance & Tuning',
    yrs: '5 years', color: '#BD93F9',
    tags: ['Query Optimization', 'Indexing', 'Execution Plans', 'SQL Performance Tuning',
      'Query Store', 'Statistics', 'Deadlock Analysis', 'Blocking & Locking',
      'TempDB Troubleshooting', 'Log Space Monitoring', 'Performance Profiling'],
  },
  {
    id: 'sql-admin', cat: 'database', icon: '🔒', title: 'SQL Administration & Security',
    yrs: '5 years', color: '#BD93F9',
    tags: ['Backup & Restore', 'SQL Agent Jobs', 'Health Checks', 'SQL Server Security',
      'Logins', 'Users', 'Roles', 'Schemas', 'Row-Level Security',
      'Dynamic Data Masking', 'SSMS', 'Azure Data Studio'],
  },
  {
    id: 'azure-sql', cat: 'database', icon: '☁️', title: 'Azure SQL & Migration',
    yrs: '3 years', color: '#BD93F9',
    tags: ['Azure SQL Database', 'Azure SQL Managed Instance', 'SQL on Azure VM',
      'BACPAC/DACPAC', 'Database Migration', 'Schema Migration', 'Data Migration',
      'Geo-Replication', 'Failover Groups', 'High Availability & DR'],
  },
  {
    id: 'frontend', cat: 'frontend', icon: '🎨', title: 'Angular & Frontend',
    yrs: '4 years', color: '#2DD4BF',
    tags: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Angular Signals',
      'Module Federation', 'Code Splitting', 'HTML5', 'CSS3', 'Bootstrap',
      'Razor Views', 'jQuery', 'Reactive Programming'],
  },
  {
    id: 'security', cat: 'security', icon: '🔐', title: 'Security & Identity',
    yrs: '5 years', color: '#FF6B6B',
    tags: ['Azure AD / Entra ID', 'JWT', 'OAuth 2.0', 'OpenID Connect',
      'RBAC', 'Claims-Based Auth', 'Secrets Management', 'Data Protection'],
  },
  {
    id: 'tools', cat: 'tools', icon: '🛠️', title: 'Tools & Platforms',
    yrs: '5 years', color: '#F0A500',
    tags: ['Visual Studio 2022', 'VS Code', 'Postman', 'Git', 'Azure Repos',
      'JIRA', 'Confluence', 'ServiceNow', 'Microsoft Visio', 'SSMS'],
  },
  {
    id: 'methodology', cat: 'tools', icon: '📋', title: 'Delivery & Methodology',
    yrs: '5 years', color: '#F0A500',
    tags: ['Agile & Scrum', 'Sprint Planning', 'Release Management', 'SIT', 'UAT',
      'Root Cause Analysis', 'Stakeholder Management', 'Requirements Gathering',
      'Cross-Functional Collaboration', 'Production Support'],
  },
]

function SkillCard({ group, searchQ }) {
  const colorMap = {
    '#F0A500': 'rgba(240,165,0,0.1)',
    '#6366F1': 'rgba(99,102,241,0.1)',
    '#06B6D4': 'rgba(6,182,212,0.1)',
    '#BD93F9': 'rgba(189,147,249,0.1)',
    '#2DD4BF': 'rgba(45,212,191,0.1)',
    '#FF6B6B': 'rgba(255,107,107,0.1)',
  }

  return (
    <div className="bento-card p-5 h-full">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0"
          style={{ background: colorMap[group.color] || 'rgba(240,165,0,0.1)', border: `1px solid ${group.color}22` }}>
          {group.icon}
        </div>
        <div>
          <div className="font-syne font-bold text-ink text-sm">{group.title}</div>
          <div className="font-mono text-xs text-muted mt-0.5">{group.yrs}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {group.tags.map((tag) => {
          const isMatch = searchQ && tag.toLowerCase().includes(searchQ.toLowerCase())
          return (
            <span key={tag}
              className="font-mono text-xs px-2 py-1 rounded-md border transition-all"
              style={{
                background: isMatch ? `${group.color}18` : 'rgba(255,255,255,0.03)',
                borderColor: isMatch ? `${group.color}60` : 'rgba(255,255,255,0.07)',
                color: isMatch ? group.color : '#6E6E8A',
              }}>
              {tag}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal')?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const filtered = SKILL_GROUPS.filter(g => {
    const catOk = activeCat === 'all' || g.cat === activeCat
    const searchOk = !search || g.tags.some(t => t.toLowerCase().includes(search.toLowerCase())) || g.title.toLowerCase().includes(search.toLowerCase())
    return catOk && searchOk
  })

  return (
    <section id="skills" className="relative py-28 lg:py-36" ref={ref}
      style={{ background: 'linear-gradient(180deg, transparent, rgba(22,22,26,0.5), transparent)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="reveal flex items-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-amber">// 02</span>
          <span className="h-px flex-1 max-w-12" style={{ background: 'rgba(240,165,0,0.3)' }} />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">Skills</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <h2 className="reveal font-syne font-black leading-none tracking-tighter"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            <span className="text-white">Complete</span><br />
            <span className="gradient-text-amber">Technical Stack</span>
            <span className="font-mono text-base text-muted font-normal ml-4">· 18 categories · 150+ skills</span>
          </h2>

          <input
            type="text"
            placeholder="🔍 Search skills…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="reveal px-4 py-3 rounded-xl font-mono text-sm text-ink outline-none w-full lg:w-72"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          />
        </div>

        {/* Filter buttons */}
        <div className="reveal flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => { setActiveCat(c.id); setSearch('') }}
              className={`px-4 py-2 rounded-lg font-syne font-bold text-xs tracking-wide uppercase transition-all ${
                activeCat === c.id
                  ? 'bg-amber text-obsidian'
                  : 'text-muted border border-white/8 hover:border-amber/40 hover:text-amber'
              }`}
            >
              {c.label}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-muted self-center">
            {filtered.length} categor{filtered.length === 1 ? 'y' : 'ies'}
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((g, i) => (
            <div key={g.id} className="reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
              <SkillCard group={g} searchQ={search} />
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-16 font-mono text-muted text-sm">
              No skills found for &quot;{search}&quot;
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
