import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { resolveBaseIconSizeClass } from '@/shared/utils/components/core/icons/baseIconHelpers'

/**
 * Named tile sizes for {@link BaseIcon} (colored rounded square container).
 * Deliberately limited to `sm` | `md` | `lg` — HTML stroke `.ic` scales (xs–2xl)
 * do not apply to this brand tile; line icons use Lucide or a future BaseLineIcon.
 */
export type BaseIconSize = 'sm' | 'md' | 'lg'

export type BaseIconProps = {
  readonly paths: readonly string[]
  readonly viewBox?: string
  readonly backgroundColor: string
  readonly iconColor?: string
  readonly size?: BaseIconSize | number
  readonly className?: string
}

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Colored rounded-square tile that hosts a filled SVG glyph (module-style brand icon).
 * Stroke / line icons belong on Lucide or a future BaseLineIcon — keep {@link BaseIcon} as the brand tile.
 */
export function BaseIcon({
  paths,
  viewBox = '0 0 24 24',
  backgroundColor,
  iconColor = '#FFFFFF',
  size = 'md',
  className,
}: BaseIconProps) {
  const sizeClass = resolveBaseIconSizeClass(size)
  const sizeStyle =
    typeof size === 'number'
      ? { width: size, height: size, backgroundColor }
      : { backgroundColor }

  return (
    <span
      className={joinClassNames('base-icon', sizeClass, className)}
      style={sizeStyle}
      aria-hidden="true"
    >
      <svg viewBox={viewBox} xmlns="http://www.w3.org/2000/svg">
        {paths.map((pathData) => (
          <path key={pathData} d={pathData} fill={iconColor} />
        ))}
      </svg>
    </span>
  )
}
