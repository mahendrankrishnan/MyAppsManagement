import { NavLink, Outlet } from 'react-router-dom'
import { apps } from '../config/apps'
import './Layout.css'

export function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <NavLink to="/" className="brand">
            <span className="brand-icon">⚡</span>
            <span className="brand-text">My Management Apps</span>
          </NavLink>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item--active' : ''}`
            }
          >
            <span className="nav-icon">🏠</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item--active' : ''}`
            }
          >
            <span className="nav-icon">ℹ️</span>
            About
          </NavLink>

          <div className="nav-section">Applications</div>

          {apps.map((app) => (
            <NavLink
              key={app.id}
              to={app.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item--active' : ''}`
              }
            >
              <span className="nav-icon">{app.icon}</span>
              {app.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
