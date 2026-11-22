import { useEffect, useRef, useState } from 'react'
import { Pencil } from 'lucide-react'
import { BaseButton } from '@/components/core/buttons/BaseButton'
import { BaseIconButton } from '@/components/core/buttons/BaseIconButton'
import { BaseCard } from '@/components/core/cards/BaseCard'
import { BaseTextArea } from '@/components/core/inputs/BaseTextArea'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Description: Description card for a record page. The pencil or the add action opens the text in place.
 */

export type RecordDescriptionProps = {
  readonly isLoading?: boolean
  readonly title: string
  readonly value: string | null
  readonly emptyText: string
  readonly addLabel: string
  readonly placeholder: string
  readonly editLabel: string
  readonly cancelLabel: string
  readonly saveLabel: string
  readonly onSave: (value: string) => Promise<boolean>
  readonly className?: string
}

export function RecordDescription({
  isLoading = false,
  title,
  value,
  emptyText,
  addLabel,
  placeholder,
  editLabel,
  cancelLabel,
  saveLabel,
  onSave,
  className,
}: RecordDescriptionProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const editorRef = useRef<HTMLDivElement>(null)
  const editing = draft != null

  useEffect(() => {
    if (editing) {
      editorRef.current?.querySelector('textarea')?.focus()
    }
  }, [editing])

  async function commit() {
    if (draft == null) {
      return
    }

    const next = draft.trim()
    if (next === (value ?? '').trim()) {
      setDraft(null)
      return
    }

    if (await onSave(next)) {
      setDraft(null)
    }
  }

  return (
    <BaseCard as="article" padding="md" aria-label={title} className={className}>
      <div className="record-detail-section__head">
        <h2 className="record-detail-section__title">{title}</h2>
        {editing || !value ? null : (
          <BaseIconButton
            variant="ghost"
            size="sm"
            className="record-description__pencil"
            ariaLabel={editLabel}
            onClick={() => setDraft(value ?? '')}
          >
            <Pencil size={13} strokeWidth={2} aria-hidden="true" />
          </BaseIconButton>
        )}
      </div>
      {editing ? (
        <div
          ref={editorRef}
          className="record-description__editor"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setDraft(null)
            } else if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
              event.preventDefault()
              void commit()
            }
          }}
        >
          <BaseTextArea
            name="description"
            ariaLabel={title}
            placeholder={placeholder}
            rows={5}
            value={draft}
            disabled={isLoading}
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className="record-description__actions">
            <BaseButton variant="secondary" size="sm" disabled={isLoading} onClick={() => setDraft(null)}>
              {cancelLabel}
            </BaseButton>
            <BaseButton variant="primary" size="sm" isLoading={isLoading} onClick={() => void commit()}>
              {saveLabel}
            </BaseButton>
          </div>
        </div>
      ) : value ? (
        <p className="record-description">{value}</p>
      ) : (
        <p className="record-description record-description--empty">
          {emptyText}{' '}
          <button type="button" className="record-description__add" onClick={() => setDraft('')}>
            {addLabel}
          </button>
        </p>
      )}
    </BaseCard>
  )
}
