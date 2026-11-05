import type { CSSProperties, MouseEventHandler, ReactNode } from 'react'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Type definitions for the {@link BaseCard} surface primitive.
 */

export type BaseCardVariant = 'default' | 'outlined' | 'elevated'

export type BaseCardPadding = 'none' | 'sm' | 'md' | 'lg'

export type BaseCardTone = 'surface' | 'muted'

export type BaseCardElement = 'div' | 'article'

export type BaseCardProps = {
  readonly children: ReactNode
  /** Optional header row (title/actions). Additive; omitted when unset. */
  readonly header?: ReactNode
  /** Optional footer row (meta/actions). Additive; omitted when unset. */
  readonly footer?: ReactNode
  readonly variant?: BaseCardVariant
  readonly padding?: BaseCardPadding
  readonly tone?: BaseCardTone
  readonly selected?: boolean
  /** Enables hover/focus affordances. Defaults to true when {@link BaseCardProps.onClick} is set. */
  readonly interactive?: boolean
  readonly fullWidth?: boolean
  readonly className?: string
  readonly style?: CSSProperties
  readonly onClick?: MouseEventHandler<HTMLButtonElement>
  /** Root element when the card is not rendered as a button. */
  readonly as?: BaseCardElement
  readonly 'aria-label'?: string
}
