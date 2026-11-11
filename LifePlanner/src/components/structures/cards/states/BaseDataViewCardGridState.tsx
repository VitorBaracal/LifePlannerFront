import type { ReactNode } from 'react'

/**
 * Created at: 11/11/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Empty and loading copy for the card grid. The empty sentence comes from the feature.
 */

export type BaseDataViewCardGridStateProps = {
  readonly 'aria-label': string
  readonly message: ReactNode
  readonly className?: string
}

export function BaseDataViewCardGridState({
  'aria-label': ariaLabel,
  message,
  className,
}: BaseDataViewCardGridStateProps) {
  return (
    <div className={className} role="status" aria-label={ariaLabel}>
      <p className="base-data-view-card-grid__state">{message}</p>
    </div>
  )
}
