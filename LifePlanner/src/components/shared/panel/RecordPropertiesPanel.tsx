import { useId, type ReactNode } from 'react'
import { BaseCard } from '@/components/core/cards/BaseCard'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Description: Record properties column for a detail page. A title, labeled rows, and an optional footer note.
 */

export type RecordPropertiesPanelRow = {
  readonly id: string
  readonly icon?: ReactNode
  readonly label: string
  readonly value: ReactNode
}

export type RecordPropertiesPanelProps = {
  readonly title: string
  readonly intro?: ReactNode
  readonly rows: readonly RecordPropertiesPanelRow[]
  readonly footer?: ReactNode
  readonly className?: string
}

export function RecordPropertiesPanel({ title, intro, rows, footer, className }: RecordPropertiesPanelProps) {
  const titleId = useId()

  return (
    <aside className={joinClassNames('record-properties-panel', className)} aria-labelledby={titleId}>
      <BaseCard padding="md">
        <h2 id={titleId} className="record-properties-panel__title">
          {title}
        </h2>
        {intro ? <div className="record-properties-panel__intro">{intro}</div> : null}
        <dl className="record-properties-panel__rows">
          {rows.map((row) => (
            <div key={row.id} className="record-properties-panel__row">
              <dt className="record-properties-panel__label">
                {row.icon ? (
                  <span className="record-properties-panel__icon" aria-hidden="true">
                    {row.icon}
                  </span>
                ) : null}
                {row.label}
              </dt>
              <dd className="record-properties-panel__value">{row.value}</dd>
            </div>
          ))}
        </dl>
        {footer ? <div className="record-properties-panel__footer">{footer}</div> : null}
      </BaseCard>
    </aside>
  )
}
