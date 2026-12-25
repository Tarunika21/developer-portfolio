import { useState } from 'react'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import ShareCaseStudy from '../../components/ShareCaseStudy/ShareCaseStudy'
import { enterpriseCases, enterprisePath } from '../../data/enterpriseCases'
import type { EnterpriseCase } from '../../data/enterpriseCases'
import './EnterpriseCaseStudy.css'

const sections = [
  ['overview', 'Overview'],
  ['architecture', 'Architecture'],
  ['contributions', 'Contributions'],
  ['deep-dive', 'Technical deep dive'],
  ['decisions', 'Engineering trade-offs'],
  ['quality', 'Testing & delivery'],
] as const
const sectionIds = sections.map(([id]) => id)

function SectionHeading({ id, title, description }: { id: string; title: string; description: string }) {
  return <header className="eng-section-heading"><h2 id={'eng-title-' + id}>{title}</h2><p>{description}</p></header>
}

function ArchitectureExplorer({ project }: { project: EnterpriseCase }) {
  const [active, setActive] = useState(0)
  const selected = project.architecture[active]
  return (
    <div className="eng-panel">
      <div className="eng-panel-header"><h3>Logical application flow</h3><span>Select a layer to explore</span></div>
      <div className="eng-architecture">
        {project.architecture.map((node, index) => (
          <div className="eng-node-wrap" key={node.title}>
            <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              <span className="eng-node-role">{node.role}</span>
              <strong>{node.title}</strong>
            </button>
            {index < project.architecture.length - 1 && <span className="eng-node-arrow" aria-hidden="true">↓</span>}
          </div>
        ))}
      </div>
      <div className="eng-inspector" aria-live="polite">
        <span>{selected.role}</span><h3>{selected.title}</h3><p>{selected.detail}</p>
      </div>
      <p className="eng-caption">Illustrative architecture based on the technologies and responsibilities described in my experience; not an internal LSEG system diagram.</p>
    </div>
  )
}

function PerformanceDeepDive() {
  const [mode, setMode] = useState<'before' | 'after'>('after')
  const after = mode === 'after'
  return (
    <>
      <div className="eng-performance eng-panel">
        <div className="eng-panel-header"><h3>Materialized view optimization</h3><span>Measured API query time</span></div>
        <figure className="eng-figure" aria-label="Before approximately six seconds, after approximately two seconds">
          <div className="eng-chart">
            <div><span>Before</span><div className="eng-track"><i className="eng-bar-before" /></div><strong>~6s</strong></div>
            <div><span>After</span><div className="eng-track"><i className="eng-bar-after" /></div><strong>~2s</strong></div>
            <div className="eng-axis"><span>0s</span><span>2s</span><span>4s</span><span>6s</span></div>
          </div>
          <figcaption>Approximate timings for one optimized analytics query, not a platform-wide benchmark.</figcaption>
        </figure>
        <div className="eng-result-grid"><div><strong>~67%</strong><span>Less query time</span></div><div><strong>~4s</strong><span>Time saved per measured query</span></div><div><strong>~3×</strong><span>Faster query execution</span></div></div>
      </div>
      <div className="eng-panel">
        <div className="eng-panel-header"><h3>How the optimization works</h3><span>Conceptual illustration</span></div>
        <div className="eng-toggle"><button type="button" aria-pressed={!after} onClick={() => setMode('before')}>Before optimization</button><button type="button" aria-pressed={after} onClick={() => setMode('after')}>After optimization</button></div>
        <div className="eng-query-flow" aria-label={after ? 'Previously materialized results are read for a request' : 'Request runs a computation against underlying data'}>
          <div><span>API request</span><strong>Analytics data</strong></div><span aria-hidden="true">→</span>
          <div className={after ? 'eng-query-good' : 'eng-query-expensive'}><span>{after ? 'Precomputed' : 'On-demand'}</span><strong>{after ? 'Materialized results' : 'Expensive query work'}</strong></div><span aria-hidden="true">→</span>
          <div><span>Response</span><strong>{after ? '~2 seconds' : '~6 seconds'}</strong></div>
        </div>
        <div className="eng-inspector" aria-live="polite"><span>{after ? 'Read optimization' : 'Original bottleneck'}</span><h3>{after ? 'Reuse precomputed data' : 'Repeat expensive computation'}</h3><p>{after ? 'Materialization can reduce the amount of work performed when reading analytics data. Refresh and data freshness are separate design considerations.' : 'An expensive query can repeat costly work on read requests. Materialized views trade some refresh and storage cost for faster access to results.'}</p></div>
        <p className="eng-caption">Simplified explanation of the optimization technique; no internal query, database schema or refresh schedule is disclosed.</p>
      </div>
      <div className="eng-two-col">
        <article className="eng-card"><span className="eng-mini-label">Lazy loading</span><strong className="eng-large-value">~3s</strong><h3>Application load time</h3><p>Deferred nonessential work using lazy loading. The application load time was within approximately three seconds; no unsupported before/after figure is included.</p></article>
        <article className="eng-card"><span className="eng-mini-label">Caching</span><h3>More responsive API access</h3><p>Used caching to improve application responsiveness. Caching can reduce repeated work, but freshness and invalidation need to be considered. No measured percentage is available.</p></article>
      </div>
    </>
  )
}

