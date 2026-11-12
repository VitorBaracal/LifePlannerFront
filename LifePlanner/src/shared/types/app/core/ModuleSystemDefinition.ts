import type { AppDictionaryId } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import type { ModuleSystemId } from '@/shared/enums/app/core/module/EnumModuleSystem'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: UI and routing metadata for a system module.
 */
export type ModuleSystemIcon = 'tasks' | 'finance' | 'travel'

export type ModuleSystemDefinition = {
  readonly id: ModuleSystemId
  readonly label: AppDictionaryId
  readonly shortLabel: AppDictionaryId
  readonly accentColor: string
  readonly icon: ModuleSystemIcon
  readonly basePath: string
}
