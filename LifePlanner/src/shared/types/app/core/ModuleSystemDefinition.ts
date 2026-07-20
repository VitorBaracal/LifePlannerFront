import type { ModuleSystemId } from '@/shared/enums/app/navigation/EnumModuleSystem'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: UI and routing metadata for a system module.
 */
export type ModuleSystemIcon = 'tasks' | 'finance' | 'travel'

export type ModuleSystemDefinition = {
  readonly id: ModuleSystemId
  readonly label: string
  readonly shortLabel: string
  readonly accentColor: string
  readonly icon: ModuleSystemIcon
  readonly basePath: string
}
