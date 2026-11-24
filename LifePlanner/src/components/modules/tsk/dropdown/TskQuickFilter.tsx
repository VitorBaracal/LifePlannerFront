import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseCheckbox } from '@/components/core/checkbox/BaseCheckbox'
import { TskOptionPill } from '@/components/modules/tsk/dropdown/TskOptionPill'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useTskPopover } from '@/shared/hooks/modules/tsk/dropdown/useTskPopover'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tasks quick filter. The trigger shows how many options are on, and Clear sits beside the label.
 */

export type TskQuickFilterOption = {
  readonly id: string
  readonly label: string
  readonly tone?: string
  readonly icon?: ReactNode
}

export type TskQuickFilterProps = {
  readonly label: string
  readonly value: readonly string[]
  readonly options: readonly TskQuickFilterOption[]
  readonly onChange: (value: readonly string[]) => void
}

export function TskQuickFilter({ label, value, options, onChange }: TskQuickFilterProps) {
  const dictionary = useAppDictionary()
  const { open, setOpen, rootRef } = useTskPopover()

  function toggle(id: string, checked: boolean) {
    onChange(checked ? [...value, id] : value.filter((current) => current !== id))
  }

  return (
    <div className="tsk-quick-filter" ref={rootRef}>
      <button
        type="button"
        className={joinClassNames('tsk-dropdown-trigger', open && 'is-open')}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((current) => !current)}
      >
        <span>{label}</span>
        {value.length > 0 ? <span className="tsk-quick-filter__count">{value.length}</span> : null}
        <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
      </button>
      {open ? (
        <div className="tsk-dropdown-menu" role="listbox" aria-label={label} aria-multiselectable="true">
          <div className="tsk-dropdown-menu__head">
            <span>{label}</span>
            <BaseButton
              variant="ghost"
              size="sm"
              className="tsk-quick-filter__clear"
              disabled={value.length === 0}
              onClick={() => onChange([])}
            >
              {dictionary(EnumAppDictionary.tsk.SPRINT_FILTER_CLEAR)}
            </BaseButton>
          </div>
          <ul className="tsk-dropdown-menu__options">
            {options.map((option) => (
              <li key={option.id} className="tsk-quick-filter__option">
                <BaseCheckbox
                  checked={value.includes(option.id)}
                  label={
                    <TskOptionPill tone={option.tone} icon={option.icon}>
                      {option.label}
                    </TskOptionPill>
                  }
                  onCheckedChange={(next) => toggle(option.id, next)}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
