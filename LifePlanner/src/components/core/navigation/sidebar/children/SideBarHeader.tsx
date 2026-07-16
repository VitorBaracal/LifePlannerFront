import { ModuleIcon } from '@/components/shared/icons/ModuleIcon'
import type { SideBarHeaderConfig } from '@/shared/mappers/entities/navigation/SideBarTypes'

type SideBarHeaderProps = {
  readonly header: SideBarHeaderConfig
}

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Module identity header for the sidebar (icon + title).
 */
export function SideBarHeader({ header }: SideBarHeaderProps) {
  return (
    <div className="side-bar__header">
      <ModuleIcon icon={header.icon} size="sm" />
      <span className="side-bar__header-title">{header.title}</span>
    </div>
  )
}
