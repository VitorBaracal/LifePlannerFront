import type { ReactNode } from 'react'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseAvatar} circular identity
 * primitive (LifePlanner.html `.avatar`).
 */

export type BaseAvatarSize = 'sm' | 'md' | 'lg' | 'xl'

export type BaseAvatarPresence = 'online' | 'away' | 'busy' | 'offline'

export type BaseAvatarContentKind = 'image' | 'initials' | 'icon'

export type BaseAvatarProps = {
  readonly size?: BaseAvatarSize
  readonly presence?: BaseAvatarPresence
  readonly decorative?: boolean
  readonly name?: string
  readonly ariaLabel?: string
  readonly alt?: string
  readonly src?: string
  readonly initials?: string
  readonly icon?: ReactNode
  readonly className?: string
}
