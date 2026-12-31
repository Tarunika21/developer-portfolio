import { useState } from 'react'
import type { ReactNode } from 'react'
import { impactGraphPath, casePath } from '../../data/projectRoutes'
import {
  impactGraphRepo, impactGraphSections, impactGraphStack, architectureNodes,
  screenshotItems, endpointGroups, testEvidence, engineeringDecisions,
} from '../../data/impactGraph'
import type { ArchitectureNodeId } from '../../data/impactGraph'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import ShareCaseStudy from '../../components/ShareCaseStudy/ShareCaseStudy'
import '../EnterpriseCaseStudy/EnterpriseCaseStudy.css'
import './ImpactGraph.css'

const sectionIds = impactGraphSections.map(([id]) => id)

function CaseSection({ id, title, description, children }: {
  id: string; title: string; description: string; children: ReactNode
}) {
  return (
    <section id={'ig-' + id} aria-labelledby={'ig-title-' + id}>
      <header className="eng-section-heading">
        <h2 id={'ig-title-' + id}>{title}</h2>
        <p>{description}</p>
      </header>
      {children}
    </section>
  )
}

function ArchitectureExplorer() {
  const [selected, setSelected] = useState<ArchitectureNodeId>('go')
  const node = (id: ArchitectureNodeId) => (
    <button type="button" className={'ig-arch-node ig-node-' + id}
      aria-pressed={selected === id} onClick={() => setSelected(id)}>
      <span>{architectureNodes[id].role}</span>
      <strong>{architectureNodes[id].title}</strong>
    </button>
  )
  return (
    <div className="eng-panel">
      <div className="eng-panel-header"><h3>Runtime service boundaries</h3><span>Select a component</span></div>
      <div className="ig-architecture">
        <div className="ig-main-node">{node('browser')}</div>
        <div className="ig-arrow">↓ Same-origin HTTP</div>
        <div className="ig-main-node">{node('nginx')}</div>
        <div className="ig-arrow">↓ Reverse proxy</div>
        <div className="ig-go-group">
          <div className="ig-main-node">{node('go')}</div>
          <div className="ig-arrow">↓ In-process call</div>
          <div className="ig-main-node">{node('diff')}</div>
        </div>
        <div className="ig-arch-branch">
          <div><div className="ig-arrow">↓ Go repositories / SQL</div>{node('db')}</div>
          <div><div className="ig-arrow">↓ Go HTTP client</div>{node('analyzer')}</div>
        </div>
      </div>
      <div className="eng-inspector" aria-live="polite">
        <span>{architectureNodes[selected].role}</span>
        <h3>{architectureNodes[selected].title}</h3>
        <p>{architectureNodes[selected].detail}</p>
      </div>
      <p className="eng-caption">Logical architecture of my own project. PostgreSQL and the analyzer are reached by the Go API, not by the embedded comparison library. The migration job initializes the database before the API starts.</p>
    </div>
  )
}

function ScreenshotImage({ file, title }: { file: string; title: string }) {
  const [unavailable, setUnavailable] = useState(false)
  return unavailable ? (
    <div className="ig-gallery-fallback">
      <p>This screenshot is not included in this portfolio deployment.</p>
      <a href={impactGraphRepo + '/tree/main/docs/screenshots'} target="_blank" rel="noopener noreferrer">Open the project screenshot folder on GitHub ↗</a>
    </div>
  ) : (
    <a className="ig-gallery-image-link" href={'/images/impactgraph/' + file} target="_blank" rel="noopener noreferrer" aria-label={'Open full-size ImpactGraph ' + title + ' screenshot'}>
      <img src={'/images/impactgraph/' + file} alt={'ImpactGraph — ' + title} width={1600} height={900}
        loading="lazy" decoding="async" onError={() => setUnavailable(true)} />
    </a>
  )
}

