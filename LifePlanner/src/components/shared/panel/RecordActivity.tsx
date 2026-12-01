import type { ReactNode } from 'react'
import { useAppLanguage } from '@/shared/hooks/app/useAppLanguage'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Description: Activity list for a record page. Date and time sit on the left; the icon and body sit on the right.
 */

export type RecordActivityItem = {
  readonly id: string
  readonly icon: ReactNode
  readonly label?: string
  readonly detail?: ReactNode
  readonly at: Date
  readonly tone?: string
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
        <li
          key={item.id}
          className={joinClassNames('record-activity__item', item.tone && `record-activity__item--${item.tone}`)}
        >
          <time className="record-activity__when" dateTime={item.at.toISOString()}>
            <span className="record-activity__date">
              {item.at.toLocaleDateString(language, { day: 'numeric', month: 'short' })}
            </span>
            <span className="record-activity__clock">
              {item.at.toLocaleTimeString(language, { timeStyle: 'short' })}
            </span>
          </time>
          <span className="record-activity__icon">{item.icon}</span>
          <div className="record-activity__body">
            {item.label ? <span className="record-activity__label">{item.label}</span> : null}
            {item.detail != null ? <div className="record-activity__detail">{item.detail}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
