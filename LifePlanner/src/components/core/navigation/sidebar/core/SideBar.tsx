import { SideBarContext } from '@/components/core/navigation/sidebar/children/SideBarContext'
import { SideBarFooter } from '@/components/core/navigation/sidebar/children/SideBarFooter'
import { SideBarHeader } from '@/components/core/navigation/sidebar/children/SideBarHeader'
import { SideBarNav } from '@/components/core/navigation/sidebar/children/SideBarNav'
import { SideBarQuickActions } from '@/components/core/navigation/sidebar/children/SideBarQuickActions'
import type { SideBarProps } from '@/shared/mappers/entities/navigation/SideBarTypes'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Generic module sidebar shell with header, nav, optional context, actions, and shared footer.
 */
export function SideBar({
  header,
  navItems,
  context,
  quickActions,
}: SideBarProps) {
  return (
    <aside className="side-bar" aria-label={`${header.title} sidebar`}>
      <div className="side-bar__top">
        <SideBarHeader header={header} />
        <SideBarNav items={navItems} />
        {context && context.items.length > 0 ? (
          <SideBarContext context={context} />
        ) : null}
        <SideBarQuickActions actions={quickActions} />
      </div>

      <div className="side-bar__bottom">
        <SideBarFooter />
      </div>
    </aside>
  )
}
