import { useEffect, useRef, useState } from 'react'
import { BaseTextField } from '@/components/core/inputs/BaseTextField'
import { TskInlineEdit } from '@/components/modules/tsk/inline/TskInlineEdit'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Task title with a pencil. Enter or leaving the field saves, Escape keeps the old title.
 */

export type TaskDetailTitleProps = {
  readonly isLoading?: boolean
  readonly closed?: boolean
  readonly title: string
  readonly onSave: (title: string) => Promise<boolean>
}

export function TaskDetailTitle({ isLoading = false, closed = false, title, onSave }: TaskDetailTitleProps) {
  const dictionary = useAppDictionary()
  const [draft, setDraft] = useState<string | null>(null)
  const committingRef = useRef(false)
  const editorRef = useRef<HTMLDivElement>(null)
  const editing = draft != null
  const titleLabel = dictionary(EnumAppDictionary.tsk.TASK_TITLE)

  useEffect(() => {
    if (editing) {
      editorRef.current?.querySelector('input')?.focus()
    }
  }, [editing])

  async function commit() {
    if (draft == null || committingRef.current) {
      return
    }

    const value = draft.trim()
    if (value === '' || value === title) {
      setDraft(null)
      return
    }

    committingRef.current = true
    const saved = await onSave(value)
    committingRef.current = false
    if (saved) {
      setDraft(null)
    }
  }

  return (
    <TskInlineEdit
      className="task-detail-title"
      aria-label={dictionary(EnumAppDictionary.tsk.TASK_EDIT_FIELD, { field: titleLabel.toLowerCase() })}
      editing={editing}
      isLoading={isLoading}
      editor={
        <div
          ref={editorRef}
          className="task-detail-title__editor"
          onBlur={() => void commit()}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              void commit()
            } else if (event.key === 'Escape') {
              setDraft(null)
            }
          }}
        >
          <BaseTextField
            name="title"
            ariaLabel={titleLabel}
            value={draft ?? ''}
            disabled={isLoading}
            required
            onChange={(event) => setDraft(event.target.value)}
          />
        </div>
      }
      onEditStart={() => setDraft(title)}
    >
      <h1 className={joinClassNames('task-detail-header__title', closed && 'is-closed')}>{title}</h1>
    </TskInlineEdit>
  )
}
