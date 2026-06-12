export interface AppConfig {
  id: string
  name: string
  description: string
  path: string
  url: string
  color: string
  icon: string
}

export const apps: AppConfig[] = [
  {
    id: 'iacp',
    name: 'IACP',
    description: 'Identity, Auth, Claim & Provider — authentication and authorization',
    path: '/iacp',
    url: 'http://localhost:4500/dashboard',
    color: '#6366f1',
    icon: '🔐',
  },
  {
    id: 'passwords',
    name: 'Password Management',
    description: 'Store and manage your passwords securely',
    path: '/passwords',
    url: 'http://localhost:3025/',
    color: '#14b8a6',
    icon: '🔑',
  },
  {
    id: 'employment-history',
    name: 'Employment History',
    description: 'Track and manage your employment records',
    path: '/employment-history',
    url: 'http://localhost:5003/',
    color: '#0ea5e9',
    icon: '💼',
  },
  {
    id: 'notes',
    name: 'My Notes',
    description: 'Capture ideas, tasks, and personal notes',
    path: '/notes',
    url: 'http://localhost:4203/',
    color: '#f59e0b',
    icon: '📝',
  },
  {
    id: 'appointments',
    name: 'My Appointments',
    description: 'Schedule and manage your appointments',
    path: '/appointments',
    url: 'http://localhost:4205/',
    color: '#8b5cf6',
    icon: '📅',
  },
  {
    id: 'habits',
    name: 'Daily Habits',
    description: 'Build routines and track daily habits',
    path: '/habits',
    url: 'http://localhost:3010/',
    color: '#10b981',
    icon: '✅',
  },
  {
    id: 'tax',
    name: 'Filing Tax',
    description: 'Organize and file your tax information',
    path: '/tax',
    url: 'http://localhost:3030/',
    color: '#ef4444',
    icon: '📊',
  },
]

export function getAppByPath(path: string): AppConfig | undefined {
  return apps.find((app) => app.path === path)
}

export function getAppById(id: string): AppConfig | undefined {
  return apps.find((app) => app.id === id)
}
