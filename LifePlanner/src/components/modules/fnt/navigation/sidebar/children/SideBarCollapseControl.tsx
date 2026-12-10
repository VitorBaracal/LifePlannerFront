import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

type SideBarCollapseControlProps = {
  readonly placement: 'header' | 'footer'
}

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Sidebar collapse/expand control for header (expanded only) and footer rail.
 */
export function SideBarCollapseControl({ placement }: SideBarCollapseControlProps) {
  const { isCollapsed, toggleCollapsed } = useSideBarCollapse()
  const dictionary = useAppDictionary()
  const CollapseIcon = isCollapsed ? PanelLeftOpen : PanelLeftClose
  const actionLabel = isCollapsed
    ? dictionary(EnumAppDictionary.fnt.SIDEBAR_EXPAND)
    : dictionary(EnumAppDictionary.fnt.SIDEBAR_COLLAPSE)

  if (placement === 'header') {
    if (isCollapsed) {
      return null
    }

    return (
      <BaseTooltip content={actionLabel} placement="bottom">
        <button
          type="button"
          className="side-bar__collapse-trigger"
          onClick={toggleCollapsed}
          aria-label={actionLabel}
        >
          <CollapseIcon size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </BaseTooltip>
    )
  }

  const tip = isCollapsed ? actionLabel : null

  return (
    <BaseTooltip content={tip} placement="right" disabled={tip == null} className="side-bar__tooltip">
      <button
        type="button"
        className="side-bar__nav-item side-bar__nav-item--collapse"
        onClick={toggleCollapsed}
        aria-label={actionLabel}
      >
        <span className="side-bar__nav-icon" aria-hidden="true">
          <CollapseIcon size={18} strokeWidth={2} />
        </span>
        <span className="side-bar__nav-label">{dictionary(EnumAppDictionary.fnt.SIDEBAR_COLLAPSE)}</span>
      </button>
    </BaseTooltip>
  )
}
