import type { ReactNode } from 'react'
import { Check, Pencil } from 'lucide-react'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { TskOptionPill } from '@/components/modules/tsk/dropdown/TskOptionPill'
import type { TskQuickFilterOption } from '@/components/modules/tsk/dropdown/TskQuickFilter'
import { useTskPopover } from '@/shared/hooks/modules/tsk/dropdown/useTskPopover'
import { useTskRowClick } from '@/shared/hooks/modules/tsk/inline/useTskRowClick'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Read value with a pencil beside it. The pencil opens a single-choice menu with the quick filter look.
 */

export type TskValueSelectProps = {
  readonly 'aria-label': string
  readonly disabled?: boolean
  readonly isLoading?: boolean
  readonly value: string
  readonly display?: ReactNode
  readonly label: string
  readonly options: readonly TskQuickFilterOption[]
  readonly onChange: (value: string) => void
  readonly className?: string
}

export function TskValueSelect({
  'aria-label': ariaLabel,
  disabled = false,
  isLoading = false,
  value,
  display,
  label,
  options,
  onChange,
  className,
}: TskValueSelectProps) {
  const { open, setOpen, rootRef } = useTskPopover()
  const current = options.find((option) => option.id === value)

  useTskRowClick(
    rootRef,
    () => setOpen((currentOpen) => !currentOpen),
    !disabled && !isLoading,
  )

  return (
    <div className={joinClassNames('tsk-value-select', open && 'is-open', className)} ref={rootRef}>
      <span className="tsk-value-select__value">
        {display ??
          (current != null ? (
            <TskOptionPill tone={current.tone} icon={current.icon}>
              {current.label}
            </TskOptionPill>
          ) : (
            value
          ))}
      </span>
      <BaseIconButton
        variant="ghost"
        size="sm"
        className="tsk-inline-edit__pencil"
        ariaLabel={ariaLabel}
        disabled={disabled}
        isLoading={isLoading}
        onClick={(event) => {
          event.stopPropagation()
          if (!disabled && !isLoading) {
            setOpen((currentOpen) => !currentOpen)
          }
        }}
      >
        <Pencil size={14} strokeWidth={2} aria-hidden="true" />
      </BaseIconButton>
      {open ? (
        <div className="tsk-dropdown-menu tsk-value-select__menu" role="menu" aria-label={label}>
          <div className="tsk-dropdown-menu__head">
            <span>{label}</span>
          </div>
          <ul className="tsk-dropdown-menu__options">
            {options.map((option) => {
              const selected = option.id === value

              return (
                <li key={option.id}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    className={joinClassNames('tsk-value-select__item', selected && 'is-selected')}
                    onClick={() => {
                      setOpen(false)
                      onChange(option.id)
                    }}
                  >
                    <TskOptionPill tone={option.tone} icon={option.icon}>
                      {option.label}
                    </TskOptionPill>
                    {selected ? <Check size={14} strokeWidth={2.5} aria-hidden="true" /> : null}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
