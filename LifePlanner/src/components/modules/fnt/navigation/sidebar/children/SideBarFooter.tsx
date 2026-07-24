import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { SideBarNav } from '@/components/modules/fnt/navigation/sidebar/children/SideBarNav'
import { mapSideBarNavItems } from '@/shared/types/app/core/MapSideBarNavItems'
import { getSideBarFooterNavList } from '@/shared/enums/app/modules/fnt/EnumSideBarFooterRegistry'
import { resolveModuleFromPath } from '@/shared/utils/core/ResolveModuleFromPath'

/**
 * Created at: 15/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Shared sidebar footer built from the footer registry (same shape as module nav).
 */
export function SideBarFooter() {
  const { pathname } = useLocation()
  const { isCollapsed, toggleCollapsed } = useSideBarCollapse()
  const moduleId = resolveModuleFromPath(pathname)
  const items = mapSideBarNavItems(getSideBarFooterNavList(moduleId))
  const CollapseIcon = isCollapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <div className="side-bar__footer">
      <SideBarNav items={items} ariaLabel="Sidebar utilities" />
      <button
        type="button"
        className="side-bar__collapse-toggle"
        onClick={toggleCollapsed}
        title={isCollapsed ? 'Expand sidebar' : undefined}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <span className="side-bar__nav-icon" aria-hidden="true">
          <CollapseIcon size={18} strokeWidth={2} />
        </span>
        <span className="side-bar__collapse-label">Collapse</span>
      </button>
    </div>
  )
}
