import type { BaseCardProps } from '@/shared/types/app/components/core/cards/BaseCardTypes'
import {
  resolveBaseCardClassNames,
  resolveBaseCardInteractive,
} from '@/shared/utils/components/core/cards/baseCardHelpers'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Generic surface card primitive with variant, padding, and optional interactive states.
 */

/**
 * Reusable card shell for module-specific compositions such as DataView card presentations.
 */
export function BaseCard({
  children,
  variant = 'default',
  padding = 'md',
  tone = 'surface',
  selected = false,
  interactive,
  fullWidth = false,
  className,
  style,
  onClick,
  as = 'div',
  'aria-label': ariaLabel,
}: BaseCardProps) {
  const isInteractive = resolveBaseCardInteractive(interactive, onClick != null)
  const rootClassName = resolveBaseCardClassNames({
    variant,
    padding,
    tone,
    selected,
    interactive: isInteractive,
    fullWidth,
    className,
  })

  if (onClick) {
    return (
      <button
        type="button"
        className={rootClassName}
        style={style}
        onClick={onClick}
        aria-label={ariaLabel}
        aria-pressed={selected ? true : undefined}
      >
        {children}
      </button>
    )
  }

  const Root = as

  return (
    <Root
      className={rootClassName}
      style={style}
      aria-label={ariaLabel}
      data-selected={selected ? 'true' : undefined}
    >
      {children}
    </Root>
  )
}
