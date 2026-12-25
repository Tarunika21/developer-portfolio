import { useEffect, useRef, useState } from "react";
import "./Projects.css";
import { enterprisePath, casePath } from "../../data/projectRoutes";

const professionalProjects = [
  {
    title: "Advanced Events Search",
    slug: "advanced-events-search",
    description:
      "High-performance enterprise financial events search application supporting 100K+ users across desktop and mobile platforms.",
    achievements: [
      "Delivered approximately 20 production features",
      "Resolved 100+ production issues through root-cause analysis and end-to-end validation",
      "Integrated GraphQL APIs with NgRx and RxJS state management",
      "Maintained 90%+ unit-test coverage for developed features",
    ],
    technologies: ["Angular", "TypeScript", "NgRx", "RxJS", "GraphQL"],
  },
  {
    title: "Private Markets Analytics Platform",
    slug: "private-markets",
    description:
      "Enterprise financial analytics platform built using micro frontend architecture with full-stack ownership across UI, APIs and integrations.",
    achievements: [
      "Developed 5 micro frontend financial analytics widgets",
      "Built 5+ ASP.NET Core backend/API components",
      "Integrated GraphQL workflows between frontend and backend services",
      "Built reusable UI modules using an enterprise design system",
    ],
    technologies: ["Preact", "ASP.NET Core", "GraphQL", "Micro Frontends"],
  },
];

const screenshots = [
  { src: "/images/aicareerhub/dashboard.png", label: "Dashboard" },
  { src: "/images/aicareerhub/jobTracker-add.png", label: "Add Application" },
  { src: "/images/aicareerhub/jobTrcker-appManagement.png", label: "Job Tracker" },
  { src: "/images/aicareerhub/resume.png", label: "Resume Library" },
  { src: "/images/aicareerhub/resume-preview.png", label: "Resume Preview" },
  { src: "/images/aicareerhub/careerProfile.png", label: "Career Profile" },
];

