export type BaseIconSize = 'sm' | 'md' | 'lg'

export type BaseIconProps = {
  readonly paths: readonly string[]
  readonly viewBox?: string
  readonly backgroundColor: string
  readonly iconColor?: string
  readonly size?: BaseIconSize | number
  readonly className?: string
}

const SIZE_CLASS: Record<BaseIconSize, string> = {
  sm: 'base-icon--sm',
  md: 'base-icon--md',
  lg: 'base-icon--lg',
}

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Renders an icon glyph inside a colored rounded square container.
 */
export function BaseIcon({
  paths,
  viewBox = '0 0 24 24',
  backgroundColor,
  iconColor = '#FFFFFF',
  size = 'md',
  className,
}: BaseIconProps) {
  const sizeClass = typeof size === 'string' ? SIZE_CLASS[size] : undefined
  const sizeStyle =
    typeof size === 'number'
      ? { width: size, height: size, backgroundColor }
      : { backgroundColor }

  return (
    <span
      className={['base-icon', sizeClass, className].filter(Boolean).join(' ')}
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
