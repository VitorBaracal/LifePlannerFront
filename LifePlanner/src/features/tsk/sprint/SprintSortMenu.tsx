import { ArrowDown, ArrowUp, Check, ChevronDown } from 'lucide-react'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { useTskPopover } from '@/shared/hooks/modules/tsk/dropdown/useTskPopover'
import type { BaseTableSortState } from '@/shared/types/app/components/structures/table/core/BaseTableTypes'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'
import { SprintSortColumn } from '@/shared/utils/modules/tsk/sprint/sortSprintRows'

/**
 * Created at: 18/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Sort menu for the sprint overview: field, then ascending or descending. Another list can pass its own fields.
 */

export type SprintSortMenuColumn = {
  readonly id: string
  readonly label: string
}

export type SprintSortMenuProps = {
  readonly sort: BaseTableSortState | null
  readonly columns?: readonly SprintSortMenuColumn[]
  readonly onChange: (sort: BaseTableSortState) => void
}

export function SprintSortMenu({ sort, columns: columnsProp, onChange }: SprintSortMenuProps) {
  const dictionary = useAppDictionary()
  const { open, setOpen, rootRef } = useTskPopover()
  const direction = sort?.direction ?? 'asc'

  const columns = columnsProp ?? [
    { id: SprintSortColumn.NAME, label: dictionary(EnumAppDictionary.tsk.SPRINT_SORT_SPRINT) },
    { id: SprintSortColumn.STATUS, label: dictionary(EnumAppDictionary.tsk.SPRINT_STATUS) },
    { id: SprintSortColumn.PERIOD, label: dictionary(EnumAppDictionary.tsk.SPRINT_SORT_PERIOD) },
    { id: SprintSortColumn.PROGRESS, label: dictionary(EnumAppDictionary.tsk.SPRINT_PROGRESS) },
    { id: SprintSortColumn.PRIORITY, label: dictionary(EnumAppDictionary.tsk.SPRINT_PRIORITY) },
    { id: SprintSortColumn.OVERDUE, label: dictionary(EnumAppDictionary.tsk.SPRINT_SORT_OVERDUE) },
  ]
  const columnId = sort?.columnId ?? columnsProp?.[0]?.id ?? SprintSortColumn.PERIOD
  const current = columns.find((column) => column.id === columnId) ?? columns[0]
  const Arrow = direction === 'asc' ? ArrowUp : ArrowDown

  function selectColumn(nextColumnId: string) {
    onChange({ columnId: nextColumnId, direction })
  }

  return (
    <div className="sprint-sort" ref={rootRef}>
      <button
        type="button"
        className={joinClassNames('sprint-sort__trigger', open && 'is-open')}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <Arrow size={14} strokeWidth={2} aria-hidden="true" />
        <span>{current?.label}</span>
        <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
      </button>
      {open ? (
        <div className="sprint-sort__menu" role="menu" aria-label={dictionary(EnumAppDictionary.tsk.SPRINT_SORT_BY)}>
          <p className="sprint-sort__heading">{dictionary(EnumAppDictionary.tsk.SPRINT_SORT_BY)}</p>
          {columns.map((column) => {
            const selected = column.id === columnId

            return (
              <button
                key={column.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                className={joinClassNames('sprint-sort__item', selected && 'is-selected')}
                onClick={() => selectColumn(column.id)}
              >
                <span>{column.label}</span>
                {selected ? <Check size={14} strokeWidth={2} aria-hidden="true" /> : null}
              </button>
            )
          })}
          <div className="sprint-sort__divider" role="separator" />
          <button
            type="button"
            role="menuitemradio"
            aria-checked={direction === 'asc'}
            className={joinClassNames('sprint-sort__item', direction === 'asc' && 'is-selected')}
            onClick={() => onChange({ columnId, direction: 'asc' })}
          >
            <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
            <span>{dictionary(EnumAppDictionary.tsk.SPRINT_SORT_ASC)}</span>
            {direction === 'asc' ? <Check size={14} strokeWidth={2} aria-hidden="true" /> : null}
          </button>
          <button
            type="button"
            role="menuitemradio"
            aria-checked={direction === 'desc'}
            className={joinClassNames('sprint-sort__item', direction === 'desc' && 'is-selected')}
            onClick={() => onChange({ columnId, direction: 'desc' })}
          >
            <ArrowDown size={14} strokeWidth={2} aria-hidden="true" />
            <span>{dictionary(EnumAppDictionary.tsk.SPRINT_SORT_DESC)}</span>
            {direction === 'desc' ? <Check size={14} strokeWidth={2} aria-hidden="true" /> : null}
          </button>
        </div>
      ) : null}
    </div>
  )
}
