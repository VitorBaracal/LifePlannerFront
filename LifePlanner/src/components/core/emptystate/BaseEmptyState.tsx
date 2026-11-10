import {
  resolveBaseEmptyStateClassNames,
  resolveBaseEmptyStateDescription,
} from '@/shared/utils/components/core/emptystate/baseEmptyStateHelpers'
import type { BaseEmptyStateProps } from '@/shared/types/app/components/core/emptystate/BaseEmptyStateTypes'

export type {
  BaseEmptyStateCanonicalTone,
  BaseEmptyStateProps,
  BaseEmptyStateTone,
} from '@/shared/types/app/components/core/emptystate/BaseEmptyStateTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Centered empty / zero-data stack (LifePlanner.html `.empty`) with
 * muted art tile, title, description, and optional action slot. Not a card —
 * wrap in {@link BaseCard} when a bordered surface is needed.
 */
export function BaseEmptyState({
  tone = 'default',
  children,
  title,
  description,
  icon,
  action,
  className,
}: BaseEmptyStateProps) {
  const body = resolveBaseEmptyStateDescription(children, description)
  const hasIcon = icon != null
  const hasTitle = title != null && title !== ''
  const hasBody = body != null && body !== ''

  return (
    <div
      role="status"
      className={resolveBaseEmptyStateClassNames({
        tone,
        hasIcon,
        className,
      })}
    >
      {hasIcon ? (
        <div className="base-empty-state__art" aria-hidden="true">
          {icon}
        </div>
      ) : null}

      {hasTitle ? (
        <h3 className="base-empty-state__title">{title}</h3>
      ) : null}

      {hasBody ? (
        <div className="base-empty-state__description">{body}</div>
      ) : null}

      {action != null ? (
        <div className="base-empty-state__actions">{action}</div>
      ) : null}
    </div>
  )
}