const exampleEvents = [
  { id: 'A1', title: 'Quarterly business update', category: 'Results' },
  { id: 'A2', title: 'Annual investor briefing', category: 'Meeting' },
  { id: 'A3', title: 'Market research conference', category: 'Conference' },
  { id: 'A4', title: 'Midyear earnings update', category: 'Results' },
  { id: 'A5', title: 'Strategy discussion', category: 'Meeting' },
  { id: 'A6', title: 'Technology industry forum', category: 'Conference' },
]
const categories = ['All', 'Results', 'Meeting', 'Conference']

function SearchStateDemo() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [requestState, setRequestState] = useState<'success' | 'loading' | 'error'>('success')
  const matches = exampleEvents.filter(item => item.title.toLowerCase().includes(query.trim().toLowerCase()) && (category === 'All' || item.category === category))
  return (
    <div className="eng-panel">
      <div className="eng-panel-header"><h3>Reactive search-state example</h3><span>Synthetic data · educational simulation</span></div>
      <p className="eng-demo-intro">Explore how user inputs and explicit loading/error states can drive a predictable data-driven interface. This is a newly constructed demonstration, not an LSEG screenshot, interface or live API.</p>
      <div className="eng-demo-controls">
        <label>Search examples<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try 'update'" /></label>
        <label>Category<select value={category} onChange={event => setCategory(event.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
        <button type="button" className="eng-reset" onClick={() => {setQuery(''); setCategory('All'); setRequestState('success')}}>Reset</button>
      </div>
      <div className="eng-demo-state-controls"><span>Simulate API state</span><div className="eng-toggle">
        {(['success', 'loading', 'error'] as const).map(item => <button type="button" key={item} aria-pressed={requestState === item} onClick={() => setRequestState(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}
      </div></div>
      <div className="eng-demo-grid">
        <div className="eng-demo-results" aria-live="polite">
          <div className="eng-demo-result-header"><strong>Rendered results</strong><span>{requestState === 'success' ? matches.length + ' items' : requestState}</span></div>
          {requestState === 'success' && (matches.length ? matches.map(item => <div key={item.id} className="eng-demo-result"><strong>{item.title}</strong><span>{item.category}</span></div>) : <p className="eng-demo-message">No matching examples. Try a different search or reset the filters.</p>)}
          {requestState === 'loading' && <p className="eng-demo-message">Loading data… Select Success to simulate a completed request.</p>}
          {requestState === 'error' && <p className="eng-demo-message eng-demo-error">Could not retrieve results. Select Success to simulate retrying.</p>}
        </div>
        <div className="eng-state-code"><h3>Illustrative view state</h3><pre><code>{JSON.stringify({ query, category, status: requestState, resultCount: requestState === 'success' ? matches.length : null }, null, 2)}</code></pre><p>This local example uses React state to illustrate the concept of an explicit state model. It is not an implementation of LSEG's NgRx store.</p></div>
      </div>
      <div className="eng-simple-flow" aria-label="User interaction flows into state, data retrieval and rendered feedback"><span>UI interaction</span><b aria-hidden="true">→</b><span>State update</span><b aria-hidden="true">→</b><span>Data retrieval</span><b aria-hidden="true">→</b><span>View feedback</span></div>
    </div>
  )
}

function EnterpriseCaseStudyContent({ project, activeSection }: { project: EnterpriseCase; activeSection: string }) {
  const { current, progress } = useSectionProgress(sectionIds, 'eng-', activeSection || 'overview')
  const path = enterprisePath(project.slug)
  const isPrivateMarkets = project.slug === 'private-markets'
  const other = enterpriseCases.find(item => item.slug !== project.slug)
  return (
    <div className="eng-page">
      <header className="eng-topbar"><div className="eng-container">
        <a className="eng-brand" href="#home">Tarunika</a>
        <a className="eng-back" href="#projects">← All projects</a>
        <a className="eng-top-contact" href="#contact">Contact</a>
      </div><div className="portfolio-progress" aria-hidden="true"><span style={{ width: progress + '%' }} /></div></header>
      <main id="main-content" tabIndex={-1}>
        <div className="eng-hero">
          <div className="eng-container">
            <div className="eng-hero-grid">
              <div>
                <p className="eng-eyebrow">London Stock Exchange Group · Professional work</p>
                <h1>{project.title}<span>.</span></h1>
                <p className="eng-focus">{project.focus}</p>
                <p className="eng-lead">{project.overview}</p>
                <div className="eng-hero-actions"><a className="eng-primary" href={path + '/deep-dive'}>Explore technical deep dive ↓</a><a className="eng-secondary" href={path + '/architecture'}>System architecture</a></div>
                <ShareCaseStudy path={path} />
                <div className="eng-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              </div>
              <div className="eng-hero-proof">
                {isPrivateMarkets ? <>
                  <span className="eng-mini-label">Measured API query time</span>
                  <div className="eng-hero-comparison"><div><span>Before</span><strong>~6s</strong></div><span aria-hidden="true">→</span><div><span>After</span><strong>~2s</strong></div></div>
                  <div className="eng-hero-bars"><span><i /></span><span><i /></span></div>
                  <div className="eng-hero-proof-caption"><strong>~67% reduction</strong><p>One optimized analytics query · materialized views</p></div>
                </> : <>
                  <span className="eng-mini-label">Production engineering impact</span>
                  <strong className="eng-hero-single">100K+</strong><p>Users supported by the enterprise application</p>
                  <div className="eng-hero-proof-mini"><div><strong>~20</strong><span>Features delivered</span></div><div><strong>100+</strong><span>Issues resolved</span></div></div>
                  <div className="eng-hero-proof-caption"><strong>90%+ unit-test coverage</strong><p>On developed features, not the whole platform</p></div>
                </>}
              </div>
            </div>
            {isPrivateMarkets && <div className="eng-metrics">{project.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>}
          </div>
        </div>
        <div className="eng-container eng-layout">
          <aside className="eng-sidebar">
            <nav aria-label="Case study sections"><h2>In this case study</h2>
              {sections.map(([id, label]) => <a key={id} href={path + '/' + id} aria-current={current === id ? 'location' : undefined}>{label}</a>)}
            </nav>
            {other && <a className="eng-other" href={enterprisePath(other.slug)}>Next case study: {other.title} →</a>}
          </aside>
          <div className="eng-content">
            <section id="eng-overview" aria-labelledby="eng-title-overview">
              <SectionHeading id="overview" title="Context & ownership" description="The business problem and my individual contribution within a broader engineering team." />
              <div className="eng-two-col"><article className="eng-card"><h3>Engineering problem</h3><p>{project.problem}</p></article><article className="eng-card"><h3>My responsibilities</h3><p>{project.ownership}</p></article></div>
              <div className="eng-note"><strong>Confidentiality</strong><p>Professional project case studies describe my contributions using public-safe, simplified technical explanations. No proprietary source code, production data, internal API contracts, screenshots or infrastructure details are included.</p></div>
            </section>
            <section id="eng-architecture" aria-labelledby="eng-title-architecture">
              <SectionHeading id="architecture" title="Architecture" description="Explore the conceptual interaction between the technology layers involved in the features I worked on." />
              <ArchitectureExplorer project={project} />
            </section>
            <section id="eng-contributions" aria-labelledby="eng-title-contributions">
              <SectionHeading id="contributions" title="My engineering contributions" description="Selected areas of implementation and problem-solving." />
              <div className="eng-two-col">{project.contributions.map(item => <article className="eng-card" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
            </section>
            <section id="eng-deep-dive" aria-labelledby="eng-title-deep-dive">
              <SectionHeading id="deep-dive" title={isPrivateMarkets ? 'Performance optimization deep dive' : 'Reactive state deep dive'} description={isPrivateMarkets ? 'Improving the read path, application startup and API responsiveness.' : 'An illustrative search workflow that makes loading, success and error states visible.'} />
              {isPrivateMarkets ? <PerformanceDeepDive /> : <SearchStateDemo />}
            </section>
            <section id="eng-decisions" aria-labelledby="eng-title-decisions">
              <SectionHeading id="decisions" title="Engineering decisions & trade-offs" description="Technical rationale and the general trade-offs behind the approaches used." />
              <div className="eng-decisions">{project.decisions.map(item => <article className="eng-card" key={item.title}><h3>{item.title}</h3><div className="eng-two-col"><p><strong>Approach</strong>{item.approach}</p><p><strong>Trade-off</strong>{item.tradeoff}</p></div></article>)}</div>
            </section>
            <section id="eng-quality" aria-labelledby="eng-title-quality">
              <SectionHeading id="quality" title="Testing & delivery" description="Developer-owned quality checks, peer review and handoff to the wider delivery team." />
              <div className="eng-quality-grid">{project.quality.map(item => <article className="eng-card" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
              <div className="eng-simple-flow eng-delivery-flow" aria-label="Feature implementation, unit testing, pull request review, developer validation and QA handoff"><span>Implementation</span><b aria-hidden="true">→</b><span>Unit tests</span><b aria-hidden="true">→</b><span>PR review</span><b aria-hidden="true">→</b><span>Developer validation</span><b aria-hidden="true">→</b><span>QA handoff</span></div>
              <p className="eng-caption">Illustrative delivery responsibilities, not a claim about the exact order of every team release. Formal regression testing is performed by QA.</p>
            </section>
            <div className="eng-next"><div><span className="eng-mini-label">Continue exploring</span><h2>{other?.title ?? 'My other projects'}</h2></div><div className="eng-hero-actions">{other && <a className="eng-primary" href={enterprisePath(other.slug)}>Read case study →</a>}<a className="eng-secondary" href="#projects">← All projects</a></div></div>
          </div>
        </div>
      </main>
      <footer className="eng-footer"><div className="eng-container"><span>Tarunika V · Engineering portfolio</span><a href="#home">Back to homepage ↑</a></div></footer>
    </div>
  )
}

export default function EnterpriseCaseStudy({ slug, activeSection }: { slug: string; activeSection: string }) {
  const project = enterpriseCases.find(item => item.slug === slug)
  if (!project) return <main id="main-content" tabIndex={-1} className="portfolio-loading"><h1>Case study not found</h1><a href="#projects">← All projects</a></main>
  return <EnterpriseCaseStudyContent project={project} activeSection={activeSection} />
}
