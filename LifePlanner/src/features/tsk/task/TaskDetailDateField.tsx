import { useState } from 'react'
import { BaseDateTimeField } from '@/components/core/inputs/BaseDateTimeField'
import { TskInlineEdit } from '@/components/modules/tsk/inline/TskInlineEdit'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { formatSprintDate } from '@/shared/utils/modules/tsk/sprint/formatSprintDate'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task date shown as text. The pencil opens the calendar; closing it returns to the text.
 */

export type TaskDetailDateFieldProps = {
  readonly 'aria-label': string
  readonly isLoading?: boolean
  readonly value: string | null
  readonly emptyLabel: string
  readonly onChange: (value: string) => void
}

export function TaskDetailDateField({
  'aria-label': ariaLabel,
  isLoading = false,
  value,
  emptyLabel,
  onChange,
}: TaskDetailDateFieldProps) {
  const language = useAppLanguage()
  const [editing, setEditing] = useState(false)

  return (
    <div className="task-detail-date">
      <TskInlineEdit
        aria-label={ariaLabel}
        editing={false}
        isLoading={isLoading}
        editor={null}
        onEditStart={() => setEditing(true)}
      >
        {value ? (
          formatSprintDate(value, language)
        ) : (
          <span className="task-detail-properties__muted">{emptyLabel}</span>
        )}
      </TskInlineEdit>
      {editing ? (
        <BaseDateTimeField
          className="task-detail-date__picker"
          size="sm"
          ariaLabel={ariaLabel}
          value={value ?? ''}
          defaultOpen
          onChange={onChange}
          onOpenChange={(open) => {
            if (!open) {
              setEditing(false)
            }
          }}
        />
      ) : null}
    </div>
  )
}