function Projects() {
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!galleryOpen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setGalleryOpen(false);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        setActiveScreenshot(index => (index + direction + screenshots.length) % screenshots.length);
      } else if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [galleryOpen]);
  const currentScreenshot = screenshots[activeScreenshot];
  const changeScreenshot = (direction: number) => {
    setActiveScreenshot((index) => (index + direction + screenshots.length) % screenshots.length);
  };

  return (
    <section className="projects section" id="projects">
      <div className="section-container">
        <div className="section-heading">
          <p>PROJECTS</p>
          <h2>Products and systems I've worked on.</h2>
        </div>

        <div className="project-category">
          <div className="category-heading">
            <span>PERSONAL PROJECTS</span>
            <p>Independent full-stack engineering projects</p>
          </div>

          <article className="featured-project">
            <div className="project-content">
              <div className="project-label">
                <span>FEATURED PROJECT</span>
                <span className="project-status">Previously deployed on AWS</span>
              </div>

              <h3>AI Career Hub</h3>

              <p className="project-description">
                A full-stack career management platform that helps
                users manage career profiles, build resumes, organize
                professional experience and education, and track job
                applications through a unified dashboard.
              </p>

              <ul className="project-features-list">
                <li>
                  JWT-based authentication with protected application routes
                </li>
                <li>
                  Career profile and resume management with experience,
                  education and project records
                </li>
                <li>
                  Job application tracking with status-based dashboard
                  statistics
                </li>
                <li>
                  AWS deployment using CloudFront, S3, Elastic Beanstalk and RDS
                  PostgreSQL
                </li>
              </ul>

              <div className="project-tech">
                <span>Angular</span>
                <span>TypeScript</span>
                <span>ASP.NET Core</span>
                <span>.NET 10</span>
                <span>PostgreSQL</span>
                <span>EF Core</span>
                <span>JWT</span>
                <span>AWS</span>
              </div>

              <div className="project-actions case-project-actions">
                <a href={casePath} className="project-button">View Case Study ↗</a>
                <button
                  type="button"
                  className="project-button case-secondary-button"
                  onClick={() => setGalleryOpen(true)}
                >
                  View Screenshots ↗
                </button>

                <a
                  href="https://github.com/Tarunika21/AICareerHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button case-secondary-button"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="project-preview">
              <button
                type="button"
                className="project-screenshot-preview"
                onClick={() => setGalleryOpen(true)}
                aria-label="Open AI Career Hub screenshots"
              >
                <img src={screenshots[0].src} alt="AI Career Hub dashboard" loading="lazy" decoding="async" />
                <span>Explore 6 application screenshots ↗</span>
              </button>
            </div>
          </article>

          <article className="professional-project-card impactgraph-card">
            <div className="professional-project-top">
              <span>Open Source Project</span>
              <span>Go + Java</span>
            </div>

            <h3>ImpactGraph</h3>

            <p className="professional-description">
              A developer-focused project exploring API dependency analysis and
              change-impact tracking across services. Built to strengthen
              backend engineering, system design and cross-language development
              skills.
            </p>

            <ul>
              <li>
                Developing a Go-based API service with structured backend
                architecture
              </li>
              <li>
                Implementing PostgreSQL-backed persistence and repository
                patterns
              </li>
              <li>
                Exploring API reference resolution and dependency analysis
              </li>
              <li>
                Planned integration with a Spring Boot analyzer, Docker and
                cloud deployment
              </li>
            </ul>

            <div className="project-tech">
              <span>Go</span>
              <span>PostgreSQL</span>
              <span>REST APIs</span>
              <span>Spring Boot (Planned)</span>
              <span>Docker (Planned)</span>
            </div>

            <div className="project-actions">
              <a
                href="https://github.com/Tarunika21/ImpactGraph"
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                GitHub ↗
              </a>
            </div>
          </article>
        </div>

        <div className="project-category personal-project-category">
          <div className="category-heading">
            <span>PROFESSIONAL WORK</span>
            <p>Selected enterprise projects</p>
          </div>

          <div className="professional-projects-grid">
            {professionalProjects.map((project) => (
              <article
                className="professional-project-card"
                key={project.title}
              >
                <div className="professional-project-top">
                  <span>Enterprise Project</span>
                  <span>LSEG</span>
                </div>

                <h3>{project.title}</h3>

                <p className="professional-description">
                  {project.description}
                </p>

                <ul>
                  {project.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                {project.slug === "private-markets" && (
                  <div className="eng-card-highlight">
                    <strong>~6s → ~2s</strong>
                    <span>Optimized API query time</span>
                  </div>
                )}
                {project.slug === "advanced-events-search" && (
                  <div className="eng-card-highlight">
                    <strong>100K+</strong>
                    <span>Users supported by the application</span>
                  </div>
                )}
                <div className="project-actions">
                  <a href={enterprisePath(project.slug)} className="project-button eng-card-link">
                    Explore Engineering Case Study ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
      {galleryOpen && (
        <div className="project-gallery-overlay" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setGalleryOpen(false);
        }}>
          <div className="project-gallery-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-label="AI Career Hub screenshot gallery">
            <div className="project-gallery-header">
              <div>
                <strong>AI Career Hub</strong>
                <p aria-live="polite">{currentScreenshot.label} · {activeScreenshot + 1} of {screenshots.length}</p>
              </div>
              <button type="button" ref={closeRef} onClick={() => setGalleryOpen(false)} aria-label="Close gallery">✕</button>
            </div>
            <img className="project-gallery-image" src={currentScreenshot.src} alt={`AI Career Hub — ${currentScreenshot.label}`} decoding="async" />
            <div className="project-gallery-controls">
              <button type="button" onClick={() => changeScreenshot(-1)}>← Previous</button>
              <div className="project-gallery-thumbnails">
                {screenshots.map((screenshot, index) => (
                  <button
                    key={screenshot.src}
                    type="button"
                    className={index === activeScreenshot ? "active" : ""}
                    onClick={() => setActiveScreenshot(index)}
                    aria-label={`Show ${screenshot.label}`}
                    aria-pressed={index === activeScreenshot}
                  >{index + 1}</button>
                ))}
              </div>
              <button type="button" onClick={() => changeScreenshot(1)}>Next →</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
