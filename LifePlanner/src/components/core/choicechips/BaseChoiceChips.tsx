import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type {
  BaseChoiceChipsProps,
} from '@/shared/types/app/components/core/choicechips/BaseChoiceChipsTypes'

/**
 * Created at: 10/09/2026
 * Author: Vitor Guimarães TI
 * Description: Single-select pill chips with optional per-option tone accents for forms and filters.
 */
export function BaseChoiceChips<TId extends string>({
  label,
  options,
  value,
  onChange,
  className,
  'aria-label': ariaLabel,
}: BaseChoiceChipsProps<TId>) {
  const groupLabel = ariaLabel ?? label ?? 'Choice options'

  return (
    <div className={joinClassNames('base-choice-chips', className)}>
      {label ? <span className="base-choice-chips__label">{label}</span> : null}

      <div className="base-choice-chips__list" role="radiogroup" aria-label={groupLabel}>
        {options.map((option) => {
          const isSelected = option.id === value

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={joinClassNames(
                'base-choice-chips__chip',
                option.tone && `base-choice-chips__chip--tone-${option.tone}`,
                isSelected && 'base-choice-chips__chip--selected',
              )}
              onClick={() => onChange(option.id)}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
