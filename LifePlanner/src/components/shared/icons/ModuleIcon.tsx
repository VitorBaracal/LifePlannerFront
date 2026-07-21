import type { BaseIconSize } from '@/components/shared/icons/BaseIcon'
import {
  getModuleDefinition,
  getModuleLucideIcon,
  type ModuleSystemId,
} from '@/shared/enums/app/core/EnumModuleRegistry'
import type { ModuleSystemIcon } from '@/shared/types/app/core/ModuleSystemDefinition'

type ModuleIconProps = {
  readonly icon: ModuleSystemIcon
  readonly size?: BaseIconSize
  readonly className?: string
}

const SIZE_CLASS: Record<BaseIconSize, string> = {
  sm: 'base-icon--sm',
  md: 'base-icon--md',
  lg: 'base-icon--lg',
}

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Renders a system module Lucide icon with accent background from the module registry.
 */
export function ModuleIcon({ icon, size = 'md', className }: ModuleIconProps) {
  const moduleId = icon as ModuleSystemId
  const module = getModuleDefinition(moduleId)
  const LucideIcon = getModuleLucideIcon(moduleId)

  return (
    <span
      className={['base-icon', SIZE_CLASS[size], className].filter(Boolean).join(' ')}
      style={{ backgroundColor: module.accentColor }}
      aria-hidden="true"
    >
      <LucideIcon color="#FFFFFF" strokeWidth={2} />
    </span>
  )
}
