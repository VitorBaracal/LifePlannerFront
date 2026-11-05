import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseAvatar} circular identity
 * primitive (LifePlanner.html `.avatar`).
 */

/**
 * Disc diameter scale (LifePlanner.html `.avatar--*`).
 * - `sm` — 24px
 * - `md` — 32px (default plain `.avatar`)
 * - `lg` — 40px
 * - `xl` — 56px
 */
export type BaseAvatarSize = 'sm' | 'md' | 'lg' | 'xl'

/**
 * Optional collaboration status dot (LifePlanner.html `.avatar__presence`,
 * extended with status tones).
 */
export type BaseAvatarPresence = 'online' | 'away' | 'busy' | 'offline'

/**
 * Which face content {@link BaseAvatar} renders after resolving props / image error.
 */
export type BaseAvatarContentKind = 'image' | 'initials' | 'icon'

export type BaseAvatarProps = {
  /**
   * Disc size. Defaults to `md` (32px — LifePlanner.html plain `.avatar`).
   */
  readonly size?: BaseAvatarSize
  /**
   * Photo URL. When set and loadable, takes priority over initials / icon.
   */
  readonly src?: string
  /**
   * Accessible description for the photo. Falls back to {@link BaseAvatarProps.name}
   * or {@link BaseAvatarProps.ariaLabel} when omitted.
   */
  readonly alt?: string
  /**
   * One or two letters shown when there is no photo (LifePlanner.html initials).
   * Normalized to uppercase; excess characters are truncated.
   */
  readonly initials?: string
  /**
   * Person display name. Used for aria-label / img alt fallback and, when
   * {@link BaseAvatarProps.initials} is omitted, to derive initials.
   */
  readonly name?: string
  /**
   * Fallback glyph when there is no photo and no resolvable initials.
   * Defaults to a Lucide `User` icon inside the component.
   */
  readonly icon?: ReactNode
  /**
   * Optional status indicator (LifePlanner.html `.avatar__presence`).
   * Omit when collaboration status is not relevant.
   */
  readonly presence?: BaseAvatarPresence
  /**
   * When true, the root is `aria-hidden` (name is announced elsewhere).
   * Defaults to `false`.
   */
  readonly decorative?: boolean
  /**
   * Explicit accessible name when the avatar is not decorative and not backed
   * by a useful img `alt` / {@link BaseAvatarProps.name} / initials.
   */
  readonly ariaLabel?: string
  readonly className?: string
}
