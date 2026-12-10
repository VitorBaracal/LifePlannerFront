import { ModuleIcon } from '@/components/core/icons/ModuleIcon'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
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
  const dictionary = useAppDictionary()
  const title = dictionary(header.title)
  const tip = isCollapsed ? title : null

  return (
    <div className="side-bar__header-row">
      <BaseTooltip content={tip} placement="right" disabled={tip == null} className="side-bar__tooltip">
        <div className="side-bar__header">
          <span className="side-bar__header-icon">
            <ModuleIcon icon={header.icon} size="lg" />
          </span>
          <span className="side-bar__header-title">{title}</span>
        </div>
      </BaseTooltip>
      <SideBarCollapseControl placement="header" />
    </div>
  )
}
