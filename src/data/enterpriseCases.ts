export type EnterpriseCase = {
  slug: string
  title: string
  focus: string
  overview: string
  problem: string
  ownership: string
  stack: string[]
  metrics: { value: string; label: string }[]
  architecture: { title: string; role: string; detail: string }[]
  contributions: { title: string; detail: string }[]
  decisions: { title: string; approach: string; tradeoff: string }[]
  quality: { title: string; detail: string }[]
}

export const enterpriseCases: EnterpriseCase[] = [
  {
    slug: 'private-markets',
    title: 'Private Markets Analytics Platform',
    focus: 'Micro-frontend engineering · APIs · performance',
    overview: 'Financial analytics workflows implemented across reusable micro-frontends, ASP.NET Core backend components and data integration. My contributions included building widgets, integrating APIs and improving query and application performance.',
    problem: 'Analytics interfaces need to present data through maintainable components, support interactive filtering and pagination, and avoid unnecessary waiting when retrieving expensive data.',
    ownership: 'I contributed to the full-stack implementation of features, from reusable Preact widgets through backend/API changes and database-query optimization, within a broader enterprise engineering team.',
    stack: ['Preact', 'TypeScript', 'Zustand', 'Micro Frontends', 'ASP.NET Core', 'GraphQL', 'SQL', 'Materialized views'],
    metrics: [
      { value: '5', label: 'New micro-frontend widgets' },
      { value: '5+', label: 'Backend/API components' },
      { value: '~67%', label: 'Reduction in one optimized query time' },
      { value: '~3s', label: 'Application load time achieved' },
    ],
    architecture: [
      { title: 'Host application', role: 'Composition', detail: 'Micro-frontends allow larger applications to integrate reusable feature modules. This diagram illustrates the architectural boundary, not the proprietary host implementation.' },
      { title: 'Preact widgets', role: 'User interface', detail: 'I developed data-driven widgets with filtering and pagination, using reusable UI modules and the enterprise design system.' },
      { title: 'State & data integration', role: 'Feature state', detail: 'Widget-level state management, including Zustand, and GraphQL integration coordinate UI interactions with data retrieval.' },
      { title: 'ASP.NET Core APIs', role: 'Backend', detail: 'I developed and enhanced backend/API components supporting analytics workflows and the frontend data requirements.' },
      { title: 'Relational data layer', role: 'Persistence', detail: 'Query optimization included using materialized views to improve a specific expensive query. Database and internal schema details are intentionally excluded.' },
    ],
    contributions: [
      { title: 'Reusable analytics widgets', detail: 'Built five new micro-frontend financial analytics widgets and enhanced existing reusable components. The work included filtering, pagination and integration into the larger application.' },
      { title: 'Backend and API integration', detail: 'Built five or more ASP.NET Core backend/API components and integrated GraphQL workflows between the UI and backend services.' },
      { title: 'Query performance', detail: 'Introduced materialized views for an analytics workload, lowering the measured API query time from approximately six seconds to two seconds.' },
      { title: 'Loading and responsiveness', detail: 'Used lazy loading to achieve application load time within approximately three seconds, and caching to improve API responsiveness. No numerical caching improvement is claimed.' },
    ],
    decisions: [
      { title: 'Materialized views for expensive reads', approach: 'Use precomputed results for the relevant analytics query instead of repeatedly doing the same expensive query work.', tradeoff: 'Materialized results improve read performance but need an appropriate refresh strategy to balance freshness against computation and storage cost.' },
      { title: 'Lazy loading and caching', approach: 'Defer nonessential application work until needed, and reuse cached API responses where appropriate.', tradeoff: 'Lazy loading can shift some cost to later interactions. Caching must account for freshness and invalidation; the actual cache design is not disclosed.' },
      { title: 'Reusable feature boundaries', approach: 'Build focused micro-frontend widgets with reusable UI and explicit API integration.', tradeoff: 'Composition improves reuse and maintainability but requires compatible contracts, consistent integration and careful state ownership.' },
    ],
    quality: [
      { title: 'Feature validation', detail: 'Developed unit tests for owned features and performed end-to-end validation before QA handoff.' },
      { title: 'Integration review', detail: 'Reviewed frontend and backend changes, including how UI modules and API changes integrate.' },
      { title: 'Release collaboration', detail: 'Worked within Agile delivery cycles and coordinated changes and validation with the wider engineering and QA team.' },
    ],
  },
  {
    slug: 'advanced-events-search',
    title: 'Advanced Events Search',
    focus: 'Angular · Reactive state · Production reliability',
    overview: 'An enterprise financial events search application supporting a large desktop and mobile user base. My work focused on production feature delivery, API integration, reactive state management and defect resolution.',
    problem: 'A data-driven search experience needs predictable asynchronous behavior, responsive interfaces and dependable handling of errors and changes in user input.',
    ownership: 'I delivered and enhanced features, integrated GraphQL APIs, maintained unit tests and resolved production issues through root-cause analysis and end-to-end validation. I contributed within the larger application team.',
    stack: ['Angular', 'TypeScript', 'NgRx', 'RxJS', 'GraphQL', 'Responsive UI', 'Unit testing'],
    metrics: [
      { value: '100K+', label: 'Users supported by the application' },
      { value: '~20', label: 'Production features delivered' },
      { value: '100+', label: 'Production issues resolved' },
      { value: '90%+', label: 'Unit-test coverage on owned features' },
    ],
    architecture: [
      { title: 'Responsive Angular UI', role: 'Interaction', detail: 'Search and financial event workflows are presented through Angular components across desktop and mobile views.' },
      { title: 'NgRx state', role: 'State management', detail: 'State management supports predictable transitions between user interactions, data loading and rendered results.' },
      { title: 'RxJS workflows', role: 'Asynchronous data', detail: 'Reactive streams support coordination of asynchronous API data and component interactions.' },
      { title: 'GraphQL integration', role: 'API boundary', detail: 'Integrated GraphQL APIs to retrieve data for feature workflows. Private schema, endpoints and backend design are excluded.' },
      { title: 'Rendered results', role: 'UI feedback', detail: 'Data and state drive search presentation, loading states and error handling. This is a simplified conceptual request-and-response flow.' },
    ],
    contributions: [
      { title: 'Search feature delivery', detail: 'Delivered approximately twenty production features for the financial events search application across data presentation and user workflows.' },
      { title: 'Reactive application state', detail: 'Integrated GraphQL APIs and implemented application state management using NgRx and RxJS.' },
      { title: 'Production issue resolution', detail: 'Resolved more than one hundred production issues through root-cause analysis, fixes and end-to-end validation.' },
      { title: 'Automated testing', detail: 'Maintained unit-test coverage above ninety percent for developed features and carried out developer-side end-to-end checks before QA handoff.' },
    ],
    decisions: [
      { title: 'Predictable search state', approach: 'Use NgRx and RxJS to coordinate state and asynchronous data rather than letting complex interactions become disconnected.', tradeoff: 'Centralized and reactive state improves traceability but adds state-management concepts and code that must be kept consistent.' },
      { title: 'GraphQL as a feature data boundary', approach: 'Integrate GraphQL workflows and keep the interface focused on presenting feature data.', tradeoff: 'Client integration depends on the API contract; loading, errors and response changes need explicit handling.' },
      { title: 'Root-cause-first defect resolution', approach: 'Investigate reported behavior across UI, state and API integration, then implement a focused fix and validate the affected workflow.', tradeoff: 'A quick symptom-only fix may be faster initially, but root-cause analysis helps reduce the risk of incomplete or recurring fixes.' },
    ],
    quality: [
      { title: 'Unit tests on owned features', detail: 'Maintained more than ninety percent unit-test coverage on developed features. This is not a claim about coverage across the entire product.' },
      { title: 'Developer end-to-end checks', detail: 'Validated feature and defect-fix workflows before passing changes to QA. QA owns formal regression testing.' },
      { title: 'Code review and production support', detail: 'Participated in pull-request reviews, investigated production issues and contributed to reliable release delivery.' },
    ],
  },
]

export function enterprisePath(slug: string) {
  return '#/projects/' + slug
}
