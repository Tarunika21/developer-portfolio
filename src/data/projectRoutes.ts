// Small route table shared by homepage links and lazy-loaded case studies.
export const casePath = '#/projects/ai-career-hub'
export const impactGraphPath = '#/projects/impactgraph'

export const enterpriseRoutes = [
  { slug: 'private-markets', title: 'Private Markets Analytics Platform' },
  { slug: 'advanced-events-search', title: 'Advanced Events Search' },
] as const

export function enterprisePath(slug: string) {
  return '#/projects/' + slug
}
