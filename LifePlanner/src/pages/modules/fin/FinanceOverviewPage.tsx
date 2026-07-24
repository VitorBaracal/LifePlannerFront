import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/EnumModuleRegistry'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Finance
 * Description: Finance module overview page placeholder.
 */
export function FinanceOverviewPage() {
  const module = getModuleDefinition(EnumModuleSystem.FINANCE)

  return (
    <main className="module-page">
      <h1 className="module-page__title">{module.label}</h1>
      <p className="module-page__subtitle">Overview</p>
    </main>
  )
}
