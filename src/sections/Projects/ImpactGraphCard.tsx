import { impactGraphPath } from '../../data/projectRoutes'
import './ImpactGraphCard.css'

export default function ImpactGraphCard() {
  return (
    <article className="featured-project ig-home-card">
      <div className="project-content">
        <div className="project-label">
          <span>PERSONAL ENGINEERING PROJECT</span>
          <span className="project-status">AWS private demo verified</span>
        </div>
        <h3>ImpactGraph</h3>
        <p className="project-description">
          An API change intelligence platform that detects breaking OpenAPI
          changes, identifies affected registered consumers, evaluates release
          risk and preserves analysis results as historical reports.
        </p>
        <ul className="project-features-list">
          <li>Go API with a reusable, versioned OpenAPI comparison module</li>
          <li>Endpoint and field-level consumer dependency matching in PostgreSQL</li>
          <li>Java 21 / Spring Boot risk analyzer with graceful failure handling</li>
          <li>React dashboard, Docker Compose, GitHub Actions, GHCR and AWS EC2</li>
        </ul>
        <div className="project-tech">
          {['Go', 'Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'GitHub Actions', 'AWS EC2'].map(tech => <span key={tech}>{tech}</span>)}
        </div>
        <div className="project-actions case-project-actions">
          <a className="project-button" href={impactGraphPath}>View ImpactGraph Case Study ↗</a>
          <a className="project-button case-secondary-button" href={impactGraphPath + '/demo'}>Try the release-risk example</a>
          <a className="project-button case-secondary-button" href="https://github.com/Tarunika21/ImpactGraph" target="_blank" rel="noopener noreferrer">ImpactGraph GitHub ↗</a>
        </div>
      </div>
      <div className="ig-home-preview">
        <p className="ig-home-eyebrow">Observed release-risk demonstration</p>
        <div className="ig-home-operation"><code>GET /users/&#123;id&#125;</code><span>v1 → v2</span></div>
        <div className="ig-home-change"><span aria-hidden="true">−</span><div><strong>name: string</strong><small>Response field removed · breaking change</small></div></div>
        <div className="ig-home-score-grid">
          <div><span>Before registration</span><strong>20<span>/100</span></strong><small>0 impacted consumers</small></div>
          <div><span>After registration</span><strong>30<span>/100</span></strong><small>1 impacted consumer</small></div>
        </div>
        <div className="ig-home-foot"><span>MEDIUM</span><p>Same API change, now with a known downstream dependency.</p></div>
        <a href={impactGraphPath + '/demo'}>Explore how the impact is calculated <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  )
}
