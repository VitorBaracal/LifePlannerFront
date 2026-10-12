import { ModuleIcon } from '@/components/core/icons/ModuleIcon'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { SideBarCollapseControl } from '@/components/modules/fnt/navigation/sidebar/children/SideBarCollapseControl'
import type { SideBarHeaderConfig } from '@/shared/types/app/core/SideBarTypes'

type SideBarHeaderProps = {
  readonly header: SideBarHeaderConfig
}

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Module identity header for the sidebar with optional header collapse control.
 */
export function SideBarHeader({ header }: SideBarHeaderProps) {
  const { isCollapsed } = useSideBarCollapse()

  return (
    <div className="side-bar__header-row">
      <div
        className="side-bar__header"
        title={isCollapsed ? header.title : undefined}
      >
        <span className="side-bar__header-icon">
          <ModuleIcon icon={header.icon} size="md" />
        </span>
        <span className="side-bar__header-title">{header.title}</span>
      </div>
      <SideBarCollapseControl placement="header" />
    </div>
  )
}
