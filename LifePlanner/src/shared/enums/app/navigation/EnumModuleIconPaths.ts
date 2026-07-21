import financeIconSvg from '@/assets/icons/modules/fin/finance_icon.svg?raw'
import taskIconSvg from '@/assets/icons/modules/tsk/task_icon.svg?raw'
import travelIconSvg from '@/assets/icons/modules/trv/travel_icon.svg?raw'
import {
  EnumModuleSystem,
  type ModuleSystemId,
} from '@/shared/enums/app/navigation/EnumModuleSystem'
import { MODULE_REGISTRY } from '@/shared/enums/app/navigation/EnumModuleRegistry'
import type { ModuleSystemIcon } from '@/shared/types/app/core/ModuleSystemDefinition'
import {
  parseSvgAsset,
  type ParsedSvgIcon,
} from '@/shared/utils/core/ParseSvgAsset'

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Parsed SVG path data for system module icons.
 */
export const MODULE_ICON_PATHS: Record<ModuleSystemIcon, ParsedSvgIcon> = {
  tasks: parseSvgAsset(taskIconSvg),
  finance: parseSvgAsset(financeIconSvg),
  travel: parseSvgAsset(travelIconSvg),
}

const MODULE_ICON_TO_ID: Record<ModuleSystemIcon, ModuleSystemId> = {
  tasks: EnumModuleSystem.TASKS,
  finance: EnumModuleSystem.FINANCE,
  travel: EnumModuleSystem.TRAVEL,
}

/**
 * Returns the accent color for a module icon from the module registry.
 */
export function getModuleIconAccentColor(icon: ModuleSystemIcon): string {
  return MODULE_REGISTRY[MODULE_ICON_TO_ID[icon]].accentColor
}
