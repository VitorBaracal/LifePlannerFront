import { getModuleDefinition } from '@/shared/navigation/ModuleRegistry'
import { EnumModuleSystem } from '@/shared/enums/navigation/EnumModuleSystem'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Travel module trips page placeholder.
 */
export function TravelTripsPage() {
  const module = getModuleDefinition(EnumModuleSystem.TRAVEL)

  return (
    <main className="module-page">
      <h1 className="module-page__title">{module.label}</h1>
      <p className="module-page__subtitle">Trips</p>
    </main>
  )
}
