import { Navigate, useParams } from 'react-router-dom'
import { AppFrame } from '../components/AppFrame'
import { getAppById } from '../config/apps'

export function AppView() {
  const { appId } = useParams<{ appId: string }>()
  const app = appId ? getAppById(appId) : undefined

  if (!app) {
    return <Navigate to="/" replace />
  }

  return <AppFrame key={app.id} app={app} />
}
