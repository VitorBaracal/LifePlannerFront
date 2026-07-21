import { ModuleIcon } from '@/components/shared/icons/ModuleIcon'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import type { SideBarHeaderConfig } from '@/shared/types/app/core/SideBarTypes'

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
  const { isCollapsed } = useSideBarCollapse()

  return (
    <div
      className="side-bar__header"
      title={isCollapsed ? header.title : undefined}
    >
      <span className="side-bar__header-icon">
        <ModuleIcon icon={header.icon} size="md" />
      </span>
      <span className="side-bar__header-title">{header.title}</span>
    </div>
  )
}
