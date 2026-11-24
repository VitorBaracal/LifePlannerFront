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
 * Description: Sprint name with a pencil. Enter or leaving the field saves, Escape keeps the old name.
 */

export type SprintDetailNameProps = {
  readonly isLoading?: boolean
  readonly closed?: boolean
  readonly name: string
  readonly onSave: (name: string) => Promise<boolean>
}

export function SprintDetailName({ isLoading = false, closed = false, name, onSave }: SprintDetailNameProps) {
  const dictionary = useAppDictionary()
  const [draft, setDraft] = useState<string | null>(null)
  const committingRef = useRef(false)
  const editorRef = useRef<HTMLDivElement>(null)
  const editing = draft != null
  const nameLabel = dictionary(EnumAppDictionary.tsk.SPRINT_NAME)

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
    if (value === '' || value === name) {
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
      className="sprint-detail-name"
      aria-label={dictionary(EnumAppDictionary.tsk.TASK_EDIT_FIELD, { field: nameLabel.toLowerCase() })}
      editing={editing}
      isLoading={isLoading}
      editor={
        <div
          ref={editorRef}
          className="sprint-detail-name__editor"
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
            name="name"
            ariaLabel={nameLabel}
            value={draft ?? ''}
            disabled={isLoading}
            required
            onChange={(event) => setDraft(event.target.value)}
          />
        </div>
      }
      onEditStart={() => setDraft(name)}
    >
      <h1 className={joinClassNames('record-detail-header__title', closed && 'is-closed')}>{name}</h1>
    </TskInlineEdit>
  )
}
