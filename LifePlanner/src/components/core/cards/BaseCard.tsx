import type { BaseCardProps } from '@/shared/types/app/components/core/cards/BaseCardTypes'
import {
  resolveBaseCardClassNames,
  resolveBaseCardHasSlots,
  resolveBaseCardInteractive,
} from '@/shared/utils/components/core/cards/baseCardHelpers'
import type { ReactNode } from 'react'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Generic surface card shell with variant, padding, selected/interactive states, and optional header/footer slots.
 */

/**
 * Reusable card shell for module-specific compositions such as DataView card presentations.
 * Optional {@link BaseCardProps.header} / {@link BaseCardProps.footer} are additive; when omitted, children render as today.
 */
export function BaseCard({
  children,
  header,
  footer,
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
  const hasSlots = resolveBaseCardHasSlots(header, footer)
  const rootClassName = resolveBaseCardClassNames({
    variant,
    padding,
    tone,
    selected,
    interactive: isInteractive,
    fullWidth,
    hasSlots,
    className,
  })

  const content = hasSlots ? (
    <BaseCardSlots header={header} footer={footer}>
      {children}
    </BaseCardSlots>
  ) : (
    children
  )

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
        {content}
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
      {content}
    </Root>
  )
}

type BaseCardSlotsProps = {
  readonly children: ReactNode
  readonly header?: ReactNode
  readonly footer?: ReactNode
}

/**
 * Optional header / body / footer layout for {@link BaseCard}.
 */
function BaseCardSlots({ children, header, footer }: BaseCardSlotsProps) {
  return (
    <>
      {header != null ? <div className="base-card__header">{header}</div> : null}
      <div className="base-card__body">{children}</div>
      {footer != null ? <div className="base-card__footer">{footer}</div> : null}
    </>
  )
}
