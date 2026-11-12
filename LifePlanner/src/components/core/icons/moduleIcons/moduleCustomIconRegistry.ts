import type { ComponentType } from 'react'
import { FinanceModuleIcon } from '@/components/core/icons/moduleIcons/FinanceModuleIcon'
import { TasksModuleIcon } from '@/components/core/icons/moduleIcons/TasksModuleIcon'
import { TravelModuleIcon } from '@/components/core/icons/moduleIcons/TravelModuleIcon'
import type { ModuleSystemId } from '@/shared/enums/app/core/module/EnumModuleSystem'

type ModuleCustomIconComponent = ComponentType<{
  readonly className?: string
}>

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Optional SVG (or asset-backed) icons per module; Lucide is the fallback in {@link ModuleIcon}.
 */
export const MODULE_CUSTOM_ICON_REGISTRY: Partial<
  Record<ModuleSystemId, ModuleCustomIconComponent>
> = {
  tasks: TasksModuleIcon,
  finance: FinanceModuleIcon,
  travel: TravelModuleIcon,
}

/**
 * Returns a custom module icon component when registered for the module id.
 */
export function getModuleCustomIcon(
  moduleId: ModuleSystemId,
): ModuleCustomIconComponent | undefined {
  return MODULE_CUSTOM_ICON_REGISTRY[moduleId]
}
