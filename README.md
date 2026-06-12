# My Management Apps

A unified React portal that connects your personal management applications into one place. Navigate by route, launch services from the dashboard, or switch between apps using the sidebar.

## Features

- **Dashboard** — Card grid for quick access to all connected apps
- **Route-based navigation** — Each app has its own path (e.g. `/notes`, `/habits`)
- **Embedded views** — Apps load inside the portal via iframe
- **About page** — Overview of the portal, connected services, and deployment info
- **Docker support** — Production-ready container with Nginx

## Connected Applications

| Route | Application | Service URL |
|-------|-------------|-------------|
| `/iacp` | IACP (Identity, Auth, Claim & Provider) | http://localhost:4500/dashboard |
| `/passwords` | Password Management | http://localhost:3025/ |
| `/employment-history` | Employment History | http://localhost:5003/ |
| `/notes` | My Notes | http://localhost:4203/ |
| `/appointments` | My Appointments | http://localhost:4205/ |
| `/habits` | Daily Habits | http://localhost:3010/ |
| `/tax` | Filing Tax | http://localhost:3030/ |

Each backend service must be running on its port for the embedded view to load.

## Tech Stack

- React 19 + TypeScript
- Vite
- React Router
- Nginx (production)
- Docker & Docker Compose

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (22 recommended for Docker build)
- npm
- [Docker](https://www.docker.com/) (optional, for container deployment)

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open http://localhost:5173

### Other scripts

```bash
npm run build    # Type-check and build for production
npm run preview  # Preview production build locally
```

## Docker Deployment

Build and run the portal in a container:

```bash
docker compose up --build -d
```

Open http://localhost:8080

### Docker commands

```bash
docker compose down          # Stop the container
docker compose logs -f       # View logs
docker compose up --build    # Rebuild and run in foreground
```

The Docker setup serves the built React app with Nginx. Backend services (IACP, Notes, Habits, etc.) run separately and must be reachable from your browser at the URLs listed above.

## Project Structure

```
src/
├── config/
│   └── apps.ts           # App definitions (URLs, routes, metadata)
├── components/
│   ├── Layout.tsx        # Sidebar navigation
│   └── AppFrame.tsx      # Iframe wrapper for each app
├── pages/
│   ├── Dashboard.tsx     # Home page with app cards
│   ├── About.tsx         # About page
│   └── AppView.tsx       # Dynamic route → iframe view
├── App.tsx               # Router setup
└── main.tsx              # Entry point
```

## Adding a New Application

Edit `src/config/apps.ts` and add an entry to the `apps` array:

```typescript
{
  id: 'my-app',
  name: 'My App',
  description: 'Short description of the app',
  path: '/my-app',
  url: 'http://localhost:4000/',
  color: '#6366f1',
  icon: '🚀',
}
```

The new app will appear on the dashboard, sidebar, and About page automatically.

## Notes

- If a service blocks iframe embedding (via `X-Frame-Options` or CSP), use the **Open in new tab** link in the app header.
- App URLs use `localhost` because the browser loads iframes from the client machine, not from inside the Docker container.
