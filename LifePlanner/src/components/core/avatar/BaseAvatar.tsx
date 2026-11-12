import { useState } from 'react'
import { User } from 'lucide-react'
import {
  resolveBaseAvatarAria,
  resolveBaseAvatarClassNames,
  resolveBaseAvatarContentKind,
  resolveBaseAvatarIconSize,
  resolveBaseAvatarImageAlt,
  resolveBaseAvatarInitials,
  resolveBaseAvatarPresenceClass,
} from '@/shared/utils/components/core/avatar/baseAvatarHelpers'
import type { BaseAvatarProps } from '@/shared/types/app/components/core/avatar/BaseAvatarTypes'

export type {
  BaseAvatarContentKind,
  BaseAvatarPresence,
  BaseAvatarProps,
  BaseAvatarSize,
} from '@/shared/types/app/components/core/avatar/BaseAvatarTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Circular identity primitive (LifePlanner.html `.avatar`) with
 * sm/md/lg/xl sizes, photo / initials / icon faces, and optional presence dot.
 */
export function BaseAvatar({
  size = 'md',
  presence,
  decorative = false,
  name,
  ariaLabel,
  alt,
  src,
  initials,
  icon,
  className,
}: BaseAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const trimmedSrc = src?.trim() || undefined
  const imageFailed = trimmedSrc != null && failedSrc === trimmedSrc
  const contentKind = resolveBaseAvatarContentKind({
    src: trimmedSrc,
    imageFailed,
    initials,
    name,
  })
  const resolvedInitials = resolveBaseAvatarInitials(initials, name)
  const presenceClass = resolveBaseAvatarPresenceClass(presence)
  const iconSize = resolveBaseAvatarIconSize(size)

  return (
    <span
      className={resolveBaseAvatarClassNames({ size, className })}
      {...resolveBaseAvatarAria({
        decorative,
        contentKind,
        alt,
        name,
        ariaLabel,
        initials,
        presence,
      })}
    >
      {contentKind === 'image' && trimmedSrc ? (
        <img
          className="base-avatar__image"
          src={trimmedSrc}
          alt={resolveBaseAvatarImageAlt({
            alt,
            name,
            ariaLabel,
            initials,
            presence,
            decorative,
          })}
          onError={() => {
            setFailedSrc(trimmedSrc)
          }}
        />
      ) : null}

      {contentKind === 'initials' && resolvedInitials ? (
        <span className="base-avatar__initials" aria-hidden="true">
          {resolvedInitials}
        </span>
      ) : null}

      {contentKind === 'icon' ? (
        <span className="base-avatar__icon" aria-hidden="true">
          {icon ?? (
            <User size={iconSize} strokeWidth={2} aria-hidden="true" />
          )}
        </span>
      ) : null}

      {presenceClass != null ? (
        <span className={presenceClass} aria-hidden="true" />
      ) : null}
    </span>
  )
}
