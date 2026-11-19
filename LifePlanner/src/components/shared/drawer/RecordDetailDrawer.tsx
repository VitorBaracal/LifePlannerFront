import type { ReactNode } from 'react'
import { BaseDrawer } from '@/components/core/drawer/BaseDrawer'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Description: Record detail sheet. A title, labeled rows, and a body, on the shared side drawer.
 */

export type RecordDetailDrawerRow = {
  readonly id: string
  readonly icon?: ReactNode
  readonly label: string
  readonly value: ReactNode
}

export type RecordDetailDrawerProps = {
  readonly open: boolean
  readonly title: string
  readonly rows: readonly RecordDetailDrawerRow[]
  readonly children?: ReactNode
  readonly onClose: () => void
  readonly className?: string
}

export function RecordDetailDrawer({
  open,
  title,
  rows,
  children,
  onClose,
  className,
}: RecordDetailDrawerProps) {
  return (
    <BaseDrawer
      width="detail"
      open={open}
      title={title}
      onClose={onClose}
      panelClassName="record-detail-drawer"
      className={className}
    >
      <dl className="record-detail-drawer__rows">
        {rows.map((row) => (
          <div key={row.id} className="record-detail-drawer__row">
            <dt className="record-detail-drawer__label">
              {row.icon ? (
                <span className="record-detail-drawer__icon" aria-hidden="true">
                  {row.icon}
                </span>
              ) : null}
              {row.label}
            </dt>
            <dd className="record-detail-drawer__value">{row.value}</dd>
          </div>
        ))}
      </dl>
      {children ? <div className="record-detail-drawer__body">{children}</div> : null}
    </BaseDrawer>
  )
}
