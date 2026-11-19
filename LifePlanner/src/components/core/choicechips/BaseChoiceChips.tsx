import { useRef, type KeyboardEvent } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import {
  resolveBaseChoiceChipsAdjacentValue,
  resolveBaseChoiceChipsEdgeValue,
} from '@/shared/utils/components/core/choicechips/baseChoiceChipsHelpers'
import type { BaseChoiceChipsProps } from '@/shared/types/app/components/core/choicechips/BaseChoiceChipsTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Single-select pill chips. A tone adds a color dot. An icon replaces the dot.
 */
export function BaseChoiceChips<TId extends string>({
  'aria-label': ariaLabel,
  options,
  value,
  label,
  onChange,
  className,
}: BaseChoiceChipsProps<TId>) {
  const groupLabel = ariaLabel ?? label ?? 'Choice options'
  const optionRefs = useRef(new Map<TId, HTMLButtonElement>())
  const hasIcon = options.some((option) => option.icon != null)

  function selectValue(nextValue: TId) {
    if (nextValue !== value) {
      onChange(nextValue)
    }

    optionRefs.current.get(nextValue)?.focus()
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextValue: TId | null | undefined

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextValue = resolveBaseChoiceChipsAdjacentValue(options, value, 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        nextValue = resolveBaseChoiceChipsAdjacentValue(options, value, -1)
        break
      case 'Home':
        nextValue = resolveBaseChoiceChipsEdgeValue(options, value, 'start')
        break
      case 'End':
        nextValue = resolveBaseChoiceChipsEdgeValue(options, value, 'end')
        break
      default:
        return
    }

    if (nextValue == null) {
      return
    }

    event.preventDefault()
    selectValue(nextValue)
  }

  return (
    <div className={joinClassNames('base-choice-chips', hasIcon && 'base-choice-chips--icons', className)}>
      {label ? <span className="base-choice-chips__label">{label}</span> : null}

      <div className="base-choice-chips__list" role="radiogroup" aria-label={groupLabel}>
        {options.map((option) => {
          const isSelected = option.id === value
          const isTabStop = value == null ? option.id === options[0]?.id : isSelected
          const icon = option.icon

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
              aria-checked={isSelected}
              tabIndex={isTabStop ? 0 : -1}
              className={joinClassNames(
                'base-choice-chips__chip',
                option.tone && `base-choice-chips__chip--tone-${option.tone}`,
                icon != null && 'base-choice-chips__chip--icon',
                isSelected && 'base-choice-chips__chip--selected',
              )}
              onClick={() => {
                selectValue(option.id)
              }}
              onKeyDown={handleOptionKeyDown}
            >
              {icon != null ? <span className="base-choice-chips__icon">{icon}</span> : null}
              <span className="base-choice-chips__text">{option.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
