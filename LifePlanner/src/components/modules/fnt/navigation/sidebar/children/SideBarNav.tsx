import { NavLink } from 'react-router-dom'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import type { SideBarNavItem } from '@/shared/types/app/core/SideBarTypes'

type SideBarNavProps = {
  readonly items: readonly SideBarNavItem[]
  readonly ariaLabel?: string
}

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Primary navigation list for the module sidebar.
 */
export function SideBarNav({
  items,
  ariaLabel = 'Module navigation',
}: SideBarNavProps) {
  const { isCollapsed } = useSideBarCollapse()

  return (
    <nav className="side-bar__nav" aria-label={ariaLabel}>
      <ul className="side-bar__nav-list">
        {items.map((item) => {
          const tooltip = isCollapsed ? item.label : undefined
          const content = (
            <>
              {item.icon ? (
                <span className="side-bar__nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              <span className="side-bar__nav-label">{item.label}</span>
            </>
          )

          if (item.navigable === false) {
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="side-bar__nav-item"
                  title={tooltip}
                  onClick={(event) => event.preventDefault()}
                >
                  {content}
                </button>
              </li>
            )
          }

          return (
            <li key={item.id}>
              <NavLink
                to={item.to}
                title={tooltip}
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
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
