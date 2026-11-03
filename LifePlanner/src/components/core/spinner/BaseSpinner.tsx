import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Description: Core loading spinner for busy buttons and inline loading states.
 */

/**
 * Spinner sizes aligned with compact control / icon scales (`sm` | `md` | `lg`).
 */
export type BaseSpinnerSize = 'sm' | 'md' | 'lg'

export type BaseSpinnerProps = {
  readonly size?: BaseSpinnerSize
  readonly className?: string
  /**
   * When true, hides the spinner from assistive tech (use inside busy buttons
   * that already announce loading via `aria-busy` / visible text).
   */
  readonly decorative?: boolean
  /** Accessible status text when not decorative. Defaults to `"Loading"`. */
  readonly label?: string
}

/**
 * Small circular loading indicator. Color inherits via `currentColor`
 * (override with CSS using `--color-primary` or `--module-accent` as needed).
 */
export function BaseSpinner({
  size = 'md',
  className,
  decorative = false,
  label = 'Loading',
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
