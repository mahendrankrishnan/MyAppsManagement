import { Link } from 'react-router-dom'
import { apps } from '../config/apps'
import './About.css'

export function About() {
  return (
    <div className="about">
      <header className="about-hero">
        <span className="about-hero-icon">⚡</span>
        <h1>About My Management Apps</h1>
        <p>
          A unified portal that connects your personal management applications
          into one place — navigate by route, launch services from the
          dashboard, or use the sidebar to switch between apps.
        </p>
      </header>

      <section className="about-section">
        <h2>What it does</h2>
        <div className="about-cards">
          <article className="about-card">
            <h3>Single entry point</h3>
            <p>
              Open one URL and reach every connected application without
              remembering individual ports.
            </p>
          </article>
          <article className="about-card">
            <h3>Route-based navigation</h3>
            <p>
              Each app has its own path (e.g. <code>/notes</code>,{' '}
              <code>/habits</code>) so you can bookmark and share links.
            </p>
          </article>
          <article className="about-card">
            <h3>Embedded views</h3>
            <p>
              Apps load inside the portal via iframe. Use &ldquo;Open in new
              tab&rdquo; if a service blocks embedding.
            </p>
          </article>
        </div>
      </section>

      <section className="about-section">
        <h2>Connected applications</h2>
        <p className="about-section-lead">
          {apps.length} services are currently configured. Each must be running
          on its host port for the embedded view to load.
        </p>
        <div className="about-app-list">
          {apps.map((app) => (
            <Link key={app.id} to={app.path} className="about-app-item">
              <span
                className="about-app-dot"
                style={{ background: app.color }}
              />
              <span className="about-app-icon">{app.icon}</span>
              <div className="about-app-info">
                <strong>{app.name}</strong>
                <span>{app.description}</span>
                <code>{app.url}</code>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>Technology</h2>
        <ul className="about-tech-list">
          <li>React 19 + TypeScript</li>
          <li>Vite</li>
          <li>React Router</li>
          <li>Nginx (production container)</li>
          <li>Docker &amp; Docker Compose</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Deployment</h2>
        <p>
          This portal is containerized for production. Build and run with Docker
          Compose from the project root:
        </p>
        <pre className="about-code">
          <code>{`docker compose up --build -d`}</code>
        </pre>
        <p>
          The portal is served on{' '}
          <a href="http://localhost:8080" target="_blank" rel="noreferrer">
            http://localhost:8080
          </a>
          . Backend services (IACP, Notes, Habits, etc.) run separately and
          must be reachable from your browser at the URLs listed above.
        </p>
      </section>
    </div>
  )
}
