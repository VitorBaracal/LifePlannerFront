import { Link } from 'react-router-dom'
import type { SideBarQuickAction } from '@/shared/mappers/entities/navigation/SideBarTypes'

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
  return (
    <section className="side-bar__quick-actions" aria-label="Quick actions">
      <ul className="side-bar__quick-actions-list">
        {actions.map((action) => {
          const content = (
            <>
              {action.icon ? (
                <span className="side-bar__quick-action-icon" aria-hidden="true">
                  {action.icon}
                </span>
              ) : null}
              <span className="side-bar__quick-action-label">{action.label}</span>
            </>
          )

          if (action.navigable === false) {
            return (
              <li key={action.id}>
                <button
                  type="button"
                  className="side-bar__quick-action"
                  onClick={action.onClick}
                >
                  {content}
                </button>
              </li>
            )
          }

          return (
            <li key={action.id}>
              <Link
                to={action.to}
                className="side-bar__quick-action"
                onClick={action.onClick}
              >
                {content}
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
