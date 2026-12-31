import './About.css'

const engineeringAreas = [
  { title: 'Frontend architecture', description: 'Build reusable Angular and Preact micro-frontends, manage asynchronous data with NgRx and RxJS, and integrate REST and GraphQL APIs.' },
  { title: 'Backend & data engineering', description: 'Build ASP.NET Core APIs and optimize data access in enterprise applications. Independently extended my backend experience with Go, Java/Spring Boot and PostgreSQL in ImpactGraph.' },
  { title: 'Cloud & application quality', description: 'Test and validate features before QA handoff. Independently deployed AI Career Hub using managed AWS services and ImpactGraph using Docker Compose, GHCR images and a private EC2 environment.' },
]

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-container">
        <div className="section-heading">
          <p>ABOUT ME</p>
          <h2>From implementation to measurable outcomes.</h2>
        </div>
        <div className="about-grid">
          <div className="about-content">
            <p className="about-intro">
              I am a software engineer at London Stock Exchange Group, working across enterprise financial search and analytics applications.
              Beyond feature delivery, I focus on maintainability, application performance and reliable integration between system layers.
            </p>
            <div className="engineering-areas">
              {engineeringAreas.map(area => (
                <article className="engineering-area" key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
          <article className="performance-panel" aria-labelledby="performance-title">
            <p className="performance-context">LSEG · Private Markets</p>
            <h3 id="performance-title">Improving database query performance</h3>
            <p>Reduced an API query time by introducing materialized views for the relevant analytics workload.</p>
            <figure className="performance-chart" aria-label="Query time before approximately 6 seconds, after approximately 2 seconds">
              <div className="performance-row">
                <div className="performance-label"><span>Before</span><strong>~6s</strong></div>
                <div className="performance-track"><div className="performance-bar before" /></div>
              </div>
              <div className="performance-row">
                <div className="performance-label"><span>After</span><strong>~2s</strong></div>
                <div className="performance-track"><div className="performance-bar after" /></div>
              </div>
            </figure>
            <div className="performance-result">
              <strong>~67%</strong>
              <span>reduction in the measured query time</span>
            </div>
            <p className="performance-disclaimer">Approximate measurements for the optimized query; not an overall platform-wide benchmark.</p>
            <a className="about-case-link" href="#/projects/private-markets/deep-dive">Explore the optimization technique ↗</a>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About
