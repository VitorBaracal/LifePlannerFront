import type { ModuleSystemId } from '@/shared/enums/app/core/module/EnumModuleSystem'
import financeModuleIcon from '@/assets/icons/modules/finance-module-icon.svg'
import tasksModuleIcon from '@/assets/icons/modules/tasks-module-icon.svg'
import travelModuleIcon from '@/assets/icons/modules/travel-module-icon.svg'

type ModuleBrandIconImageProps = {
  readonly moduleId: ModuleSystemId
  readonly className?: string
}

const MODULE_BRAND_ICON_SRC: Record<ModuleSystemId, string> = {
  tasks: tasksModuleIcon,
  finance: financeModuleIcon,
  travel: travelModuleIcon,
}

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Renders the module brand asset with a stable intrinsic size for sharp downscaling.
 */
export function ModuleBrandIconImage({
  moduleId,
  className,
}: ModuleBrandIconImageProps) {
  return (
    <img
      className={className}
      src={MODULE_BRAND_ICON_SRC[moduleId]}
      alt=""
      aria-hidden="true"
      draggable={false}
      width={256}
      height={256}
      decoding="async"
    />
  )
}
