import { Link } from 'react-router-dom'
import { useSideBarCollapse } from '@/app/providers/UseSideBarCollapse'
import { BaseTooltip } from '@/components/core/tooltip/BaseTooltip'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useLocalizedPath } from '@/shared/hooks/app/useLocalizedPath'
import type { SideBarQuickAction } from '@/shared/types/app/core/SideBarTypes'

type SideBarQuickActionsProps = {
  readonly actions: readonly SideBarQuickAction[]
}

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Quick-action block for frequent module operations.
 */
export function SideBarQuickActions({ actions }: SideBarQuickActionsProps) {
  const { isCollapsed } = useSideBarCollapse()
  const localize = useLocalizedPath()
  const dictionary = useAppDictionary()

  if (actions.length === 0) {
    return null
  }

  return (
    <section
      className="side-bar__quick-actions-block"
      aria-label={dictionary(EnumAppDictionary.fnt.SIDEBAR_QUICK_ACTIONS)}
    >
      <div className="side-bar__region-divider" role="presentation" />
      <ul className="side-bar__nav-list side-bar__quick-actions-list">
        {actions.map((action) => {
          const label = dictionary(action.label)
          const tip = isCollapsed ? label : null
          const content = (
            <>
              {action.icon ? (
                <span className="side-bar__nav-icon" aria-hidden="true">
                  {action.icon}
                </span>
              ) : null}
              <span className="side-bar__nav-label">{label}</span>
            </>
          )

          if (action.navigable === false) {
            return (
              <li key={action.id}>
                <BaseTooltip content={tip} placement="right" disabled={tip == null} className="side-bar__tooltip">
                  <button type="button" className="side-bar__nav-item" onClick={action.onClick}>
                    {content}
                  </button>
                </BaseTooltip>
              </li>
            )
          }

          return (
            <li key={action.id}>
              <BaseTooltip content={tip} placement="right" disabled={tip == null} className="side-bar__tooltip">
                <Link to={localize(action.to)} className="side-bar__nav-item" onClick={action.onClick}>
                  {content}
                </Link>
              </BaseTooltip>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
