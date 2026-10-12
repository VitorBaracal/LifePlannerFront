import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'

type SideBarCollapseControlProps = {
  readonly placement: 'header' | 'footer'
}

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Sidebar collapse/expand control for header (expanded only) and footer rail.
 */
export function SideBarCollapseControl({
  placement,
}: SideBarCollapseControlProps) {
  const { isCollapsed, toggleCollapsed } = useSideBarCollapse()
  const CollapseIcon = isCollapsed ? PanelLeftOpen : PanelLeftClose
  const actionLabel = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'

  if (placement === 'header') {
    if (isCollapsed) {
      return null
    }

    return (
      <button
        type="button"
        className="side-bar__collapse-trigger"
        onClick={toggleCollapsed}
        title={actionLabel}
        aria-label={actionLabel}
      >
        <CollapseIcon size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    )
  }

  return (
    <button
      type="button"
      className="side-bar__nav-item side-bar__nav-item--collapse"
      onClick={toggleCollapsed}
      title={isCollapsed ? actionLabel : undefined}
      aria-label={actionLabel}
    >
      <span className="side-bar__nav-icon" aria-hidden="true">
        <CollapseIcon size={18} strokeWidth={2} />
      </span>
      <span className="side-bar__nav-label">Collapse</span>
    </button>
  )
}
