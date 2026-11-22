import type { ReactNode } from 'react'
import { joinClassNames } from '@/shared/utils/core/joinClassNames'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Tinted option pill for Tasks dropdowns. The tone picks the status or priority colors.
 */

export type TskOptionPillProps = {
  readonly tone?: string
  readonly icon?: ReactNode
  readonly children: ReactNode
  readonly className?: string
}

export function TskOptionPill({ tone, icon, children, className }: TskOptionPillProps) {
  return (
    <span className={joinClassNames('tsk-option-pill', tone && `tsk-option-pill--${tone}`, className)}>
      {icon != null ? <span className="tsk-option-pill__mark">{icon}</span> : null}
      <span>{children}</span>
    </span>
  )
}
