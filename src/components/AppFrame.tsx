import { useEffect, useState } from 'react'
import type { AppConfig } from '../config/apps'
import './AppFrame.css'

interface AppFrameProps {
  app: AppConfig
}

export function AppFrame({ app }: AppFrameProps) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
  }, [app.url])

  return (
    <div className="app-frame">
      <header className="app-frame-header" style={{ borderColor: app.color }}>
        <div className="app-frame-title">
          <span className="app-frame-icon">{app.icon}</span>
          <div>
            <h1>{app.name}</h1>
            <p>{app.description}</p>
          </div>
        </div>
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="open-external"
        >
          Open in new tab ↗
        </a>
      </header>

      <div className="app-frame-body">
        {loading && (
          <div className="app-frame-loading">
            <div className="spinner" />
            <p>Loading {app.name}…</p>
          </div>
        )}

        {error && (
          <div className="app-frame-error">
            <p>Unable to load {app.name}.</p>
            <p className="app-frame-error-hint">
              Make sure the service is running at{' '}
              <a href={app.url} target="_blank" rel="noopener noreferrer">
                {app.url}
              </a>
            </p>
          </div>
        )}

        <iframe
          src={app.url}
          title={app.name}
          className={`app-frame-iframe ${loading ? 'app-frame-iframe--hidden' : ''}`}
          onLoad={() => {
            setLoading(false)
            setError(false)
          }}
          onError={() => {
            setLoading(false)
            setError(true)
          }}
        />
      </div>
    </div>
  )
}
