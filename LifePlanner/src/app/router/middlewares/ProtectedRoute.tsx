import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/app/providers/UseAuth'
import { AppRoutes } from '@/app/router/routes/AppRoutes'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Route middleware that redirects unauthenticated users to the login page.
 */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <p className="app-loading">Loading...</p>
  }

  if (!isAuthenticated) {
    return <Navigate to={AppRoutes.LOGIN} replace />
  }

  return <Outlet />
}
