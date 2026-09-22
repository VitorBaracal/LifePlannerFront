import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseCardPadding,
  BaseCardTone,
  BaseCardVariant,
} from '@/shared/types/app/components/core/cards/BaseCardTypes'

/**
 * Created at: 22/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Class name resolution helpers for {@link BaseCard}.
 */

export type ResolveBaseCardClassNamesOptions = {
  readonly variant: BaseCardVariant
  readonly padding: BaseCardPadding
  readonly tone: BaseCardTone
  readonly selected: boolean
  readonly interactive: boolean
  readonly fullWidth: boolean
  readonly className?: string
}

/**
 * Builds the modifier class list for a {@link BaseCard} root node.
 */
export function resolveBaseCardClassNames({
  variant,
  padding,
  tone,
  selected,
  interactive,
  fullWidth,
  className,
}: ResolveBaseCardClassNamesOptions): string {
  return joinClassNames(
    'base-card',
    `base-card--${variant}`,
    `base-card--padding-${padding}`,
    `base-card--tone-${tone}`,
    selected && 'base-card--selected',
    interactive && 'base-card--interactive',
    fullWidth && 'base-card--full-width',
    className,
  )
}

/**
 * Resolves whether the card should expose interactive affordances.
 */
export function resolveBaseCardInteractive(
  interactive: boolean | undefined,
  hasClickHandler: boolean,
): boolean {
  if (interactive != null) {
    return interactive
  }

  return hasClickHandler
}
