import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/app/router/middlewares/ProtectedRoute'
import { PublicRoute } from '@/app/router/middlewares/PublicRoute'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { HomeUserPage } from '@/pages/modules/usr/HomeUserPage'
import { LoginPage } from '@/pages/modules/usr/LoginPage'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Application router with public and protected route groups.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path={AppRoutes.LOGIN} element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path={AppRoutes.HOME} element={<HomeUserPage />} />
        </Route>

        <Route
          path={AppRoutes.ROOT}
          element={<Navigate to={AppRoutes.HOME} replace />}
        />

        <Route
          path="*"
          element={<Navigate to={AppRoutes.HOME} replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}
