import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 22/11/2026
 * Author: Vitor Guimarães TI
 * Description: Record page body. A content column and a sticky properties column.
 */

export type RecordDetailLayoutProps = {
  readonly children: ReactNode
  readonly aside: ReactNode
  readonly className?: string
}

export function RecordDetailLayout({ children, aside, className }: RecordDetailLayoutProps) {
  return (
    <div className={joinClassNames('record-detail-layout', className)}>
      <div className="record-detail-layout__main">{children}</div>
      {aside}
    </div>
  )
}
