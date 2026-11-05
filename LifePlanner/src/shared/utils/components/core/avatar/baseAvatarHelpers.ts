import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import type {
  BaseAvatarContentKind,
  BaseAvatarPresence,
  BaseAvatarSize,
} from '@/shared/types/app/components/core/avatar/BaseAvatarTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Pure size, content, class, and a11y helpers for {@link BaseAvatar}.
 */

const BASE_AVATAR_SIZE_CLASS: Record<BaseAvatarSize, string> = {
  sm: 'base-avatar--sm',
  md: 'base-avatar--md',
  lg: 'base-avatar--lg',
  xl: 'base-avatar--xl',
}

const BASE_AVATAR_PRESENCE_CLASS: Record<BaseAvatarPresence, string> = {
  online: 'base-avatar__presence--online',
  away: 'base-avatar__presence--away',
  busy: 'base-avatar__presence--busy',
  offline: 'base-avatar__presence--offline',
}

const BASE_AVATAR_PRESENCE_LABEL: Record<BaseAvatarPresence, string> = {
  online: 'Online',
  away: 'Away',
  busy: 'Busy',
  offline: 'Offline',
}

/** Lucide icon pixel sizes aligned to disc diameter (~50%). */
const BASE_AVATAR_ICON_SIZE: Record<BaseAvatarSize, number> = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
}

/**
 * Normalizes omitted size to `md` (LifePlanner.html default `.avatar`).
 */
export function resolveBaseAvatarSize(
  size: BaseAvatarSize | undefined,
): BaseAvatarSize {
  return size ?? 'md'
}

/**
 * Builds 1–2 uppercase initials from an explicit string or a display name.
 */
export function resolveBaseAvatarInitials(
  initials: string | undefined,
  name: string | undefined,
): string | undefined {
  const fromInitials = initials?.trim()
  if (fromInitials) {
    return fromInitials.slice(0, 2).toUpperCase()
  }

  const trimmedName = name?.trim()
  if (!trimmedName) {
    return undefined
  }

  const parts = trimmedName.split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return undefined
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  const first = parts[0].charAt(0)
  const last = parts[parts.length - 1].charAt(0)
  return `${first}${last}`.toUpperCase()
}

export type ResolveBaseAvatarContentKindOptions = {
  readonly src?: string
  readonly imageFailed?: boolean
  readonly initials?: string
  readonly name?: string
}

/**
 * Chooses face content: photo → initials → icon (custom or default).
 */
export function resolveBaseAvatarContentKind({
  src,
  imageFailed = false,
  initials,
  name,
}: ResolveBaseAvatarContentKindOptions): BaseAvatarContentKind {
  const trimmedSrc = src?.trim()
  if (trimmedSrc && !imageFailed) {
    return 'image'
  }

  if (resolveBaseAvatarInitials(initials, name)) {
    return 'initials'
  }

  return 'icon'
}

export type ResolveBaseAvatarClassNamesOptions = {
  readonly size?: BaseAvatarSize
  readonly className?: string
}

/**
 * Builds the root class list for {@link BaseAvatar}.
 */
export function resolveBaseAvatarClassNames({
  size,
  className,
}: ResolveBaseAvatarClassNamesOptions): string {
  const canonical = resolveBaseAvatarSize(size)

  return joinClassNames(
    'base-avatar',
    BASE_AVATAR_SIZE_CLASS[canonical],
    className,
  )
}

/**
 * Presence modifier class for the status dot, or `undefined` when omitted.
 */
export function resolveBaseAvatarPresenceClass(
  presence: BaseAvatarPresence | undefined,
): string | undefined {
  if (presence == null) {
    return undefined
  }

  return joinClassNames(
    'base-avatar__presence',
    BASE_AVATAR_PRESENCE_CLASS[presence],
  )
}

/**
 * Pixel size for the fallback Lucide icon at the given avatar scale.
 */
export function resolveBaseAvatarIconSize(
  size: BaseAvatarSize | undefined,
): number {
  return BASE_AVATAR_ICON_SIZE[resolveBaseAvatarSize(size)]
}

export type ResolveBaseAvatarImageAltOptions = {
  readonly alt?: string
  readonly name?: string
  readonly ariaLabel?: string
  readonly initials?: string
  readonly presence?: BaseAvatarPresence
  readonly decorative?: boolean
}

/**
 * Resolves `<img alt>`. Decorative faces use an empty alt; otherwise name /
 * initials form the label and optional presence is appended.
 */
export function resolveBaseAvatarImageAlt({
  alt,
  name,
  ariaLabel,
  initials,
  presence,
  decorative = false,
}: ResolveBaseAvatarImageAltOptions): string {
  if (decorative) {
    return ''
  }

  const labelParts: string[] = []
  const fromAlt = alt?.trim()
  const fromName = name?.trim()
  const fromAria = ariaLabel?.trim()
  const resolvedInitials = resolveBaseAvatarInitials(initials, name)

  if (fromAlt) {
    labelParts.push(fromAlt)
  } else if (fromName) {
    labelParts.push(fromName)
  } else if (fromAria) {
    labelParts.push(fromAria)
  } else if (resolvedInitials) {
    labelParts.push(resolvedInitials)
  } else {
    labelParts.push('User')
  }

  if (presence != null) {
    labelParts.push(BASE_AVATAR_PRESENCE_LABEL[presence])
  }

  return labelParts.join(', ')
}

export type ResolveBaseAvatarAriaOptions = {
  readonly decorative?: boolean
  readonly contentKind: BaseAvatarContentKind
  readonly alt?: string
  readonly name?: string
  readonly ariaLabel?: string
  readonly initials?: string
  readonly presence?: BaseAvatarPresence
}

export type BaseAvatarAriaProps = {
  readonly 'aria-hidden'?: true
  readonly role?: 'img'
  readonly 'aria-label'?: string
}

/**
 * Decorative → `aria-hidden`. Image face relies on `<img alt>`.
 * Initials / icon faces use `role="img"` + `aria-label`.
 */
export function resolveBaseAvatarAria({
  decorative = false,
  contentKind,
  alt,
  name,
  ariaLabel,
  initials,
  presence,
}: ResolveBaseAvatarAriaOptions): BaseAvatarAriaProps {
  if (decorative) {
    return { 'aria-hidden': true }
  }

  if (contentKind === 'image') {
    return {}
  }

  const labelParts: string[] = []
  const fromAria = ariaLabel?.trim()
  const fromName = name?.trim()
  const fromAlt = alt?.trim()
  const resolvedInitials = resolveBaseAvatarInitials(initials, name)

  if (fromAria) {
    labelParts.push(fromAria)
  } else if (fromName) {
    labelParts.push(fromName)
  } else if (fromAlt) {
    labelParts.push(fromAlt)
  } else if (resolvedInitials) {
    labelParts.push(resolvedInitials)
  } else {
    labelParts.push('User')
  }

  if (presence != null) {
    labelParts.push(BASE_AVATAR_PRESENCE_LABEL[presence])
  }

  return {
    role: 'img',
    'aria-label': labelParts.join(', '),
  }
}
