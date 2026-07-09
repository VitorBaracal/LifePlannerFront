import {
  EnumModuleSystem,
  type ModuleSystemId,
} from '@/shared/enums/navigation/EnumModuleSystem'
import { MODULE_LIST } from '@/shared/navigation/ModuleRegistry'

/**
 * Created at: 07/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Resolves the active module from the current URL pathname.
 */
export function resolveModuleFromPath(pathname: string): ModuleSystemId {
  const match = MODULE_LIST.find((module) =>
    pathname.startsWith(`/${module.id}`),
  )

  return match?.id ?? EnumModuleSystem.TASKS
}
