import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Core loading spinner for busy buttons and inline loading states.
 */

export type BaseSpinnerSize = 'sm' | 'md' | 'lg'

export type BaseSpinnerProps = {
  readonly size?: BaseSpinnerSize
  readonly decorative?: boolean
  readonly label?: string
  readonly className?: string
}

export function BaseSpinner({
  size = 'md',
  decorative = false,
  label = 'Loading',
  className,
}: BaseSpinnerProps) {
  return (
    <span
      className={joinClassNames('base-spinner', `base-spinner--${size}`, className)}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'status'}
    >
      {decorative ? null : (
        <span className="base-spinner__label">{label}</span>
      )}
    </span>
  )
}
