import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { SideBarContext } from '@/components/modules/fnt/navigation/sidebar/children/SideBarContext'
import { SideBarFooter } from '@/components/modules/fnt/navigation/sidebar/children/SideBarFooter'
import { SideBarHeader } from '@/components/modules/fnt/navigation/sidebar/children/SideBarHeader'
import { SideBarNav } from '@/components/modules/fnt/navigation/sidebar/children/SideBarNav'
import { SideBarQuickActions } from '@/components/modules/fnt/navigation/sidebar/children/SideBarQuickActions'
import type { SideBarProps } from '@/shared/types/app/core/SideBarTypes'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Generic module sidebar shell with header, nav, optional context, actions, and shared footer.
 */
export function SideBar({
  header,
  navItems,
  quickActions,
  context,
}: SideBarProps) {
  const { isCollapsed } = useSideBarCollapse()
  const dictionary = useAppDictionary()
  const title = dictionary(header.title)

  return (
    <aside
      className={[
        'side-bar',
        isCollapsed ? 'side-bar--collapsed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={dictionary(EnumAppDictionary.fnt.SIDEBAR_ARIA, { title })}
      aria-expanded={!isCollapsed}
    >
      <div className="side-bar__top">
        <div className="side-bar__brand">
          <SideBarHeader header={header} />
          <div className="side-bar__header-divider" role="presentation" />
        </div>
        <SideBarNav items={navItems} />
        {context && context.items.length > 0 ? (
          <SideBarContext context={context} />
        ) : null}
        <SideBarQuickActions actions={quickActions} />
      </div>

      <div className="side-bar__bottom">
        <div className="side-bar__region-divider" role="presentation" />
        <SideBarFooter />
      </div>
    </aside>
  )
}
