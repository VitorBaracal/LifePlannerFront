import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks module dashboard page placeholder.
 */
export function TasksDashboardPage() {
  const module = getModuleDefinition(EnumModuleSystem.TASKS)
  const dictionary = useAppDictionary()

  return (
    <main className="module-page">
      <h1 className="module-page__title">{dictionary(module.label)}</h1>
      <p className="module-page__subtitle">{dictionary(EnumAppDictionary.tsk.PAGE_DASHBOARD)}</p>
    </main>
  )
}