function ProductWalkthrough() {
  const [index, setIndex] = useState(0)
  const item = screenshotItems[index]
  return (
    <>
      <div className="eng-two-col ig-spaced">
        {[
          ['Compare contracts', 'Paste old and new OpenAPI JSON into two editors. Review the change counts and compatibility result before saving an analysis.'],
          ['Analyze downstream impact', 'Supply the producer service and version pair. The API matches changes to registered dependencies and returns explanations and a saved report ID.'],
          ['Evaluate release risk', 'The shared risk card shows a score, severity and recommendation, or a distinct unavailable state.'],
          ['Review historical reports', 'Search saved reports by service, expand individual details and revisit the report-derived dashboard.'],
        ].map(([title, description]) => <article className="eng-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
      <div className="eng-panel">
        <div className="eng-panel-header"><h3>Application &amp; deployment screenshots</h3><span>{index + 1} of {screenshotItems.length}</span></div>
        <div className="eng-toggle ig-gallery-tabs" aria-label="Select an ImpactGraph screenshot">
          {screenshotItems.map((shot, i) => <button type="button" key={shot.file} aria-pressed={index === i} onClick={() => setIndex(i)}>{shot.title}</button>)}
        </div>
        <figure className="ig-gallery">
          <ScreenshotImage key={item.file} file={item.file} title={item.title} />
          <figcaption aria-live="polite"><strong>{item.title}</strong><p>{item.description}</p></figcaption>
        </figure>
        <div className="ig-gallery-controls">
          <button type="button" className="eng-secondary" disabled={index === 0} onClick={() => setIndex(i => Math.max(0, i - 1))}>← Previous</button>
          <button type="button" className="eng-secondary" disabled={index === screenshotItems.length - 1} onClick={() => setIndex(i => Math.min(screenshotItems.length - 1, i + 1))}>Next →</button>
        </div>
        <p className="eng-caption">Application and infrastructure screenshots from the recorded private EC2 demonstration. The application is not currently hosted as a public live service.</p>
      </div>
    </>
  )
}

function ContractDiff() {
  return (
    <div className="ig-diff-grid" aria-label="Response schema field difference">
      <div className="ig-code-card"><h3>v1.0.0 · old response</h3><pre><code>{'{\n  "id": 42,\n'}<span className="ig-removed">{'  "name": "Alex",\n'}</span>{'  "email": "alex@example.test"\n}'}</code></pre></div>
      <div className="ig-code-card"><h3>v2.0.0 · new response</h3><pre><code>{'{\n  "id": 42,\n  "email": "alex@example.test"\n}'}</code></pre></div>
    </div>
  )
}

function RiskDemo() {
  const [registered, setRegistered] = useState(true)
  const [available, setAvailable] = useState(true)
  const impacted = registered ? 1 : 0
  const score = registered ? 30 : 20
  return (
    <div className="eng-panel">
      <div className="eng-panel-header"><h3>Interactive release-risk example</h3><span>Local demonstration · no live API calls</span></div>
      <div className="ig-demo-meta"><span>user-service</span><code>GET /users/&#123;id&#125;</code><span>1.0.0 → 2.0.0</span></div>
      <ContractDiff />
      <div className="ig-change-result"><span>BREAKING</span><div><strong>FIELD_REMOVED: name</strong><p>One response field removed; one detected breaking change.</p></div></div>
      <div className="ig-demo-controls">
        <fieldset><legend>Registry scenario</legend><div className="eng-toggle">
          <button type="button" aria-pressed={!registered} onClick={() => setRegistered(false)}>No matching consumer</button>
          <button type="button" aria-pressed={registered} onClick={() => setRegistered(true)}>Consumer registered</button>
        </div></fieldset>
        <fieldset><legend>Risk analyzer</legend><div className="eng-toggle">
          <button type="button" aria-pressed={available} onClick={() => setAvailable(true)}>Available</button>
          <button type="button" aria-pressed={!available} onClick={() => setAvailable(false)}>Simulate unavailable</button>
        </div></fieldset>
      </div>
      <div className="ig-demo-result" aria-live="polite">
        <div className="eng-card">
          <span className="eng-mini-label">Consumer impact</span>
          <strong className="ig-impact-count">{impacted}</strong>
          {registered ? <><h3>frontend-app</h3><p>Registered dependency: GET /users/&#123;id&#125; → id, name, email.</p><p>The endpoint matches and this consumer declares the removed name field.</p></> : <><h3>No registered match</h3><p>There is still one breaking change. No matching dependency has been registered; this does not establish that all actual consumers are safe.</p></>}
        </div>
        <div className="eng-card ig-risk-panel">
          <span className="eng-mini-label">Release risk</span>
          {available ? <>
            <div className="ig-risk-value"><strong>{score}<small>/100</small></strong><span>MEDIUM</span></div>
            <div className="ig-risk-meter" role="meter" aria-label="Example release risk score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score}><span style={{width: score + '%'}} /></div>
            <h3>Review before release</h3>
            <p>Observed result with {impacted} distinct impacted consumer{impacted === 1 ? '' : 's'}.</p>
          </> : <>
            <strong className="ig-risk-unavailable">Unavailable</strong><h3>Comparison and impact remain valid</h3><p>Go can persist the core result with <code>riskStatus: "unavailable"</code>. No risk score is invented.</p>
          </>}
        </div>
      </div>
      <div className="ig-demo-summary"><strong>Result</strong><span>1 change</span><span>1 breaking</span><span>{impacted} impacted</span><span>{available ? score + '/100 risk' : 'Risk unavailable'}</span></div>
      <p className="eng-caption">Illustrative response values; the 20/100 and 30/100 scores (both MEDIUM) reproduce two documented EC2 results for the same contract change. The unavailable mode illustrates the implemented failure behavior. This simulation does not run the Go/Java services or create database records.</p>
    </div>
  )
}

function DatabaseDesign() {
  return (
    <>
      <div className="eng-panel">
        <div className="eng-panel-header"><h3>Logical PostgreSQL entity model</h3><span>4 tables · one verified consumer foreign key</span></div>
        <div className="ig-erd">
          <div className="ig-entity"><h3>consumers</h3><ul><li><span className="ig-key">ID</span> id</li><li>name</li><li>created_at</li></ul></div>
          <div className="ig-relationship"><span>1</span><span aria-hidden="true">→</span><span>many</span><small>consumer_id</small></div>
          <div className="ig-entity"><h3>consumer_dependencies</h3><ul><li><span className="ig-key">ID</span> id</li><li><span className="ig-key ig-fk">FK</span> consumer_id</li><li>service_name</li><li>endpoint</li><li>fields <em>JSON payload</em></li><li>created_at</li></ul></div>
          <div className="ig-entity"><h3>api_contracts</h3><ul><li><span className="ig-key">ID</span> id</li><li>service_name</li><li>version</li><li>specification <em>JSON payload</em></li><li>created_at</li></ul></div>
          <div className="ig-relationship ig-logical-link"><span>service</span><span aria-hidden="true">···</span><span>version</span><small>Logical metadata</small></div>
          <div className="ig-entity"><h3>impact_reports</h3><ul><li><span className="ig-key">ID</span> id</li><li>service_name</li><li>old_version</li><li>new_version</li><li>result <em>JSON payload</em></li><li>created_at</li></ul></div>
        </div>
        <div className="eng-inspector"><span>Query path</span><h3>Dependencies filtered by producer</h3><p>Go joins consumer_dependencies with consumers on consumer_id and filters by service_name before matching endpoint and field changes. Historical reports contain saved comparison, impact and risk JSON.</p></div>
        <p className="eng-caption">Logical design derived from Go models and repository SQL, not a physical schema export. Exact database types, indexes and unique constraints are not asserted. The dotted relationship represents service/version metadata, not an enforced foreign key.</p>
      </div>
      <div className="eng-two-col">
        <article className="eng-card"><h3>Relational metadata + flexible JSON</h3><p>IDs and service/version metadata enable lookup and report history; JSON payloads preserve contract structures, dependency fields and complete analysis snapshots.</p></article>
        <article className="eng-card"><h3>Repository & migrations</h3><p>pgx pooling, parameterized queries and a one-time SQL migration job support startup and persistent database access. A full versioned migration ledger remains a future improvement.</p></article>
      </div>
    </>
  )
}

function ApiDetails() {
  return (
    <>
      <div className="eng-panel">
        <div className="eng-panel-header"><h3>Combined analysis request</h3><code className="ig-endpoint">POST /api/v1/analyze</code></div>
        <ol className="ig-steps">
          {[
            'Validate method, JSON body, required service/version fields and specification paths.',
            'Call the reusable OpenAPI module to compare contract structures.',
            'Query registered dependencies for the selected producer from PostgreSQL.',
            'Match breaking changes against endpoint and field declarations.',
            'Count distinct impacted consumer IDs and call the Java risk service over HTTP.',
            'Persist comparison, impact, optional risk and riskStatus as one report; return its ID.',
          ].map(step => <li key={step}>{step}</li>)}
        </ol>
      </div>
      <div className="eng-two-col ig-spaced">
        <article className="eng-card"><h3>Validation and errors</h3><p>400 for invalid input, 405 for invalid methods, 422 for failed spec comparison, 404 for missing reports and 500 for failed database reads/writes. Error paths do not report false success.</p></article>
        <article className="eng-card"><h3>Risk-service boundary</h3><p>A bounded HTTP client validates the analyzer response. An unavailable, invalid or timed-out response sets riskStatus to unavailable; valid comparison and impact can still be stored.</p></article>
      </div>
      <details className="eng-panel ig-endpoints">
        <summary>Explore implemented API endpoints</summary>
        <div className="ig-endpoint-list">
          {endpointGroups.map(endpoint => <div key={endpoint.method + endpoint.path}><code>{endpoint.method}</code><div><strong>{endpoint.path}</strong><p>{endpoint.purpose}</p></div></div>)}
        </div>
      </details>
    </>
  )
}

function Pipeline() {
  return (
    <div className="eng-panel">
      <div className="eng-panel-header"><h3>GitHub Actions delivery workflow</h3><span>Automated verification & publishing</span></div>
      <div className="ig-pipeline">
        <div className="ig-pipeline-stage"><strong>Push / pull request</strong><span>Workflow triggers on main; manual dispatch also supported</span></div>
        <div className="ig-arrow">↓ Parallel component checks</div>
        <div className="ig-ci-grid">
          {[
            ['Go backend', 'PostgreSQL test DB · tests · build'],
            ['React web', 'Tests · lint · build'],
            ['OpenAPI package', 'Tests · coverage · vet · build'],
            ['Java analyzer', 'Maven verify · Java 21'],
          ].map(([title, detail]) => <div className="ig-pipeline-stage" key={title}><strong>{title}</strong><span>{detail}</span></div>)}
        </div>
        <div className="ig-arrow">↓ All four checks pass</div>
        <div className="ig-pipeline-stage"><strong>Docker integration</strong><span>Start stack, check health, analyze a sample, retrieve saved report</span></div>
        <div className="ig-arrow">↓ Success + qualifying main event</div>
        <div className="ig-pipeline-stage ig-publish"><strong>GHCR image publishing</strong><span>Go API · Spring Boot analyzer · React/Nginx web · commit-tagged images</span></div>
        <div className="ig-arrow">↓ Manual rollout</div>
        <div className="ig-pipeline-stage"><strong>AWS EC2 deployment</strong><span>Pull selected image tag, apply migration, run Docker Compose and validate</span></div>
      </div>
      <p className="eng-caption">The release pipeline produced images used in the private demo. The latest frontend fix passed local tests, lint and build; its subsequent CI run was pending in the 30 December handbook. Automated EC2 rollout is not claimed.</p>
    </div>
  )
}

function Deployment() {
  const [selected, setSelected] = useState<'web' | 'api' | 'analyzer' | 'db' | 'migration'>('web')
  const services = {
    web: ['Nginx web', 'Only the web ingress was published to the host loopback (127.0.0.1:8088). Nginx serves the Vite bundle and forwards API requests inside the Compose network.'],
    api: ['Go API', 'Handles contract comparison, stored consumer impact, reports and calls to the analyzer. Internal container port 8081; no public API ingress.'],
    analyzer: ['Java analyzer', 'Spring Boot container listens on internal port 8082. Risk calculation is stateless and independent of PostgreSQL.'],
    db: ['PostgreSQL 17', 'Internal database port 5432, persistent storage on the EC2 host, reached through the private Compose network.'],
    migration: ['Migration job', 'One-time PostgreSQL client job initializes schema before service startup; it exits after successful migration instead of remaining a running service.'],
  } as const
  const serviceButton = (key: typeof selected, label: string) => <button type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}>{label}</button>
  return (
    <>
      <div className="eng-panel">
        <div className="eng-panel-header"><h3>Private cloud demo topology</h3><span>Select a container</span></div>
        <div className="ig-deployment">
          <div className="ig-pipeline-stage"><strong>Developer browser</strong><span>Local access</span></div>
          <div className="ig-arrow">↓ SSH local-port tunnel</div>
          <div className="ig-ec2">
            <div className="ig-ec2-heading"><strong>AWS EC2 · Ubuntu t3.micro</strong><span>Encrypted 20 GiB EBS · 2 GiB swap</span></div>
            <div className="ig-compose">
              <div className="ig-compose-title">Docker Compose network</div>
              <div className="ig-service-main">{serviceButton('web', 'Nginx / React · loopback ingress')}</div>
              <div className="ig-arrow">↓ Internal HTTP</div>
              <div className="ig-service-main">{serviceButton('api', 'Go API')}</div>
              <div className="ig-arch-branch"><div><div className="ig-arrow">↓ SQL</div>{serviceButton('db', 'PostgreSQL')}</div><div><div className="ig-arrow">↓ HTTP</div>{serviceButton('analyzer', 'Spring Boot analyzer')}</div></div>
              <div className="ig-migration"><span>Schema bootstrap → PostgreSQL</span>{serviceButton('migration', 'One-time migration job')}</div>
            </div>
          </div>
        </div>
        <div className="eng-inspector" aria-live="polite"><span>Deployment component</span><h3>{services[selected][0]}</h3><p>{services[selected][1]}</p></div>
      </div>
      <div className="eng-two-col ig-spaced">
        <article className="eng-card"><h3>Observed deployment</h3><p>On 29–30 December 2026, commit-tagged GHCR images ran on EC2 with four running containers and a completed migration. HTTP 200, reported EC2 status checks and persisted report behavior were verified.</p></article>
        <article className="eng-card"><h3>Cloud resource scope</h3><p>All services ran on one VM. PostgreSQL ran as a container, not RDS; this demo used no CloudFront or managed load balancer. SSH tunneling kept the application private.</p></article>
      </div>
      <aside className="eng-note"><strong>Deployment status</strong><p>Successfully demonstrated privately on AWS EC2; no public live application is advertised. The EC2 instance was stopped at the last documented checkpoint.</p></aside>
    </>
  )
}

export default function ImpactGraph({ activeSection }: { activeSection: string }) {
  const { current, progress } = useSectionProgress(sectionIds, 'ig-', activeSection || 'overview')
  return (
    <div className="eng-page ig-page">
      <header className="eng-topbar"><div className="eng-container">
        <a className="eng-brand" href="#home">Tarunika</a>
        <a className="eng-back" href="#projects">← All projects</a>
        <a className="eng-top-contact" href={impactGraphRepo} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div><div className="portfolio-progress" aria-hidden="true"><span style={{width: progress + '%'}} /></div></header>
      <main id="main-content" tabIndex={-1}>
        <div className="eng-hero"><div className="eng-container">
          <div className="eng-hero-grid">
            <div>
              <p className="eng-eyebrow">Independent engineering project · October–December 2026</p>
              <h1>ImpactGraph<span>.</span></h1>
              <p className="eng-focus">API contract intelligence · Downstream dependency analysis · Release risk</p>
              <p className="eng-lead">I built an end-to-end developer tool that helps teams understand breaking API changes and their downstream consequences before releasing a new version. Go coordinates comparison and impact, Java evaluates risk, and React presents the resulting historical reports.</p>
              <div className="eng-hero-actions"><a className="eng-primary" href={impactGraphPath + '/demo'}>Explore release-risk demo ↓</a><a className="eng-secondary" href={impactGraphPath + '/architecture'}>System architecture</a></div>
              <ShareCaseStudy path={impactGraphPath} />
              <div className="eng-tags">{impactGraphStack.map(tech => <span key={tech}>{tech}</span>)}</div>
            </div>
            <div className="eng-hero-proof ig-hero-proof">
              <span className="eng-mini-label">Verified private EC2 scenario</span>
              <h2>How dependency data changes release risk</h2>
              <div className="ig-hero-scores"><div><span>Before match</span><strong>20<small>/100</small></strong></div><span aria-hidden="true">→</span><div><span>After match</span><strong>30<small>/100</small></strong></div></div>
              <p className="ig-hero-risk-label">MEDIUM · Review before release</p>
              <div className="eng-hero-proof-caption"><strong>One breaking change. One newly known impacted consumer.</strong><p>Observed in two independently saved demo analyses.</p></div>
            </div>
          </div>
          <div className="eng-metrics">
            {[['38', 'Frontend tests passed locally'], ['4', 'Logical database tables'], ['4', 'Running demo containers'], ['6', 'CI workflow jobs']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </div></div>
        <div className="eng-container eng-layout">
          <aside className="eng-sidebar"><nav aria-label="ImpactGraph case study sections"><h2>In this case study</h2>{impactGraphSections.map(([id, label]) => <a key={id} href={impactGraphPath + '/' + id} aria-current={current === id ? 'location' : undefined}>{label}</a>)}</nav><a className="eng-other" href={impactGraphRepo} target="_blank" rel="noopener noreferrer">Explore the ImpactGraph repository ↗</a></aside>
          <div className="eng-content">
            <CaseSection id="overview" title="Problem & ownership" description="A contract can change without an application team realizing that its existing consumers depend on it. ImpactGraph connects contract differences with explicit consumer dependencies to make release risk explainable.">
              <div className="eng-two-col">
                <article className="eng-card"><h3>Why I built it</h3><p>Different producer and consumer teams need to assess compatibility before release. A diff identifies what changed; a dependency registry explains who may be affected.</p></article>
                <article className="eng-card"><h3>What I implemented</h3><p>I independently designed the Go API and diff module, PostgreSQL repositories, Spring Boot analyzer, React workflow, test automation, container packaging and private AWS deployment.</p></article>
              </div>
              <div className="eng-simple-flow" aria-label="Compare contracts, match dependencies, assess risk, save report"><span>Compare contracts</span><b aria-hidden="true">→</b><span>Match dependencies</span><b aria-hidden="true">→</b><span>Assess risk</span><b aria-hidden="true">→</b><span>Save report</span></div>
              <aside className="eng-note"><strong>Scope</strong><p>Release-risk scoring is deterministic, not AI or predictive analytics. The project evaluates explicitly registered dependencies, not all live traffic or automatically discovered consumers.</p></aside>
            </CaseSection>
            <CaseSection id="product" title="Product walkthrough" description="Explore the analysis workflow, from specification editors through release-risk assessment and report history."><ProductWalkthrough /></CaseSection>
            <CaseSection id="architecture" title="System architecture" description="An independently testable comparison engine inside Go, a focused Java service, and a relational database behind a single browser-facing origin."><ArchitectureExplorer /></CaseSection>
            <CaseSection id="demo" title="Breaking change & consumer impact" description="Reproduce the observed field-removal scenario. Change the registry state to understand why risk changes even when the API diff stays identical."><RiskDemo /></CaseSection>
            <CaseSection id="database" title="Database design" description="Contracts and consumer dependencies describe the system; persisted analysis snapshots preserve the evidence at the time each analysis ran."><DatabaseDesign /></CaseSection>
            <CaseSection id="api" title="API orchestration & failure handling" description="The Go API coordinates the full analysis pipeline and separates validation, persistence and cross-service error handling."><ApiDetails /></CaseSection>
            <CaseSection id="pipeline" title="CI/CD & image publishing" description="GitHub Actions verifies each component and the assembled stack before building and publishing versioned container images."><Pipeline /></CaseSection>
            <CaseSection id="deployment" title="AWS deployment" description="The completed stack was demonstrated privately on a single Ubuntu EC2 instance using GHCR images and Docker Compose."><Deployment /></CaseSection>
            <CaseSection id="testing" title="Testing & validation" description="Verification at multiple layers: pure algorithms, HTTP boundaries, persistence, UI behavior, container integration and the cloud demonstration.">
              <div className="eng-two-col">{testEvidence.map(item => <article className="eng-card" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
              <p className="eng-caption">The frontend count is a recorded local test run, not a coverage percentage or claim that every later CI run passed.</p>
            </CaseSection>
            <CaseSection id="decisions" title="Engineering decisions & trade-offs" description="The most important part of this project was learning how technical boundaries, reliability decisions and operational constraints affect a real end-to-end system.">
              <div className="eng-decisions">{engineeringDecisions.map(item => <article className="eng-card" key={item.title}><h3>{item.title}</h3><div className="eng-two-col"><p><strong>Decision</strong>{item.choice}</p><p><strong>Trade-off</strong>{item.tradeoff}</p></div></article>)}</div>
              <aside className="eng-note"><strong>Future evolution</strong><p>Authentication and authorization, rate controls, a complete migration ledger, indexed and paginated reports, automated consumer discovery and release gating are potential next steps, not implemented production features.</p></aside>
            </CaseSection>
            <div className="eng-next"><span className="eng-mini-label">Explore the implementation</span><h2>ImpactGraph source code</h2><div className="eng-hero-actions"><a className="eng-primary" href={impactGraphRepo} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a><a className="eng-secondary" href={casePath}>AI Career Hub case study →</a><a className="eng-secondary" href="#projects">← All projects</a></div></div>
          </div>
        </div>
      </main>
      <footer className="eng-footer"><div className="eng-container"><span>Tarunika V · Engineering portfolio</span><a href="#home">Back to homepage ↑</a></div></footer>
    </div>
  )
}
