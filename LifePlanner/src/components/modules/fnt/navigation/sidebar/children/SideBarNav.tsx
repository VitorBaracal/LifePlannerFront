import { NavLink } from 'react-router-dom'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import { SideBarCollapseControl } from '@/components/modules/fnt/navigation/sidebar/children/SideBarCollapseControl'
import type { SideBarNavItem } from '@/shared/types/app/core/SideBarTypes'

type SideBarNavProps = {
  readonly ariaLabel?: string
  readonly items: readonly SideBarNavItem[]
  readonly includeCollapseToggle?: boolean
}

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Primary navigation list for the module sidebar.
 */
export function SideBarNav({
  ariaLabel,
  items,
  includeCollapseToggle = false,
}: SideBarNavProps) {
  const { isCollapsed } = useSideBarCollapse()
  const localize = useLocalizedPath()
  const dictionary = useAppDictionary()
  const navLabel = ariaLabel ?? dictionary(EnumAppDictionary.fnt.SIDEBAR_NAV)

  return (
    <nav className="side-bar__nav" aria-label={navLabel}>
      <ul className="side-bar__nav-list">
        {items.map((item) => {
          const label = dictionary(item.label)
          const tip = isCollapsed ? label : null
          const content = (
            <>
              {item.icon ? (
                <span className="side-bar__nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              <span className="side-bar__nav-label">{label}</span>
            </>
          )

          if (item.navigable === false) {
            return (
              <li key={item.id}>
                <BaseTooltip content={tip} placement="right" disabled={tip == null} className="side-bar__tooltip">
                  <button
                    type="button"
                    className="side-bar__nav-item"
                    onClick={(event) => event.preventDefault()}
                  >
                    {content}
                  </button>
                </BaseTooltip>
              </li>
            )
          }

          return (
            <li key={item.id}>
              <BaseTooltip content={tip} placement="right" disabled={tip == null} className="side-bar__tooltip">
                <NavLink
                  to={localize(item.to)}
                  className={({ isActive }) =>
                    [
                      'side-bar__nav-item',
                      isActive ? 'side-bar__nav-item--active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')
                  }
                  end
                >
                  {content}
                </NavLink>
              </BaseTooltip>
            </li>
          )
        })}
        {includeCollapseToggle ? (
          <li key="sidebar-collapse-toggle">
            <SideBarCollapseControl placement="footer" />
          </li>
        ) : null}
      </ul>
    </nav>
  )
}
