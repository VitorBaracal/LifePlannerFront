import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthenticatedLayout } from '@/app/layouts/AuthenticatedLayout'
import { ProtectedRoute } from '@/app/router/middlewares/ProtectedRoute'
import { PublicRoute } from '@/app/router/middlewares/PublicRoute'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { FinanceOverviewPage } from '@/pages/modules/finance/FinanceOverviewPage'
import { TravelTripsPage } from '@/pages/modules/travel/TravelTripsPage'
import { TasksDashboardPage } from '@/pages/modules/tsk/TasksDashboardPage'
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
          <Route element={<AuthenticatedLayout />}>
            <Route
              path={AppRoutes.TASKS_DASHBOARD}
              element={<TasksDashboardPage />}
            />
            <Route
              path={AppRoutes.FINANCE_OVERVIEW}
              element={<FinanceOverviewPage />}
            />
            <Route path={AppRoutes.TRAVEL_TRIPS} element={<TravelTripsPage />} />
          </Route>
        </Route>

        <Route
          path={AppRoutes.HOME}
          element={<Navigate to={AppRoutes.TASKS_DASHBOARD} replace />}
        />

        <Route
          path={AppRoutes.ROOT}
          element={<Navigate to={AppRoutes.TASKS_DASHBOARD} replace />}
        />

        <Route
          path="*"
          element={<Navigate to={AppRoutes.TASKS_DASHBOARD} replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}
