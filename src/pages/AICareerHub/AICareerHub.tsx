import { useState } from 'react'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import ShareCaseStudy from '../../components/ShareCaseStudy/ShareCaseStudy'
import { casePath, repositoryUrl, screenshots, layers, entities, endpoints, challenges } from '../../data/aiCareerHub'
import './AICareerHub.css'

const sections = [
  ['overview', 'Overview'], ['product', 'Product walkthrough'], ['architecture', 'System architecture'],
  ['database', 'Database design'], ['api', 'API & authentication'], ['deployment', 'AWS deployment'],
  ['testing', 'Testing & validation'], ['decisions', 'Challenges & decisions'],
] as const
const sectionIds = sections.map(([id]) => id)

const awsNodes = [
  { title: 'Browser', subtitle: 'HTTPS', detail: 'The browser used a single HTTPS CloudFront URL for the application and API.' },
  { title: 'CloudFront', subtitle: 'HTTPS entry point', detail: 'Default requests went to S3; the /api/* path behavior forwarded requests to Elastic Beanstalk. The Angular client used /api rather than a direct HTTP API hostname.' },
  { title: 'Amazon S3', subtitle: 'Angular static build', detail: 'Stores the production-built Angular frontend assets. CloudFront serves this origin for default routes.' },
  { title: 'Elastic Beanstalk', subtitle: '.NET 10 · EC2', detail: 'Hosts ASP.NET Core on an Amazon Linux 2023 environment backed by EC2. Production JWT and database settings were configured via environment properties.' },
  { title: 'Amazon RDS', subtitle: 'PostgreSQL', detail: 'Managed relational persistence accessed by the API through EF Core and Npgsql. EF migration history was verified directly on the Linux deployment environment.' },
]

function ScreenshotExplorer() {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const shot = screenshots[active]
  return (
    <div className="ach-gallery">
      <div className="ach-gallery-nav" aria-label="Application screenshots">
        {screenshots.map((item, index) => (
          <button key={item.src} type="button" aria-pressed={active === index} onClick={() => { setActive(index); setExpanded(false) }}>
            <span>{String(index + 1).padStart(2, '0')}</span>{item.title}
          </button>
        ))}
      </div>
      <div className="ach-gallery-main">
        <div className="ach-screenshot-toolbar"><span className="ach-window-dots" aria-hidden="true"><i /><i /><i /></span><span>AI Career Hub / {shot.title}</span><span>{active + 1} / {screenshots.length}</span></div>
        <button type="button" className="ach-screenshot" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-label={expanded ? 'Fit screenshot' : 'Expand screenshot'}>
          <img className={expanded ? 'ach-image-expanded' : ''} src={shot.src} alt={'AI Career Hub — ' + shot.title} loading="lazy" decoding="async" />
        </button>
        <div className="ach-gallery-caption">
          <div><h3>{shot.title}</h3><p>{shot.description}</p></div>
          <div className="ach-pager"><button type="button" aria-label="Previous screenshot" onClick={() => {setActive((active + screenshots.length - 1) % screenshots.length); setExpanded(false)}}>←</button><button type="button" aria-label="Next screenshot" onClick={() => {setActive((active + 1) % screenshots.length); setExpanded(false)}}>→</button></div>
        </div>
      </div>
    </div>
  )
}

function Architecture() {
  const [active, setActive] = useState(2)
  return (
    <div className="ach-panel ach-interactive">
      <div className="ach-panel-heading"><h3>Request path through the application</h3><span>Select a layer to inspect it</span></div>
      <div className="ach-layer-flow">
        {layers.map((layer, index) => (
          <div className="ach-layer-step" key={layer.name}>
            {index > 0 && <span className="ach-flow-arrow" aria-hidden="true">↓</span>}
            <button type="button" className="ach-layer-node" aria-pressed={active === index} onClick={() => setActive(index)}>
              <span className="ach-node-number">{String(index + 1).padStart(2, '0')}</span><strong>{layer.name}</strong><span className="ach-layer-tag">{layer.tag}</span>
            </button>
          </div>
        ))}
      </div>
      <div className="ach-inspector" aria-live="polite"><span className="ach-eyebrow">{layers[active].tag}</span><h3>{layers[active].name}</h3><p>{layers[active].detail}</p></div>
      <p className="ach-caption">Responses travel back through the application layers. DTOs keep the public contract separate from persistence entities.</p>
    </div>
  )
}

