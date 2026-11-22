import type { ReactNode } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Description: Activity list for a record page. Each entry is an icon, a label, and a time, newest first.
 */

export type RecordActivityItem = {
  readonly id: string
  readonly icon: ReactNode
  readonly label: string
  readonly at: Date
  readonly tone?: 'completed'
}

export type RecordActivityProps = {
  readonly items: readonly RecordActivityItem[]
  readonly className?: string
}

export function RecordActivity({ items, className }: RecordActivityProps) {
  const language = useAppLanguage()

  return (
    <ol className={joinClassNames('record-activity', className)}>
      {items.map((item) => (
        <li key={item.id} className={joinClassNames('record-activity__item', item.tone && `record-activity__item--${item.tone}`)}>
          <span className="record-activity__icon">{item.icon}</span>
          <div className="record-activity__body">
            <span>{item.label}</span>
            <time dateTime={item.at.toISOString()}>
              {item.at.toLocaleString(language, { dateStyle: 'medium', timeStyle: 'short' })}
            </time>
          </div>
        </li>
      ))}
    </ol>
  )
}
