import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveToggleGroupAdjacentValue,
  resolveToggleGroupEdgeValue,
} from '@/shared/utils/components/core/controls/toggleGroupHelpers'

/**
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Purpose variants for {@link ToggleGroup}. Only selection is implemented for now.
 */
export type ToggleGroupPurpose = 'selection' | 'navigation' | 'view'

/**
 * Single mutually exclusive option. Prefer `icon` for compact `.seg--icon` layouts;
 * when `icon` is omitted the visible `label` is rendered (text segmented control).
 */
export type ToggleGroupOption<TId extends string = string> = {
  readonly id: TId
  readonly icon?: ReactNode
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
 * Created at: 21/07/2026
 * Author: Vitor Guimarães TI
 * Description: Segmented control for mutually exclusive selection (LifePlanner.html `.seg`).
 * Selection purpose only for now; uses `role="radiogroup"` with radio options.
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

  const optionRefs = useRef(new Map<TId, HTMLButtonElement>())

  function selectValue(nextValue: TId) {
    if (nextValue !== value) {
      onChange(nextValue)
    }

    optionRefs.current.get(nextValue)?.focus()
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextValue: TId | undefined

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextValue = resolveToggleGroupAdjacentValue(options, value, 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        nextValue = resolveToggleGroupAdjacentValue(options, value, -1)
        break
      case 'Home':
        nextValue = resolveToggleGroupEdgeValue(options, value, 'start')
        break
      case 'End':
        nextValue = resolveToggleGroupEdgeValue(options, value, 'end')
        break
      default:
        return
    }

    event.preventDefault()
    selectValue(nextValue)
  }

  return (
    <div
      className={joinClassNames('toggle-group', className)}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const isActive = option.id === value
        const hasIcon = option.icon != null

        return (
          <button
            key={option.id}
            ref={(node) => {
              if (node) {
                optionRefs.current.set(option.id, node)
              } else {
                optionRefs.current.delete(option.id)
              }
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.label}
            tabIndex={isActive ? 0 : -1}
            className={joinClassNames(
              'toggle-group__option',
              isActive && 'toggle-group__option--active',
              hasIcon && 'toggle-group__option--icon',
            )}
            onClick={() => {
              selectValue(option.id)
            }}
            onKeyDown={handleOptionKeyDown}
          >
            {hasIcon ? (
              <span className="toggle-group__icon" aria-hidden="true">
                {option.icon}
              </span>
            ) : (
              <span className="toggle-group__label">{option.label}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