function Database() {
  const [active, setActive] = useState(0)
  const entityNode = (index: number) => {
    const entity = entities[index]
    return <button key={entity.name} type="button" className="ach-entity" aria-pressed={active === index} onClick={() => setActive(index)}>
      <strong>{entity.name}</strong><span>{entity.fields.map(field => <span key={field}>{field}</span>)}</span>
    </button>
  }
  return (
    <div className="ach-panel ach-interactive">
      <div className="ach-panel-heading"><h3>Relational domain model</h3><span>Select an entity to explore it</span></div>
      <div className="ach-erd">
        <div className="ach-erd-root">{entityNode(0)}</div>
        <div className="ach-erd-branches">
          <div><span className="ach-edge-label">1 : 0…1</span>{entityNode(1)}</div>
          <div><span className="ach-edge-label">1 : many</span>{entityNode(2)}</div>
          <div><span className="ach-edge-label">User-owned</span>{entityNode(3)}</div>
        </div>
        <div className="ach-erd-descendants">
          <span className="ach-edge-label">Resume → one-to-many child records</span>
          <div>{entityNode(4)}{entityNode(5)}{entityNode(6)}</div>
        </div>
      </div>
      <div className="ach-inspector" aria-live="polite"><span className="ach-eyebrow">Entity detail</span><h3>{entities[active].name}</h3><p>{entities[active].detail}</p></div>
      <p className="ach-caption">Simplified logical ERD based on the implemented domain entities. It does not claim to reproduce every column, constraint or physical table name.</p>
    </div>
  )
}

function ApiExplorer() {
  const [active, setActive] = useState(2)
  const endpoint = endpoints[active]
  return (
    <div className="ach-panel">
      <div className="ach-panel-heading"><h3>Selected API endpoints</h3><span>Inspect a documented request</span></div>
      <div className="ach-api-grid">
        <div className="ach-api-list">
          {endpoints.map((item, index) => (
            <button type="button" key={item.path} aria-pressed={active === index} onClick={() => setActive(index)}><span className={'ach-method ach-method-' + item.method.toLowerCase()}>{item.method}</span><code>{item.path}</code></button>
          ))}
        </div>
        <div className="ach-api-detail" aria-live="polite">
          <span className="ach-eyebrow">{endpoint.auth}</span><h3>{endpoint.purpose}</h3><p>{endpoint.detail}</p>
          <div className="ach-code-label">Illustrative request</div>
          <pre><code>{endpoint.example}</code></pre>
        </div>
      </div>
      <p className="ach-caption">Documentation only; these controls do not make network requests. Examples contain no real credentials.</p>
    </div>
  )
}

