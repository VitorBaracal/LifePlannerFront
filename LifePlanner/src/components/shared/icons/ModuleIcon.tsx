import { BaseIcon, type BaseIconSize } from '@/components/shared/icons/BaseIcon'
import {
  getModuleIconAccentColor,
  MODULE_ICON_PATHS,
} from '@/shared/enums/app/navigation/EnumModuleIconPaths'
import type { ModuleSystemIcon } from '@/shared/types/app/core/ModuleSystemDefinition'

type ModuleIconProps = {
  readonly icon: ModuleSystemIcon
  readonly size?: BaseIconSize
  readonly className?: string
}

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Renders a system module icon with accent background from the module registry.
 */
export function ModuleIcon({ icon, size = 'md', className }: ModuleIconProps) {
  const { viewBox, paths } = MODULE_ICON_PATHS[icon]
  const backgroundColor = getModuleIconAccentColor(icon)

  return (
    <BaseIcon
      paths={paths}
      viewBox={viewBox}
      backgroundColor={backgroundColor}
      size={size}
      className={className}
    />
  )
}
