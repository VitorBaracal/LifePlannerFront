import type { ReactNode } from 'react'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Purpose variants for {@link ToggleGroup}. Only selection is implemented for now.
 */
export type ToggleGroupPurpose = 'selection' | 'navigation' | 'view'

export type ToggleGroupOption<TId extends string = string> = {
  readonly id: TId
  readonly icon: ReactNode
  readonly label: string
}

export type ToggleGroupProps<TId extends string = string> = {
  readonly purpose?: Extract<ToggleGroupPurpose, 'selection'>
  readonly options: readonly ToggleGroupOption<TId>[]
  readonly value: TId
  readonly onChange: (value: TId) => void
  readonly className?: string
  readonly 'aria-label'?: string
}

/**
 * Joins CSS class names, skipping empty values.
 */
function joinClassNames(...classNames: Array<string | undefined | false>): string {
  return classNames.filter(Boolean).join(' ')
}

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Toggle group for mutually exclusive selection (icons). Selection purpose only for now.
 */
export function ToggleGroup<TId extends string>({
  purpose = 'selection',
  options,
  value,
  onChange,
  className,
  'aria-label': ariaLabel = 'Options',
}: ToggleGroupProps<TId>) {
  void purpose

  return (
    <div
      className={joinClassNames('toggle-group', className)}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const isActive = option.id === value

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.label}
            className={joinClassNames(
              'toggle-group__option',
              isActive && 'toggle-group__option--active',
            )}
            onClick={() => {
              if (!isActive) {
                onChange(option.id)
              }
            }}
          >
            <span className="toggle-group__icon" aria-hidden="true">
              {option.icon}
            </span>
          </button>
        )
      })}
    </div>
  )
}
