/**
 * Created at: 05/11/2026
 * Author: Vitor Guimarães TI
 * Description: Type definitions for the {@link BaseSkeleton} loading placeholder
 * primitive (LifePlanner.html `.skel`).
 */

export type BaseSkeletonVariant = 'text' | 'circular' | 'rectangular'

export type BaseSkeletonProps = {
  readonly variant?: BaseSkeletonVariant
  readonly width?: string | number
  readonly borderRadius?: string | number
  readonly ariaLabel?: string
  readonly height?: string | number
  readonly className?: string
}
