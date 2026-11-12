import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import {
  EnumModuleSystem,
  getModuleDefinition,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Travel
 * Description: Travel module trips page placeholder.
 */
export function TravelTripsPage() {
  const module = getModuleDefinition(EnumModuleSystem.TRAVEL)
  const dictionary = useAppDictionary()

  return (
    <main className="module-page">
      <h1 className="module-page__title">{dictionary(module.label)}</h1>
      <p className="module-page__subtitle">{dictionary(EnumAppDictionary.trv.PAGE_TRIPS)}</p>
    </main>
  )
}
