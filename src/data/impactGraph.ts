export const impactGraphRepo = 'https://github.com/Tarunika21/ImpactGraph'
export const impactGraphStack = ['Go', 'Java 21', 'Spring Boot', 'React', 'TypeScript', 'Vite', 'PostgreSQL 17', 'Docker Compose', 'Nginx', 'GitHub Actions', 'GHCR', 'AWS EC2']
export const impactGraphSections = [
  ['overview', 'Overview'],
  ['product', 'Product walkthrough'],
  ['architecture', 'System architecture'],
  ['demo', 'Breaking change & risk demo'],
  ['database', 'Database design'],
  ['api', 'API & failure handling'],
  ['pipeline', 'CI/CD pipeline'],
  ['deployment', 'AWS deployment'],
  ['testing', 'Testing & validation'],
  ['decisions', 'Engineering decisions'],
] as const

export const architectureNodes = {
  browser: { title: 'React + TypeScript', role: 'Browser', detail: 'A Vite-built SPA with JSON editors, API comparison, consumer impact, risk cards, report history and report-derived dashboard metrics. A shared typed fetch client handles HTTP errors and cancellation.' },
  nginx: { title: 'Nginx', role: 'Web container', detail: 'Serves the compiled React application and forwards relative API requests through the same origin to the Go service. The browser does not call the Java analyzer or PostgreSQL directly.' },
  go: { title: 'Go HTTP API', role: 'Workflow coordinator', detail: 'Validates requests, calls the in-process diff module, queries registered dependencies, matches breaking changes, requests risk scoring, and persists report snapshots. Handlers, services, repositories and clients are separated.' },
  diff: { title: 'OpenAPI diff module', role: 'In-process Go library', detail: 'Versioned reusable Go package comparing contract structures, including tested response-field removals, additions, type changes and nested changes. The package is linked into the API binary, not deployed as another container.' },
  db: { title: 'PostgreSQL 17', role: 'Persistence', detail: 'Four logical tables hold contract versions, consumers, endpoint/field dependencies and historical reports. Go uses pgx pooling and parameterized repository queries. A migration job initializes the schema.' },
  analyzer: { title: 'Spring Boot analyzer', role: 'Separate HTTP service', detail: 'Java 21 service receives breaking/non-breaking change counts and distinct impacted consumer IDs as a count. It returns a deterministic score, severity and recommendation. If unavailable, Go still saves comparison and impact with riskStatus=unavailable.' },
} as const

export type ArchitectureNodeId = keyof typeof architectureNodes

export const screenshotItems = [
  { file: '04-dashboard.png', title: 'Overview', description: 'Report-derived totals, analyzed services, breaking changes and impacted entries.' },
  { file: '05-api-comparison.png', title: 'API comparison', description: 'Side-by-side old and new JSON specifications.' },
  { file: '06-breaking-changes.png', title: 'Breaking changes', description: 'Detected field removal and compatibility classification.' },
  { file: '07-risk-assessment.png', title: 'Risk assessment', description: 'Observed risk of 30/100, MEDIUM, after a matching consumer was registered.' },
  { file: '08-consumer-impact.png', title: 'Consumer impact', description: 'The frontend-app dependency matches GET /users/{id} and the removed name field.' },
  { file: '09-report-history.png', title: 'Report history', description: 'Saved analysis snapshots with service/version metadata.' },
  { file: '10-report-details.png', title: 'Report details', description: 'Expanded report with stored risk, detected change and affected consumer.' },
  { file: '01-aws-ec2.png', title: 'AWS EC2', description: 'AWS EC2 instance used for the private ImpactGraph demonstration.' },
  { file: '02-docker-containers.png', title: 'Docker containers', description: 'Docker Compose runtime status for the application services and database.' },
  { file: '03-server-verification.png', title: 'Server verification', description: 'Deployment verification from the EC2 server after starting the application stack.' },
] as const

export const endpointGroups = [
  { method: 'POST', path: '/api/v1/compare', purpose: 'Compare supplied old/new specifications without saving a report.' },
  { method: 'GET / POST', path: '/api/v1/contracts', purpose: 'List and register producer contract versions.' },
  { method: 'GET / POST', path: '/api/v1/consumers', purpose: 'List and register consumer identities.' },
  { method: 'GET / POST', path: '/api/v1/dependencies', purpose: 'List and register endpoint/field dependencies.' },
  { method: 'POST', path: '/api/v1/impact', purpose: 'Match changes against supplied consumer dependencies.' },
  { method: 'POST', path: '/api/v1/impact/stored', purpose: 'Match changes against dependencies stored for a service.' },
  { method: 'POST', path: '/api/v1/analyze', purpose: 'Compare, match, score risk and persist a report.' },
  { method: 'GET', path: '/api/v1/reports', purpose: 'Read saved reports, optionally filtered by service.' },
  { method: 'GET', path: '/api/v1/reports/{id}', purpose: 'Read an individual saved snapshot.' },
  { method: 'GET', path: '/health', purpose: 'Go service liveness.' },
  { method: 'POST', path: '/api/v1/risk/analyze', purpose: 'Internal Java scoring endpoint; not exposed as a public API.' },
] as const

export const testEvidence = [
  { title: 'Go API & reusable package', detail: 'Table-driven comparison and matching tests, validation, analyzer-client failure cases, fake HTTP/repositories, PostgreSQL integration tests and independent module verification.' },
  { title: 'Java analyzer', detail: 'Scoring service and health controller tests, verified with Maven in CI.' },
  { title: 'React UI', detail: '38 tests in six files for the final recorded local frontend run. Vitest, React Testing Library, API mocks, report detail states and dashboard refresh; lint and build also passed.' },
  { title: 'Container integration', detail: 'GitHub Actions checks both services, executes a sample analysis, checks 20/100 MEDIUM and retrieves the saved result before publishing images.' },
  { title: 'Private AWS demo', detail: 'EC2 health checks, running containers, completed migration, HTTP 200, persisted reports, and actual 20/100 → 30/100 risk demonstration.' },
] as const

export const engineeringDecisions = [
  { title: 'Reusable comparison module', choice: 'Keep the diff engine independent of HTTP and persistence so it can be tested and versioned as a Go package.', tradeoff: 'Requires separate module versioning and compatibility checks.' },
  { title: 'Explicit consumer registry', choice: 'Store known consumer dependencies by producer, endpoint and field. Matching is transparent and explainable.', tradeoff: 'Cannot discover unregistered clients automatically; accuracy depends on complete registry data.' },
  { title: 'Separate risk service', choice: 'Use a stateless Java/Spring Boot policy engine with a narrow HTTP contract.', tradeoff: 'Adds latency, resources and another failure boundary; a Go-only implementation would be simpler.' },
  { title: 'Historical report snapshots', choice: 'Preserve comparison, impact, risk and riskStatus together at analysis time.', tradeoff: 'Storage and report retrieval need indexing, retention and pagination as volume grows.' },
  { title: 'Graceful degradation', choice: 'Save core comparison and impact if risk scoring is unavailable; never represent an unavailable score as zero.', tradeoff: 'A report without risk needs a clear unavailable state and a later rerun if scoring is required.' },
  { title: 'Private, single-host deployment', choice: 'Use versioned container images, Docker Compose and SSH-tunneled access to EC2 for a small demonstration.', tradeoff: 'Not a highly available or public production service; authentication, HTTPS ingress and multi-host operation are future work.' },
] as const
