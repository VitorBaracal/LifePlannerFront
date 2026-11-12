import type { BaseIconSize } from '@/components/core/icons/BaseIcon'
import { getModuleCustomIcon } from '@/components/core/icons/moduleIcons/moduleCustomIconRegistry'
import {
  getModuleDefinition,
  getModuleLucideIcon,
  type ModuleSystemId,
} from '@/shared/enums/app/core/module/EnumModuleSystem'
import type { ModuleSystemIcon } from '@/shared/types/app/core/ModuleSystemDefinition'
import { resolveBaseIconSizeClass } from '@/shared/utils/components/core/icons/baseIconHelpers'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

type ModuleIconProps = {
  readonly size?: BaseIconSize
  readonly icon: ModuleSystemIcon
  readonly className?: string
}

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Renders a system module icon from a custom SVG asset or Lucide fallback on the {@link BaseIcon} tile scale.
 */
export function ModuleIcon({
  size = 'md',
  icon,
  className,
}: ModuleIconProps) {
  const moduleId = icon as ModuleSystemId
  const module = getModuleDefinition(moduleId)
  const CustomIcon = getModuleCustomIcon(moduleId)
  const sizeClass = resolveBaseIconSizeClass(size)

  if (CustomIcon) {
    return (
      <span
        className={joinClassNames(
          'base-icon',
          'base-icon--module-brand',
          sizeClass,
          className,
        )}
        style={{
          boxShadow: `0 0 0 1px color-mix(in srgb, ${module.accentColor} 28%, transparent)`,
        }}
        aria-hidden="true"
      >
        <CustomIcon className="base-icon__module-brand-image" />
      </span>
    )
  }

  const LucideIcon = getModuleLucideIcon(moduleId)

  return (
    <span
      className={joinClassNames('base-icon', sizeClass, className)}
      style={{ backgroundColor: module.accentColor }}
      aria-hidden="true"
    >
      <LucideIcon color="#FFFFFF" strokeWidth={2} />
    </span>
  )
}
