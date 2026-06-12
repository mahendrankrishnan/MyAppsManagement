import { Link } from 'react-router-dom'
import { apps } from '../config/apps'
import './Dashboard.css'

export function Dashboard() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Your personal management hub — select an application to get started.</p>
      </header>

      <div className="app-grid">
        {apps.map((app) => (
          <Link key={app.id} to={app.path} className="app-card">
            <div
              className="app-card-accent"
              style={{ background: app.color }}
            />
            <div className="app-card-body">
              <span className="app-card-icon">{app.icon}</span>
              <h2>{app.name}</h2>
              <p>{app.description}</p>
              <span className="app-card-url">{app.url}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
