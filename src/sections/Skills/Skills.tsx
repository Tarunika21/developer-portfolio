import { useMemo, useState } from 'react'
import { casePath, impactGraphPath, enterprisePath } from '../../data/projectRoutes'
import './Skills.css'

const privateMarkets = enterprisePath('private-markets')
const eventsSearch = enterprisePath('advanced-events-search')

const groups = [
  {
    id: 'frontend',
    title: 'Frontend engineering',
    context: 'Enterprise + personal projects',
    description: 'Responsive, data-driven interfaces, reusable components, reactive state and feature integration.',
    skills: ['Angular', 'React', 'Preact', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'NgRx', 'RxJS', 'Zustand', 'Vite'],
    evidence: [
      { title: 'Advanced Events Search', detail: 'Angular, GraphQL and reactive state', href: eventsSearch + '/architecture' },
      { title: 'Private Markets', detail: 'Reusable Preact micro-frontends', href: privateMarkets + '/architecture' },
      { title: 'AI Career Hub', detail: 'Angular application workflows', href: casePath + '/product' },
      { title: 'ImpactGraph', detail: 'React/Vite dashboard, analysis and report history', href: impactGraphPath + '/product' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API development',
    context: 'Enterprise + personal projects',
    description: 'Professional ASP.NET Core, REST and GraphQL development; Go and Java/Spring Boot service integration in ImpactGraph.',
    skills: ['C#', 'ASP.NET Core', '.NET', 'REST APIs', 'GraphQL', 'Entity Framework Core', 'LINQ', 'JWT', 'OpenAPI / Swagger', 'Go', 'Java 21', 'Spring Boot', 'pgx'],
    evidence: [
      { title: 'AI Career Hub', detail: 'REST, JWT and EF Core request lifecycle', href: casePath + '/api' },
      { title: 'Private Markets', detail: 'ASP.NET Core components and GraphQL', href: privateMarkets + '/contributions' },
      { title: 'ImpactGraph', detail: 'Go APIs, reusable diff module and Java scoring service', href: impactGraphPath + '/architecture' },
    ],
  },
  {
    id: 'data',
    title: 'Databases & performance',
    context: 'Enterprise + personal projects',
    description: 'Relational modeling, schema evolution, query optimization and application responsiveness.',
    skills: ['SQL', 'PostgreSQL', 'SQL Server', 'Database design', 'EF Core migrations', 'Database views', 'Query optimization', 'Caching', 'SQL migrations'],
    evidence: [
      { title: 'Private Markets', detail: 'Materialized views: ~6s to ~2s query time', href: privateMarkets + '/deep-dive' },
      { title: 'AI Career Hub', detail: 'Seven logical domain entities and migrations', href: casePath + '/database' },
      { title: 'ImpactGraph', detail: 'Four relational tables and persisted JSON reports', href: impactGraphPath + '/database' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & deployment',
    context: 'Independent deployment experience',
    description: 'Hands-on AWS deployment of independent projects: managed AWS services for AI Career Hub and a private containerized EC2 demo for ImpactGraph.',
    skills: ['AWS', 'S3', 'CloudFront', 'Elastic Beanstalk', 'EC2', 'RDS', 'Vercel deployment', 'Docker', 'Docker Compose', 'Nginx', 'GitHub Actions', 'GHCR'],
    evidence: [
      { title: 'AI Career Hub', detail: 'Actual AWS architecture and deployment walkthrough', href: casePath + '/deployment' },
      { title: 'Deployment troubleshooting', detail: 'Mixed content, origin routing and Linux migrations', href: casePath + '/decisions' },
      { title: 'ImpactGraph', detail: 'Docker Compose, image publishing and private EC2 deployment', href: impactGraphPath + '/deployment' },
    ],
  },
  {
    id: 'architecture',
    title: 'Software architecture',
    context: 'Enterprise + personal projects',
    description: 'Maintainable boundaries between presentation, business logic and persistence, with reusable feature modules.',
    skills: ['Micro-frontends', 'Nx monorepo', 'Layered architecture', 'Repository pattern', 'Dependency injection', 'DTOs', 'Responsive design', 'Reusable Go modules', 'Service-to-service HTTP'],
    evidence: [
      { title: 'Private Markets', detail: 'Micro-frontend and API integration flow', href: privateMarkets + '/architecture' },
      { title: 'AI Career Hub', detail: 'Controller, service, repository and data layers', href: casePath + '/architecture' },
      { title: 'ImpactGraph', detail: 'Polyglot service boundaries and graceful degradation', href: impactGraphPath + '/architecture' },
    ],
  },
  {
    id: 'quality',
    title: 'Testing & engineering workflow',
    context: 'Enterprise + personal projects',
    description: 'Feature-level automated tests, developer validation, root-cause analysis, peer reviews and QA collaboration.',
    skills: ['xUnit', 'Jasmine', 'Unit testing', 'Integration testing', 'End-to-end validation', 'Git', 'GitHub', 'Jira', 'Agile / Scrum', 'Go testing', 'Vitest', 'React Testing Library', 'Maven verify'],
    evidence: [
      { title: 'AI Career Hub', detail: '51/51 recorded backend tests passed', href: casePath + '/testing' },
      { title: 'Advanced Events Search', detail: '90%+ coverage on owned features', href: eventsSearch + '/quality' },
      { title: 'ImpactGraph', detail: '38 frontend tests, backend and full-stack CI checks', href: impactGraphPath + '/testing' },
    ],
  },
]

const filters = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'data', label: 'Data' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'quality', label: 'Testing & workflow' },
]

function Skills() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const visibleGroups = useMemo(() => groups.filter(group =>
    (filter === 'all' || group.id === filter) &&
    (!term || [group.title, group.description, ...group.skills].join(' ').toLowerCase().includes(term))
  ), [filter, term])

  return (
    <section className="skills section" id="skills" aria-labelledby="skills-title">
      <div className="section-container">
        <div className="section-heading">
          <p>TECHNICAL SKILLS</p>
          <h2 id="skills-title">What I build with, and how I use it.</h2>
          <p className="skills-intro">Explore the technologies behind my work and follow the relevant case studies to see the implementation context.</p>
        </div>
        <div className="skills-toolbar">
          <div className="skills-filters" aria-label="Filter engineering capabilities">
            {filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
          </div>
          <div className="skills-search">
            <label htmlFor="skill-search">Find a technology</label>
            <input id="skill-search" type="search" placeholder="e.g. GraphQL, AWS, Angular" value={query} onChange={event => setQuery(event.target.value)} />
          </div>
        </div>
        <div className="skills-results-heading"><p aria-live="polite">{visibleGroups.length} of {groups.length} engineering areas</p>{(filter !== 'all' || term) && <button type="button" onClick={() => {setFilter('all'); setQuery('')}}>Clear filters</button>}</div>
        <div className="skills-grid">
          {visibleGroups.map(group => (
            <article className="skill-card" key={group.id}>
              <p className="skill-context">{group.context}</p>
              <h3>{group.title}</h3>
              <p className="skill-description">{group.description}</p>
              <div className="skill-list">
                {group.skills.map(skill => <span className={term && skill.toLowerCase().includes(term) ? 'skill-match' : undefined} key={skill}>{skill}</span>)}
              </div>
              <div className="skill-evidence">
                <h4>See this in practice</h4>
                {group.evidence.map(item => <a key={item.href} href={item.href}><div><strong>{item.title}</strong><span>{item.detail}</span></div><span className="skill-evidence-arrow" aria-hidden="true">↗</span></a>)}
              </div>
            </article>
          ))}
        </div>
        {visibleGroups.length === 0 && <div className="skills-empty"><h3>No matching skills</h3><p>Try another technology or clear the filters.</p><button type="button" onClick={() => {setFilter('all'); setQuery('')}}>Show all skills</button></div>}
      </div>
    </section>
  )
}

export default Skills
