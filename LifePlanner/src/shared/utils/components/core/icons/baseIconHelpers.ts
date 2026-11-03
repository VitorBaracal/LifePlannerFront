import type { BaseIconSize } from '@/components/core/icons/BaseIcon'

/**
 * Created at: 03/11/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Size-class resolution helpers for {@link BaseIcon} tiled glyph containers.
 */

const BASE_ICON_SIZE_CLASS: Record<BaseIconSize, string> = {
  sm: 'base-icon--sm',
  md: 'base-icon--md',
  lg: 'base-icon--lg',
}

/**
 * Resolves the CSS size modifier for a {@link BaseIcon} tile.
 * Named sizes map to tile classes; numeric sizes omit a class (inline dimensions).
 */
export function resolveBaseIconSizeClass(
  size: BaseIconSize | number,
): string | undefined {
  if (typeof size === 'number') {
    return undefined
  }

  return BASE_ICON_SIZE_CLASS[size]
}
