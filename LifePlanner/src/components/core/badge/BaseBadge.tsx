import {
  resolveBaseBadgeClassNames,
} from '@/shared/utils/components/core/badge/baseBadgeHelpers'
import type { BaseBadgeProps } from '@/shared/types/app/components/core/badge/BaseBadgeTypes'

export type {
  BaseBadgeCanonicalVariant,
  BaseBadgeProps,
  BaseBadgeSize,
  BaseBadgeVariant,
} from '@/shared/types/app/components/core/badge/BaseBadgeTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Compact non-interactive label primitive (LifePlanner.html `.badge`)
 * with neutral/semantic/outline tones, optional leading icon, and count/dot shapes.
 */
export function BaseBadge({
  variant = 'neutral',
  size = 'md',
  count = false,
  dot = false,
  children,
  icon,
  className,
}: BaseBadgeProps) {
  const hasIcon = !dot && icon != null

  return (
    <span
      className={resolveBaseBadgeClassNames({
        variant,
        size,
        count,
        dot,
        className,
      })}
    >
      {hasIcon ? (
        <span className="base-badge__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}

      {!dot && children != null && children !== '' ? (
        <span className="base-badge__label">{children}</span>
      ) : null}
    </span>
  )
}
