import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/EnumModuleRegistry'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks module dashboard page placeholder.
 */
export function TasksDashboardPage() {
  const module = getModuleDefinition(EnumModuleSystem.TASKS)

  return (
    <main className="module-page">
      <h1 className="module-page__title">{module.label}</h1>
      <p className="module-page__subtitle">Dashboard</p>
    </main>
  )
}
