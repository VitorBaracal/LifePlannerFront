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
  readonly variant?: BaseCardVariant
  readonly tone?: BaseCardTone
  readonly padding?: BaseCardPadding
  readonly fullWidth?: boolean
  readonly interactive?: boolean
  readonly as?: BaseCardElement
  readonly 'aria-label'?: string
  readonly selected?: boolean
  readonly children: ReactNode
  readonly header?: ReactNode
  readonly footer?: ReactNode
  readonly onClick?: MouseEventHandler<HTMLButtonElement>
  readonly style?: CSSProperties
  readonly className?: string
}
