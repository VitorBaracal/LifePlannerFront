import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthenticatedLayout } from '@/app/layouts/AuthenticatedLayout'
import { ProtectedRoute } from '@/app/router/middlewares/ProtectedRoute'
import { PublicRoute } from '@/app/router/middlewares/PublicRoute'
import { LanguageRoute } from '@/app/router/routes/LanguageRoute'
import { LocalizedNavigate } from '@/app/router/routes/LocalizedNavigate'
import { AppRoutes } from '@/app/router/routes/AppRoutes'
import { FinanceOverviewPage } from '@/pages/modules/fin/FinanceOverviewPage'
import { TravelTripsPage } from '@/pages/modules/trv/TravelTripsPage'
import { TasksDashboardPage } from '@/pages/modules/tsk/TasksDashboardPage'
import { TasksTaskDetailPage } from '@/pages/modules/tsk/TasksTaskDetailPage'
import { TasksCalendarPage } from '@/pages/modules/tsk/TasksCalendarPage'
import { TasksTasksPage } from '@/pages/modules/tsk/TasksTasksPage'
import { TasksSprintDetailPage } from '@/pages/modules/tsk/TasksSprintDetailPage'
import { TasksSprintsPage } from '@/pages/modules/tsk/TasksSprintsPage'
import { LoginPage } from '@/pages/modules/usr/LoginPage'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Application router. Page paths stay language-free; `lang` is a query parameter.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <LanguageRoute>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path={AppRoutes.LOGIN} element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<AuthenticatedLayout />}>
              <Route path={AppRoutes.TASKS_DASHBOARD} element={<TasksDashboardPage />} />
              <Route path={AppRoutes.TASKS_SPRINTS} element={<TasksSprintsPage />} />
              <Route path={AppRoutes.TASKS_SPRINT_DETAIL} element={<TasksSprintDetailPage />} />
              <Route path={AppRoutes.TASKS_TASKS} element={<TasksTasksPage />} />
              <Route path={AppRoutes.TASKS_CALENDAR} element={<TasksCalendarPage />} />
              <Route path={AppRoutes.TASKS_TASK_DETAIL} element={<TasksTaskDetailPage />} />
              <Route path={AppRoutes.FINANCE_OVERVIEW} element={<FinanceOverviewPage />} />
              <Route path={AppRoutes.TRAVEL_TRIPS} element={<TravelTripsPage />} />
            </Route>
          </Route>

          <Route path={AppRoutes.HOME} element={<LocalizedNavigate to={AppRoutes.TASKS_DASHBOARD} />} />
          <Route path={AppRoutes.ROOT} element={<LocalizedNavigate to={AppRoutes.TASKS_DASHBOARD} />} />
          <Route path="*" element={<LocalizedNavigate to={AppRoutes.TASKS_DASHBOARD} />} />
        </Routes>
      </LanguageRoute>
    </BrowserRouter>
  )
}
