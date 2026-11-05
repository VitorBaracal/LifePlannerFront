import {
  resolveBaseSkeletonAria,
  resolveBaseSkeletonClassNames,
  resolveBaseSkeletonStyle,
} from '@/shared/utils/components/core/skeleton/baseSkeletonHelpers'
import type { BaseSkeletonProps } from '@/shared/types/app/components/core/skeleton/BaseSkeletonTypes'

export type {
  BaseSkeletonProps,
  BaseSkeletonVariant,
} from '@/shared/types/app/components/core/skeleton/BaseSkeletonTypes'

/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Shimmer loading placeholder (LifePlanner.html `.skel`) for known
 * layouts — text lines, circular avatars, and rounded rectangular blocks.
 * Decorative (`aria-hidden`) by default; pass {@link BaseSkeletonProps.ariaLabel}
 * when the skeleton stands alone as a status announcement.
 */
export function BaseSkeleton({
  width,
  height,
  variant = 'rectangular',
  className,
  borderRadius,
  ariaLabel,
}: BaseSkeletonProps) {
  return (
    <span
      className={resolveBaseSkeletonClassNames({ variant, className })}
      style={resolveBaseSkeletonStyle({
        width,
        height,
        borderRadius,
        variant,
      })}
      {...resolveBaseSkeletonAria({ ariaLabel })}
    />
  )
}
