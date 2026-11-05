import type { CSSProperties, ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseTag} free-form user label primitive.
 */

/**
 * Compact control sizes. `md` matches LifePlanner.html default `.tag` (22px).
 * `sm` is a denser label (18px).
 */
export type BaseTagSize = 'sm' | 'md'

export type BaseTagProps = {
  /**
   * Tag label content (LifePlanner.html `.tag` text).
   */
  readonly children?: ReactNode
  /**
   * Leading color-dot fill (hex or any CSS color).
   * Maps to LifePlanner.html `--tag-c`. Falls back to muted when omitted.
   * Never used as the tag chrome/text background.
   */
  readonly color?: string
  /**
   * Control height / type scale. Defaults to `md`.
   */
  readonly size?: BaseTagSize
  /**
   * Called when the remove (×) control is activated.
   * The remove button is omitted when this is undefined.
   */
  readonly onRemove?: () => void
  /**
   * Accessible name for the remove button. Defaults to `Remove tag {label}`
   * when `children` is a non-empty string, otherwise `"Remove tag"`.
   */
  readonly removeAriaLabel?: string
  readonly className?: string
  /**
   * Extra inline styles merged after the color CSS custom property.
   */
  readonly style?: CSSProperties
}