function AwsArchitecture() {
  const [active, setActive] = useState(1)
  const node = (index: number) => <button type="button" className={'ach-aws-node ach-aws-node-' + index} aria-pressed={active === index} onClick={() => setActive(index)}><strong>{awsNodes[index].title}</strong><span>{awsNodes[index].subtitle}</span></button>
  return (
    <div className="ach-panel">
      <div className="ach-panel-heading"><h3>Deployed browser-to-database path</h3><span>Select an AWS component</span></div>
      <div className="ach-aws-flow">
        {node(0)}<span className="ach-aws-connector">↓ HTTPS</span>{node(1)}
        <div className="ach-aws-branches">
          <div><span className="ach-aws-connector">↓ Default (*)</span>{node(2)}<span className="ach-aws-origin-note">Static frontend</span></div>
          <div><span className="ach-aws-connector">↓ /api/*</span>{node(3)}<span className="ach-aws-connector">↓ EF Core / Npgsql</span>{node(4)}</div>
        </div>
      </div>
      <div className="ach-inspector" aria-live="polite"><span className="ach-eyebrow">{awsNodes[active].subtitle}</span><h3>{awsNodes[active].title}</h3><p>{awsNodes[active].detail}</p></div>
      <p className="ach-caption">Historical deployment topology, not currently running infrastructure.</p>
    </div>
  )
}

function SectionHeading({ id, title, description }: { id: string; title: string; description: string }) {
  return <header className="ach-section-heading"><h2 id={'ach-title-' + id}>{title}</h2><p>{description}</p></header>
}

export default function AICareerHub({ activeSection }: { activeSection: string }) {
  const { current, progress } = useSectionProgress(sectionIds, 'ach-', activeSection || 'overview')
  return (
    <div className="ach-page">
      <header className="ach-topbar">
        <div className="ach-container ach-topbar-inner"><a className="ach-brand" href="#home">Tarunika</a><a className="ach-back" href="#projects">← All projects</a><a className="ach-top-github" href={repositoryUrl} target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <div className="portfolio-progress" aria-hidden="true"><span style={{ width: progress + '%' }} /></div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <div className="ach-hero">
          <div className="ach-container ach-hero-grid">
            <div>
              <div className="ach-eyebrow">Independent full-stack project · 2026</div>
              <h1>AI Career Hub<span>.</span></h1>
              <p className="ach-lead">A career-management platform engineered from interface to relational data model to AWS infrastructure.</p>
              <p className="ach-status"><span aria-hidden="true" /> Previously deployed on AWS · Recorded case study</p>
              <div className="ach-hero-actions"><a className="ach-primary" href={casePath + '/product'}>Explore the application ↓</a><a className="ach-secondary" href={repositoryUrl} target="_blank" rel="noreferrer">View source ↗</a></div>
              <ShareCaseStudy path={casePath} />
              <div className="ach-tags">{['Angular 20', 'ASP.NET Core 10', 'C#', 'PostgreSQL', 'EF Core', 'JWT', 'AWS'].map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
            <div className="ach-cover">
              <div className="ach-cover-top"><span className="ach-window-dots" aria-hidden="true"><i /><i /><i /></span><span>Application dashboard</span></div>
              <img src={screenshots[0].src} alt="Actual AI Career Hub application dashboard" decoding="async" />
              <div className="ach-cover-bottom"><span>Captured during project validation</span><a href={casePath + '/product'}>See all screenshots →</a></div>
            </div>
          </div>
          <div className="ach-container ach-stats">
            <div><strong>51 / 51</strong><span>Backend tests passed</span></div><div><strong>4</strong><span>Core AWS services</span></div><div><strong>7</strong><span>Domain entities shown</span></div><div><strong>201 / 200</strong><span>Registration / login on AWS</span></div>
          </div>
        </div>
        <div className="ach-container ach-layout">
          <aside className="ach-sidebar">
            <nav aria-label="Case study sections">
              <h2>In this case study</h2>
              {sections.map(([id, label]) => <a key={id} href={casePath + '/' + id} aria-current={current === id ? 'location' : undefined}>{label}</a>)}
            </nav>
            <a className="ach-repo-link" href={repositoryUrl} target="_blank" rel="noreferrer">Explore repository ↗</a>
          </aside>
          <div className="ach-content">
            <section id="ach-overview" aria-labelledby="ach-title-overview">
              <SectionHeading id="overview" title="Problem & approach" description="Job searching combines fragmented records: resumes, professional details and application tracking. AI Career Hub brings those workflows into one authenticated workspace." />
              <div className="ach-card-grid">
                <article className="ach-card"><h3>What I built</h3><p>Designed the Angular interface, ASP.NET Core API, relational data model, authentication, testing and deployment. This independent project demonstrates end-to-end engineering ownership.</p></article>
                <article className="ach-card"><h3>Key design goal</h3><p>Keep the client, application logic and persistence independent, while making the career profile, resume content and application tracker work together.</p></article>
              </div>
              <div className="ach-note"><strong>Deployment status</strong><p>AWS resources were terminated after successful validation to avoid recurring hosting costs. The screenshots and source code preserve the project evidence; there is no live application link.</p></div>
            </section>
            <section id="ach-product" aria-labelledby="ach-title-product">
              <SectionHeading id="product" title="Product walkthrough" description="Explore the actual application screens and the workflows behind them." />
              <ScreenshotExplorer />
            </section>
            <section id="ach-architecture" aria-labelledby="ach-title-architecture">
              <SectionHeading id="architecture" title="System architecture" description="A layered API with clear boundaries between the user interface, HTTP contracts, business logic and persistence." />
              <Architecture />
              <div className="ach-card-grid"><article className="ach-card"><h3>Dependency injection</h3><p>Constructor-injected interfaces decouple services and repositories, making their behavior easier to test and change.</p></article><article className="ach-card"><h3>Predictable API errors</h3><p>Centralized exception handling and standardized error responses support consistent client-side loading, success and failure states.</p></article></div>
            </section>
            <section id="ach-database" aria-labelledby="ach-title-database">
              <SectionHeading id="database" title="Database design" description="The relational model separates identity, career data, resume sections and tracked job applications rather than storing everything in a single record." />
              <Database />
              <div className="ach-card-grid"><article className="ach-card"><h3>Data integrity</h3><p>The User email is normalized and checked for duplicates, with a unique index at the database level as the final constraint.</p></article><article className="ach-card"><h3>Schema evolution</h3><p>EF Core migrations versioned the schema as password hashing, profiles, structured resumes and job applications were added.</p></article></div>
            </section>
            <section id="ach-api" aria-labelledby="ach-title-api">
              <SectionHeading id="api" title="API & authentication" description="DTO-based REST contracts, protected routes and a request lifecycle that keeps identity and persistence details out of the public response." />
              <ApiExplorer />
              <div className="ach-panel ach-auth">
                <h3>JWT authentication flow</h3>
                <ol>{['Submit login credentials', 'Verify stored password hash', 'Issue signed JWT with identity claims', 'Send Bearer JWT on protected request', 'Validate token and authorize endpoint', 'Return user-scoped data through DTO'].map(step => <li key={step}>{step}</li>)}</ol>
                <p>Passwords use ASP.NET Identity PasswordHasher. A missing, invalid or expired token can be rejected before the controller executes. JWT secrets and production connection strings stay in environment configuration.</p>
              </div>
            </section>
            <section id="ach-deployment" aria-labelledby="ach-title-deployment">
              <SectionHeading id="deployment" title="AWS deployment" description="I deployed the frontend, API and database using a single HTTPS browser origin, then validated the user journey in the deployed environment." />
              <AwsArchitecture />
              <div className="ach-panel ach-deploy-steps">
                <h3>Deployment sequence</h3>
                <ol>
                  <li><strong>Prepare persistence</strong><p>Configure RDS PostgreSQL, connection settings and validate EF Core migration history.</p></li>
                  <li><strong>Deploy the API</strong><p>Publish ASP.NET Core 10 to Elastic Beanstalk on Amazon Linux, set environment properties and verify Swagger and environment health.</p></li>
                  <li><strong>Publish the Angular build</strong><p>Build production assets with the relative API base and upload the generated frontend to S3.</p></li>
                  <li><strong>Configure CloudFront routing</strong><p>Use the S3 default origin and Elastic Beanstalk for /api/*, then validate SPA routing and authenticated API requests.</p></li>
                  <li><strong>Validate and retire the environment</strong><p>Exercise registration, login and career workflows; preserve screenshots and remove the AWS resources after validation.</p></li>
                </ol>
                <div className="ach-code-label">Angular production configuration</div><pre><code>{"export const environment = {\n  production: true,\n  apiUrl: '/api'\n};"}</code></pre>
              </div>
            </section>
            <section id="ach-testing" aria-labelledby="ach-title-testing">
              <SectionHeading id="testing" title="Testing & validation" description="Automated backend testing, Angular component tests and deployed browser testing were used to verify different parts of the application." />
              <div className="ach-test-result"><div><span className="ach-eyebrow">Recorded backend test run · xUnit</span><strong>51 / 51</strong><p>0 failed · 0 skipped</p></div><div className="ach-test-bar"><span>100% of recorded backend tests passed</span><div><i /></div><small>Test pass rate, not code-coverage percentage.</small></div></div>
              <div className="ach-card-grid"><article className="ach-card"><h3>Backend service & integration tests</h3><p>Service-level rules plus application-host tests using test configuration and isolated persistence where appropriate.</p></article><article className="ach-card"><h3>Frontend component tests</h3><p>Jasmine and Karma exercised Job Tracker loading, filtering, creation, editing, deletion and error handling. The recorded intermediate run had 21 of 22 passing; no final all-pass count is claimed.</p></article><article className="ach-card"><h3>Deployed browser smoke test</h3><p>Registered, logged in and exercised dashboard, career profile, resume management and job tracking through CloudFront.</p></article><article className="ach-card"><h3>API diagnostics</h3><p>Used Swagger, application logs and EC2 diagnostics to isolate API, database configuration and infrastructure issues.</p></article></div>
            </section>
            <section id="ach-decisions" aria-labelledby="ach-title-decisions">
              <SectionHeading id="decisions" title="Engineering challenges & decisions" description="The most useful lessons came from diagnosing failures across application code, database migrations and cloud infrastructure." />
              <div className="ach-challenges">{challenges.map(item => <article key={item.title} className="ach-card ach-challenge"><h3>{item.title}</h3><div><p><strong>Problem</strong>{item.problem}</p><p><strong>Approach</strong>{item.solution}</p><p><strong>Outcome</strong>{item.result}</p></div></article>)}</div>
            </section>
            <div className="ach-final"><h2>Explore the implementation</h2><p>The repository is the source of truth for the application code. This case study documents the system, recorded validation and engineering trade-offs.</p><div className="ach-hero-actions"><a className="ach-primary" href={repositoryUrl} target="_blank" rel="noreferrer">View GitHub repository ↗</a><a className="ach-secondary" href="#projects">← Back to projects</a></div></div>
          </div>
        </div>
      </main>
      <footer className="ach-footer"><div className="ach-container"><span>Tarunika V · Engineering portfolio</span><a href="#home">Back to homepage ↑</a></div></footer>
    </div>
  )
}
