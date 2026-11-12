import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/app/providers/UseAuth'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Route middleware for public pages. Redirects authenticated users away from login.
 */
export function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const localize = useLocalizedPath()
  const dictionary = useAppDictionary()

  if (isLoading) {
    return <p className="app-loading">{dictionary(EnumAppDictionary.core.LOADING)}</p>
  }

  if (isAuthenticated) {
    return <Navigate to={localize(AppRoutes.TASKS_DASHBOARD)} replace />
  }

  return <Outlet />
}
