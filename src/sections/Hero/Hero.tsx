import './Hero.css'

const metrics = [
  { value: '50+', label: 'Production features delivered' },
  { value: '20+', label: 'APIs developed' },
  { value: '100K+', label: 'Users supported by enterprise applications' },
  { value: '150+', label: 'Production issues resolved' },
  { value: '90%+', label: 'Unit test coverage on owned features' },
  { value: '2+ years', label: 'Professional engineering experience' },
]

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-role">Full-Stack Software Engineer · LSEG</p>
          <h1 id="hero-title">Tarunika <span>V</span></h1>
          <h2>Building reliable applications, from interface to infrastructure.</h2>
          <p className="hero-description">
            I develop enterprise financial applications and independently build
            full-stack systems — from responsive interfaces and API design to
            relational databases, automated testing and AWS deployment.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="primary-button">Explore my work <span aria-hidden="true">↗</span></a>
            <a href="/resume/Tarunika_V_Resume.pdf" target="_blank" rel="noreferrer" className="secondary-button">Resume</a>
            <a href="https://github.com/Tarunika21" target="_blank" rel="noreferrer" className="secondary-button">GitHub</a>
          </div>
          <div className="hero-tech" aria-label="Core technologies">
            {['C# / .NET', 'Angular', 'React / Preact', 'TypeScript', 'PostgreSQL', 'AWS'].map(tech => <span key={tech}>{tech}</span>)}
          </div>
        </div>
        <aside className="hero-impact" aria-labelledby="impact-title">
          <div className="impact-header">
            <h2 id="impact-title">Engineering impact</h2>
            <p>Enterprise application development</p>
          </div>
          <dl className="impact-grid">
            {metrics.map(metric => (
              <div className="impact-metric" key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
          <div className="impact-note">
            <span className="impact-note-dot" aria-hidden="true" />
            <p>Full-stack ownership across UI, APIs, databases and production support.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Hero
