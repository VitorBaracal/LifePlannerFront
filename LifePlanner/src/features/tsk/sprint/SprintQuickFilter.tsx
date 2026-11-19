import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useSprintPopover } from '@/shared/hooks/modules/tsk/sprint/useSprintPopover'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Header quick filter. The trigger shows how many options are on, and Clear sits beside the label.
 */

export type SprintQuickFilterOption = {
  readonly id: string
  readonly label: string
  readonly tone?: string
  readonly icon?: ReactNode
}

export type SprintQuickFilterProps = {
  readonly label: string
  readonly value: readonly string[]
  readonly options: readonly SprintQuickFilterOption[]
  readonly onChange: (value: readonly string[]) => void
}

export function SprintQuickFilter({ label, value, options, onChange }: SprintQuickFilterProps) {
  const dictionary = useAppDictionary()
  const { open, setOpen, rootRef } = useSprintPopover()

  function toggle(id: string, checked: boolean) {
    onChange(checked ? [...value, id] : value.filter((current) => current !== id))
  }

  return (
    <div className="sprint-quick-filter" ref={rootRef}>
      <button
        type="button"
        className={joinClassNames('sprint-quick-filter__trigger', open && 'is-open')}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((current) => !current)}
      >
        <span>{label}</span>
        {value.length > 0 ? (
          <span className="sprint-quick-filter__count">{value.length}</span>
        ) : null}
        <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
      </button>
      {open ? (
        <div className="sprint-quick-filter__menu" role="listbox" aria-label={label} aria-multiselectable="true">
          <div className="sprint-quick-filter__head">
            <span>{label}</span>
            <BaseButton
              variant="ghost"
              size="sm"
              className="sprint-quick-filter__clear"
              disabled={value.length === 0}
              onClick={() => onChange([])}
            >
              {dictionary(EnumAppDictionary.tsk.SPRINT_FILTER_CLEAR)}
            </BaseButton>
          </div>
          <ul className="sprint-quick-filter__options">
            {options.map((option) => {
              const checked = value.includes(option.id)

              return (
                <li
                  key={option.id}
                  className={joinClassNames(
                    'sprint-quick-filter__option',
                    option.tone && `sprint-quick-filter__option--${option.tone}`,
                  )}
                >
                  <BaseCheckbox
                    checked={checked}
                    label={
                      <span className="sprint-quick-filter__pill">
                        {option.icon != null ? (
                          <span className="sprint-quick-filter__mark">{option.icon}</span>
                        ) : null}
                        <span>{option.label}</span>
                      </span>
                    }
                    onCheckedChange={(next) => toggle(option.id, next)}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
